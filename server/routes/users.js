// server/routes/users.js
import express from 'express';
import bcrypt from 'bcryptjs';
import oracledb from 'oracledb';
import { executeQuery, executeTransaction } from '../config/database.js';
import { generateToken, authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Register user
router.post('/register', async (req, res) => {
  try {
    const {
      username, email, password, role, fullName,
      phone, governmentId, bio,
      // Artist-specific fields
      studioName, specialization, portfolioUrl, yearsExperience, artistStatement
    } = req.body;

    // Validate required fields
    if (!username || !email || !password || !role || !fullName) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check existing user
    const existing = await executeQuery(
      'SELECT user_id FROM users WHERE username = :username OR email = :email',
      { username, email }
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Username or email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await executeTransaction(async (connection) => {
      // Insert user
      const userResult = await connection.execute(
        `INSERT INTO users (username, email, password_hash, role, full_name, phone, government_id, bio)
         VALUES (:username, :email, :passwordHash, :role, :fullName, :phone, :governmentId, :bio)
         RETURNING user_id INTO :userId`,
        {
          username,
          email,
          passwordHash,
          role,
          fullName,
          phone: phone || null,
          governmentId: governmentId || null,
          bio: bio || null,
          userId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        }
      );

      const userId = userResult.outBinds.userId[0];

      // If artist, insert artist profile
      if (role === 'artist') {
        await connection.execute(
          `INSERT INTO artist_profiles (user_id, studio_name, specialization, portfolio_url, years_experience, artist_statement)
           VALUES (:userId, :studioName, :specialization, :portfolioUrl, :yearsExperience, :artistStatement)`,
          {
            userId,
            studioName: studioName || null,
            specialization: specialization || null,
            portfolioUrl: portfolioUrl || null,
            yearsExperience: yearsExperience || null,
            artistStatement: artistStatement || null,
          }
        );
      }

      return userId;
    });

    // Fetch the created user
    const newUser = await executeQuery(
      'SELECT user_id, username, email, role, full_name FROM users WHERE user_id = :id',
      { id: result }
    );

    const token = generateToken(newUser.rows[0]);

    res.status(201).json({
      message: 'Registration successful',
      user: newUser.rows[0],
      token,
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ error: 'Registration failed', details: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await executeQuery(
      'SELECT * FROM users WHERE email = :email AND is_active = 1',
      { email }
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const validPassword = await bcrypt.compare(password, user.PASSWORD_HASH);

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user);

    // Get role-specific data
    let profileData = null;
    if (user.ROLE === 'artist') {
      const profile = await executeQuery(
        'SELECT * FROM artist_profiles WHERE user_id = :userId',
        { userId: user.USER_ID }
      );
      profileData = profile.rows[0] || null;
    }

    res.json({
      user: {
        USER_ID: user.USER_ID,
        USERNAME: user.USERNAME,
        EMAIL: user.EMAIL,
        ROLE: user.ROLE,
        FULL_NAME: user.FULL_NAME,
        PHONE: user.PHONE,
        BIO: user.BIO,
      },
      profile: profileData,
      token,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get user profile
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const result = await executeQuery(
      `SELECT u.user_id, u.username, u.email, u.role, u.full_name, u.phone,
              u.government_id, u.bio, u.profile_image_path, u.created_at
       FROM users u WHERE u.user_id = :userId`,
      { userId: req.user.userId }
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = result.rows[0];
    let profile = null;

    if (user.ROLE === 'artist') {
      const artistResult = await executeQuery(
        'SELECT * FROM artist_profiles WHERE user_id = :userId',
        { userId: req.user.userId }
      );
      profile = artistResult.rows[0] || null;
    }

    res.json({ user, profile });
  } catch (err) {
    console.error('Profile fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user profile
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const { fullName, phone, bio, studioName, specialization, portfolioUrl, yearsExperience, artistStatement } = req.body;

    await executeTransaction(async (connection) => {
      await connection.execute(
        `UPDATE users SET full_name = :fullName, phone = :phone, bio = :bio
         WHERE user_id = :userId`,
        {
          fullName,
          phone: phone || null,
          bio: bio || null,
          userId: req.user.userId,
        }
      );

      if (req.user.role === 'artist') {
        await connection.execute(
          `UPDATE artist_profiles SET
            studio_name = :studioName,
            specialization = :specialization,
            portfolio_url = :portfolioUrl,
            years_experience = :yearsExperience,
            artist_statement = :artistStatement
           WHERE user_id = :userId`,
          {
            studioName: studioName || null,
            specialization: specialization || null,
            portfolioUrl: portfolioUrl || null,
            yearsExperience: yearsExperience || null,
            artistStatement: artistStatement || null,
            userId: req.user.userId,
          }
        );
      }
    });

    res.json({ message: 'Profile updated successfully' });
  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Delete user
router.delete('/profile', authenticateToken, async (req, res) => {
  try {
    await executeQuery(
      'UPDATE users SET is_active = 0 WHERE user_id = :userId',
      { userId: req.user.userId }
    );
    res.json({ message: 'Account deactivated successfully' });
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ error: 'Failed to delete account' });
  }
});

export default router;