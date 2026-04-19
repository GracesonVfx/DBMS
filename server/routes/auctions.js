// server/routes/auctions.js
import express from 'express';
import oracledb from 'oracledb';
import { executeQuery, executeTransaction } from '../config/database.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Create auction (Auctioneer only)
router.post('/', authenticateToken, authorizeRole('auctioneer'), async (req, res) => {
  try {
    const { artworkId, startTime, endTime, startingBid, reservePrice, bidIncrement } = req.body;

    // Verify artwork exists and is available
    const artwork = await executeQuery(
      'SELECT artwork_id FROM artworks WHERE artwork_id = :id AND is_available = 1',
      { id: artworkId }
    );

    if (artwork.rows.length === 0) {
      return res.status(404).json({ error: 'Artwork not found or unavailable' });
    }

    // Check no existing active auction
    const existing = await executeQuery(
      "SELECT auction_id FROM auctions WHERE artwork_id = :id AND status IN ('pending','active')",
      { id: artworkId }
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Artwork already has an active auction' });
    }

    const result = await executeQuery(
      `INSERT INTO auctions (artwork_id, auctioneer_user_id, start_time, end_time, starting_bid, reserve_price, bid_increment)
       VALUES (:artworkId, :auctioneerId, TO_TIMESTAMP(:startTime, 'YYYY-MM-DD HH24:MI:SS'), TO_TIMESTAMP(:endTime, 'YYYY-MM-DD HH24:MI:SS'), :startingBid, :reservePrice, :bidIncrement)
       RETURNING auction_id INTO :auctionId`,
      {
        artworkId,
        auctioneerId: req.user.userId,
        startTime,
        endTime,
        startingBid: parseFloat(startingBid),
        reservePrice: reservePrice ? parseFloat(reservePrice) : null,
        bidIncrement: bidIncrement ? parseFloat(bidIncrement) : 10.00,
        auctionId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
      }
    );

    res.status(201).json({
      message: 'Auction created successfully',
      auctionId: result.outBinds.auctionId[0],
    });
  } catch (err) {
    console.error('Create auction error:', err);
    res.status(500).json({ error: 'Failed to create auction' });
  }
});

// Get active auctions
router.get('/', async (req, res) => {
  try {
    const { status = 'active', page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const parsedLimit = parseInt(limit);

    const result = await executeQuery(
      `SELECT * FROM (
         SELECT a.*, ROWNUM rnum FROM (
           SELECT auc.*, aw.title as artwork_title, aw.image_path, aw.thumbnail_path,
                  aw.medium, aw.dimensions, u.full_name as artist_name,
                  au.full_name as auctioneer_name,
                  (SELECT COUNT(*) FROM bids b WHERE b.auction_id = auc.auction_id) as bid_count
           FROM auctions auc
           JOIN artworks aw ON auc.artwork_id = aw.artwork_id
           JOIN users u ON aw.artist_user_id = u.user_id
           JOIN users au ON auc.auctioneer_user_id = au.user_id
           WHERE auc.status = :status
           ORDER BY auc.end_time ASC
         ) a WHERE ROWNUM <= :offsetPlusLimit
       ) WHERE rnum > :offset`,
      { status, offsetPlusLimit: offset + parsedLimit, offset }
    );

    res.json({ auctions: result.rows });
  } catch (err) {
    console.error('Fetch auctions error:', err);
    res.status(500).json({ error: 'Failed to fetch auctions' });
  }
});

// Place bid (Bidder only)
router.post('/:auctionId/bid', authenticateToken, authorizeRole('bidder'), async (req, res) => {
  try {
    const { bidAmount } = req.body;
    const auctionId = parseInt(req.params.auctionId);

    const result = await executeTransaction(async (connection) => {
      // Get auction with row lock
      const auction = await connection.execute(
        "SELECT * FROM auctions WHERE auction_id = :id AND status = 'active' FOR UPDATE",
        { id: auctionId },
        { outFormat: oracledb.OUT_FORMAT_OBJECT }
      );

      if (auction.rows.length === 0) {
        throw new Error('Auction not found or not active');
      }

      const auc = auction.rows[0];
      const minBid = (auc.CURRENT_BID || auc.STARTING_BID) + (auc.BID_INCREMENT || 0);

      if (parseFloat(bidAmount) < minBid) {
        throw new Error(`Minimum bid is ${minBid}`);
      }

      // Reset previous winning bids
      await connection.execute(
        'UPDATE bids SET is_winning = 0 WHERE auction_id = :auctionId AND is_winning = 1',
        { auctionId }
      );

      // Insert new bid
      await connection.execute(
        `INSERT INTO bids (auction_id, bidder_user_id, bid_amount, is_winning)
         VALUES (:auctionId, :bidderId, :bidAmount, 1)`,
        {
          auctionId,
          bidderId: req.user.userId,
          bidAmount: parseFloat(bidAmount),
        }
      );

      // Update auction current bid
      await connection.execute(
        'UPDATE auctions SET current_bid = :bidAmount WHERE auction_id = :auctionId',
        { bidAmount: parseFloat(bidAmount), auctionId }
      );

      return { bidAmount: parseFloat(bidAmount) };
    });

    res.json({ message: 'Bid placed successfully', ...result });
  } catch (err) {
    console.error('Bid error:', err);
    res.status(400).json({ error: err.message || 'Failed to place bid' });
  }
});

// Get auction details with bid history
router.get('/:auctionId', async (req, res) => {
  try {
    const auctionId = parseInt(req.params.auctionId);

    const auction = await executeQuery(
      `SELECT auc.*, aw.*, u.full_name as artist_name
       FROM auctions auc
       JOIN artworks aw ON auc.artwork_id = aw.artwork_id
       JOIN users u ON aw.artist_user_id = u.user_id
       WHERE auc.auction_id = :id`,
      { id: auctionId }
    );

    const bids = await executeQuery(
      `SELECT b.bid_id, b.bid_amount, b.bid_time, b.is_winning, u.username
       FROM bids b JOIN users u ON b.bidder_user_id = u.user_id
       WHERE b.auction_id = :id ORDER BY b.bid_time DESC`,
      { id: auctionId }
    );

    if (auction.rows.length === 0) {
      return res.status(404).json({ error: 'Auction not found' });
    }

    res.json({ auction: auction.rows[0], bids: bids.rows });
  } catch (err) {
    console.error('Fetch auction error:', err);
    res.status(500).json({ error: 'Failed to fetch auction details' });
  }
});

export default router;