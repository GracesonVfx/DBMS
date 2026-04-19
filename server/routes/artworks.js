// server/routes/artworks.js
import express from 'express';
import path from 'path';
import fs from 'fs';
import sharp from 'sharp';
import oracledb from 'oracledb';
import { executeQuery, executeTransaction } from '../config/database.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';
import { uploadArtwork } from '../middleware/upload.js';

const router = express.Router();

// Upload artwork (Artist only)
router.post(
  '/',
  authenticateToken,
  authorizeRole('artist'),
  uploadArtwork.single('artwork'),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No artwork file uploaded' });
      }

      const { title, description, medium, dimensions, yearCreated, category, tags } = req.body;

      if (!title) {
        return res.status(400).json({ error: 'Title is required' });
      }

      // Generate thumbnail
      const thumbnailFilename = `thumb_${req.file.filename}`;
      const thumbnailPath = path.join(req.file.destination, thumbnailFilename);

      await sharp(req.file.path)
        .resize(400, 400, { fit: 'cover', position: 'center' })
        .jpeg({ quality: 80 })
        .toFile(thumbnailPath);

      const result = await executeQuery(
        `INSERT INTO Artwork (
          Artist_Id, Title, description, medium, dimensions,
          Year_Created, image_filename, image_path, thumbnail_path,
          category, tags
        ) VALUES (
          :artistUserId, :title, :description, :medium, :dimensions,
          :yearCreated, :imageFilename, :imagePath, :thumbnailPath,
          :category, :tags
        ) RETURNING Artwork_Id INTO :artworkId`,
        {
          artistUserId: req.user.userId,
          title,
          description: description || null,
          medium: medium || null,
          dimensions: dimensions || null,
          yearCreated: yearCreated ? parseInt(yearCreated) : null,
          imageFilename: req.file.filename,
          imagePath: `/uploads/artworks/${req.file.filename}`,
          thumbnailPath: `/uploads/artworks/${thumbnailFilename}`,
          category: category || null,
          tags: tags || null,
          artworkId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        }
      );

      const artworkId = result.outBinds.artworkId[0];

      const artwork = await executeQuery(
        'SELECT * FROM Artwork WHERE Artwork_Id = :id',
        { id: artworkId }
      );

      res.status(201).json({
        message: 'Artwork uploaded successfully',
        artwork: artwork.rows[0],
      });
    } catch (err) {
      console.error('Upload error:', err);
      // Clean up uploaded file on error
      if (req.file) {
        fs.unlink(req.file.path, () => {});
      }
      res.status(500).json({ error: 'Failed to upload artwork' });
    }
  }
);

// Get artworks for a specific artist
router.get('/artist/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const parsedLimit = parseInt(limit);

    const result = await executeQuery(
      `SELECT * FROM (
         SELECT a.*, ROWNUM rnum FROM (
           SELECT a.*, ar.Fname || ' ' || ar.Lname as artist_name, u.username as artist_username
           FROM Artwork a
           JOIN Artist ar ON a.Artist_Id = ar.Artist_Id
           JOIN users u ON ar.Artist_Id = u.user_id
           WHERE a.Artist_Id = :userId AND a.is_available = 1
           ORDER BY a.created_at DESC
         ) a WHERE ROWNUM <= :offsetPlusLimit
       ) WHERE rnum > :offset`,
      { userId: parseInt(userId), offsetPlusLimit: offset + parsedLimit, offset }
    );

    const countResult = await executeQuery(
      'SELECT COUNT(*) as total FROM Artwork WHERE Artist_Id = :userId AND is_available = 1',
      { userId: parseInt(userId) }
    );

    res.json({
      artworks: result.rows,
      total: countResult.rows[0].TOTAL,
      page: parseInt(page),
      totalPages: Math.ceil(countResult.rows[0].TOTAL / parseInt(limit)),
    });
  } catch (err) {
    console.error('Fetch artworks error:', err);
    res.status(500).json({ error: 'Failed to fetch artworks' });
  }
});

// Get all available artworks (for bidders)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 30, category, search, sort = 'newest' } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const parsedLimit = parseInt(limit);

    let whereClause = 'WHERE a.is_available = 1';
    const baseBinds = {};

    if (category) {
      whereClause += ' AND a.category = :category';
      baseBinds.category = category;
    }

    if (search) {
      whereClause += ' AND (LOWER(a.Title) LIKE :search OR LOWER(a.description) LIKE :search OR LOWER(a.tags) LIKE :search)';
      baseBinds.search = `%${search.toLowerCase()}%`;
    }

    let orderClause = 'ORDER BY a.created_at DESC';
    if (sort === 'oldest') orderClause = 'ORDER BY a.created_at ASC';
    if (sort === 'title') orderClause = 'ORDER BY a.Title ASC';

    const result = await executeQuery(
      `SELECT * FROM (
         SELECT a.*, ROWNUM rnum FROM (
           SELECT a.*, ar.Fname || ' ' || ar.Lname as artist_name, u.username as artist_username
           FROM Artwork a
           JOIN Artist ar ON a.Artist_Id = ar.Artist_Id
           JOIN users u ON ar.Artist_Id = u.user_id
           ${whereClause}
           ${orderClause}
         ) a WHERE ROWNUM <= :offsetPlusLimit
       ) WHERE rnum > :offset`,
      { ...baseBinds, offsetPlusLimit: offset + parsedLimit, offset }
    );

    const countResult = await executeQuery(
      `SELECT COUNT(*) as total FROM Artwork a ${whereClause}`,
      baseBinds
    );

    res.json({
      artworks: result.rows,
      total: countResult.rows[0].TOTAL,
      page: parseInt(page),
      totalPages: Math.ceil(countResult.rows[0].TOTAL / parseInt(limit)),
    });
  } catch (err) {
    console.error('Fetch all artworks error:', err);
    res.status(500).json({ error: 'Failed to fetch artworks' });
  }
});

// Get single artwork
router.get('/:artworkId', async (req, res) => {
  try {
    const result = await executeQuery(
      `SELECT a.*, ar.Fname || ' ' || ar.Lname as artist_name, u.username as artist_username,
              ar.Style as studio_name, ar.Nationality as specialization, '' as artist_statement
       FROM Artwork a
       JOIN Artist ar ON a.Artist_Id = ar.Artist_Id
       JOIN users u ON ar.Artist_Id = u.user_id
       WHERE a.Artwork_Id = :artworkId`,
      { artworkId: parseInt(req.params.artworkId) }
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Artwork not found' });
    }

    res.json({ artwork: result.rows[0] });
  } catch (err) {
    console.error('Fetch artwork error:', err);
    res.status(500).json({ error: 'Failed to fetch artwork' });
  }
});

// Update artwork
router.put('/:artworkId', authenticateToken, authorizeRole('artist'), async (req, res) => {
  try {
    const { title, description, medium, dimensions, yearCreated, category, tags } = req.body;

    // Verify ownership
    const ownership = await executeQuery(
      'SELECT Artwork_Id FROM Artwork WHERE Artwork_Id = :id AND Artist_Id = :userId',
      { id: parseInt(req.params.artworkId), userId: req.user.userId }
    );

    if (ownership.rows.length === 0) {
      return res.status(403).json({ error: 'Not authorized to edit this artwork' });
    }

    await executeQuery(
      `UPDATE Artwork SET
        Title = :title, description = :description, medium = :medium,
        dimensions = :dimensions, Year_Created = :yearCreated,
        category = :category, tags = :tags
       WHERE Artwork_Id = :artworkId`,
      {
        title,
        description: description || null,
        medium: medium || null,
        dimensions: dimensions || null,
        yearCreated: yearCreated ? parseInt(yearCreated) : null,
        category: category || null,
        tags: tags || null,
        artworkId: parseInt(req.params.artworkId),
      }
    );

    res.json({ message: 'Artwork updated successfully' });
  } catch (err) {
    console.error('Update artwork error:', err);
    res.status(500).json({ error: 'Failed to update artwork' });
  }
});

// Delete artwork
router.delete('/:artworkId', authenticateToken, authorizeRole('artist'), async (req, res) => {
  try {
    const artwork = await executeQuery(
      'SELECT * FROM Artwork WHERE Artwork_Id = :id AND Artist_Id = :userId',
      { id: parseInt(req.params.artworkId), userId: req.user.userId }
    );

    if (artwork.rows.length === 0) {
      return res.status(403).json({ error: 'Not authorized to delete this artwork' });
    }

    const artworkData = artwork.rows[0];
    const filePath = path.join(process.cwd(), 'uploads', 'artworks', artworkData.IMAGE_FILENAME);
    const thumbPath = path.join(process.cwd(), artworkData.THUMBNAIL_PATH?.replace(/^\//, '') || '');

    fs.unlink(filePath, () => {});
    fs.unlink(thumbPath, () => {});

    await executeQuery(
      'DELETE FROM Artwork WHERE Artwork_Id = :id',
      { id: parseInt(req.params.artworkId) }
    );

    res.json({ message: 'Artwork deleted successfully' });
  } catch (err) {
    console.error('Delete artwork error:', err);
    res.status(500).json({ error: 'Failed to delete artwork' });
  }
});

export default router;