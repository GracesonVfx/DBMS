// server/routes/auctions.js
import express from 'express';
import oracledb from 'oracledb';
import { executeQuery, executeTransaction } from '../config/database.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Create auction (Auctioneer/Consignor only)
router.post('/', authenticateToken, authorizeRole('auctioneer'), async (req, res) => {
  try {
    const { artworkId, startTime, endTime, startingBid, reservePrice, bidIncrement } = req.body;

    const artwork = await executeQuery(
      'SELECT Artwork_Id FROM Artwork WHERE Artwork_Id = :id AND is_available = 1',
      { id: artworkId }
    );

    if (artwork.rows.length === 0) {
      return res.status(404).json({ error: 'Artwork not found or unavailable' });
    }

    const existing = await executeQuery(
      "SELECT Item_Id FROM Artwork WHERE Artwork_Id = :id AND Item_Id IS NOT NULL",
      { id: artworkId }
    );

    if (existing.rows.length > 0 && existing.rows[0].ITEM_ID != null) {
      return res.status(409).json({ error: 'Artwork already has an active auction' });
    }

    const result = await executeTransaction(async (connection) => {
      // Create Event
      const eventResult = await connection.execute(
        `INSERT INTO Auction_Event (Location, Event_Name, Event_Date)
         VALUES ('Online', 'General Auction', SYSTIMESTAMP)
         RETURNING Event_Id INTO :eventId`,
        { eventId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER } }
      );
      const eventId = eventResult.outBinds.eventId[0];

      // Create Auction_Item
      const itemResult = await connection.execute(
        `INSERT INTO Auction_Item (Starting_Price, Consignor_Id, Event_Id, end_time, reserve_price, bid_increment, status)
         VALUES (:startingBid, :consignorId, :eventId, TO_TIMESTAMP(:endTime, 'YYYY-MM-DD HH24:MI:SS'), :reservePrice, :bidIncrement, 'active')
         RETURNING Item_Id INTO :itemId`,
        {
          startingBid: parseFloat(startingBid),
          consignorId: req.user.userId,
          eventId,
          endTime,
          reservePrice: reservePrice ? parseFloat(reservePrice) : null,
          bidIncrement: bidIncrement ? parseFloat(bidIncrement) : 10.00,
          itemId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        }
      );
      const itemId = itemResult.outBinds.itemId[0];

      // Update Artwork
      await connection.execute(
        `UPDATE Artwork SET Item_Id = :itemId WHERE Artwork_Id = :artworkId`,
        { itemId, artworkId }
      );

      return itemId;
    });

    res.status(201).json({
      message: 'Auction created successfully',
      auctionId: result,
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
           SELECT auc.Item_Id as auction_id, auc.Starting_Price as starting_bid, auc.Hammer_Price as current_bid,
                  auc.status, auc.end_time, auc.bid_increment, auc.reserve_price,
                  aw.Artwork_Id as artwork_id, aw.Title as artwork_title, aw.image_path, aw.thumbnail_path,
                  aw.medium, aw.dimensions, 
                  ar.Fname || ' ' || ar.Lname as artist_name,
                  c.Name as auctioneer_name,
                  (SELECT COUNT(*) FROM Bids_On b WHERE b.Item_Id = auc.Item_Id) as bid_count
           FROM Auction_Item auc
           JOIN Artwork aw ON auc.Item_Id = aw.Item_Id
           JOIN Artist ar ON aw.Artist_Id = ar.Artist_Id
           LEFT JOIN Consignor c ON auc.Consignor_Id = c.Consignor_Id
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
        "SELECT * FROM Auction_Item WHERE Item_Id = :id AND status = 'active' FOR UPDATE",
        { id: auctionId },
        { outFormat: oracledb.OUT_FORMAT_OBJECT }
      );

      if (auction.rows.length === 0) {
        throw new Error('Auction not found or not active');
      }

      const auc = auction.rows[0];
      const minBid = (auc.HAMMER_PRICE || auc.STARTING_PRICE) + (auc.BID_INCREMENT || 0);

      if (parseFloat(bidAmount) < minBid) {
        throw new Error(`Minimum bid is ${minBid}`);
      }

      // Reset previous winning bids
      await connection.execute(
        "UPDATE Bids_On SET Result = 'outbid' WHERE Item_Id = :auctionId AND Result = 'winning'",
        { auctionId }
      );

      // Insert new bid
      await connection.execute(
        `INSERT INTO Bids_On (Item_Id, Bidder_Id, Result, Bid_Amount)
         VALUES (:auctionId, :bidderId, 'winning', :bidAmount)`,
        {
          auctionId,
          bidderId: req.user.userId,
          bidAmount: parseFloat(bidAmount),
        }
      );

      // Update auction current bid
      await connection.execute(
        'UPDATE Auction_Item SET Hammer_Price = :bidAmount WHERE Item_Id = :auctionId',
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
      `SELECT auc.Item_Id as auction_id, auc.Starting_Price as starting_bid, auc.Hammer_Price as current_bid,
              auc.status, auc.end_time, auc.bid_increment, auc.reserve_price,
              aw.Artwork_Id as artwork_id, aw.Title as title, aw.description, aw.image_path, aw.thumbnail_path,
              aw.medium, aw.dimensions, aw.Year_Created, aw.category,
              ar.Fname || ' ' || ar.Lname as artist_name,
              c.Name as auctioneer_name
       FROM Auction_Item auc
       JOIN Artwork aw ON auc.Item_Id = aw.Item_Id
       JOIN Artist ar ON aw.Artist_Id = ar.Artist_Id
       LEFT JOIN Consignor c ON auc.Consignor_Id = c.Consignor_Id
       WHERE auc.Item_Id = :id`,
      { id: auctionId }
    );

    const bids = await executeQuery(
      `SELECT b.Item_Id as bid_id, b.Bid_Amount as bid_amount, b.Bid_Time as bid_time, 
              CASE WHEN b.Result = 'winning' THEN 1 ELSE 0 END as is_winning, 
              bi.Name as username
       FROM Bids_On b 
       JOIN Bidder bi ON b.Bidder_Id = bi.Bidder_Id
       WHERE b.Item_Id = :id ORDER BY b.Bid_Time DESC`,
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