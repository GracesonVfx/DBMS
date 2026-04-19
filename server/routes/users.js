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
      phone, bio,
      // Artist-specific fields
      studioName, specialization, portfolioUrl, yearsExperience, artistStatement,
      style, nationality, mentorArtistId
    } = req.body;

    if (!username || !email || !password || !role || !fullName) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const existing = await executeQuery(
      'SELECT user_id FROM users WHERE username = :username OR email = :email',
      { username, email }
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Username or email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    // Split full name for Artist Fname, Lname
    const nameParts = fullName.trim().split(' ');
    const fname = nameParts[0];
    const lname = nameParts.length > 1 ? nameParts.slice(1).join(' ') : null;

    const dbRole = role === 'auctioneer' ? 'consignor' : role;

    const result = await executeTransaction(async (connection) => {
      // 1. Insert into unified auth table
      const userResult = await connection.execute(
        `INSERT INTO users (username, email, password_hash, role)
         VALUES (:username, :email, :passwordHash, :role)
         RETURNING user_id INTO :userId`,
        {
          username, email, passwordHash, role: dbRole,
          userId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        }
      );

      const userId = userResult.outBinds.userId[0];

      // 2. Insert into role-specific ER tables
      if (role === 'artist') {
        await connection.execute(
          `INSERT INTO Artist (Artist_Id, Fname, Lname, Style, Nationality, Mentor_Artist_Id)
           VALUES (:userId, :fname, :lname, :style, :nationality, :mentorId)`,
          {
            userId, fname, lname,
            style: style || null,
            nationality: nationality || null,
            mentorId: mentorArtistId || null
          }
        );
      } else if (role === 'bidder') {
        await connection.execute(
          `INSERT INTO Bidder (Bidder_Id, Name) VALUES (:userId, :fullName)`,
          { userId, fullName }
        );
        if (phone) {
          await connection.execute(
            `INSERT INTO Phone_No (Bidder_Id, Bidder_PhoNo) VALUES (:userId, :phone)`,
            { userId, phone }
          );
        }
      } else if (role === 'consignor' || role === 'auctioneer') {
        // We'll treat auctioneer role from frontend as consignor
        await connection.execute(
          `INSERT INTO Consignor (Consignor_Id, Name, Consignor_Email) VALUES (:userId, :fullName, :email)`,
          { userId, fullName, email }
        );
      }

      return userId;
    });

    const newUser = await executeQuery(
      'SELECT user_id, username, email, role FROM users WHERE user_id = :id',
      { id: result }
    );
    const userRow = newUser.rows[0];
    // Map FULL_NAME for frontend display
    userRow.FULL_NAME = fullName;

    const token = generateToken(userRow);

    res.status(201).json({
      message: 'Registration successful',
      user: userRow,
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

    // Get role-specific data to retrieve Full Name and Profile
    let profileData = null;
    let fullName = user.USERNAME;

    if (user.ROLE === 'artist') {
      const profile = await executeQuery(
        'SELECT * FROM Artist WHERE Artist_Id = :userId',
        { userId: user.USER_ID }
      );
      if (profile.rows.length > 0) {
        profileData = profile.rows[0];
        fullName = `${profileData.FNAME} ${profileData.LNAME || ''}`.trim();
      }
    } else if (user.ROLE === 'bidder') {
      const profile = await executeQuery(
        'SELECT b.*, p.Bidder_PhoNo FROM Bidder b LEFT JOIN Phone_No p ON b.Bidder_Id = p.Bidder_Id WHERE b.Bidder_Id = :userId',
        { userId: user.USER_ID }
      );
      if (profile.rows.length > 0) {
        profileData = profile.rows[0];
        fullName = profileData.NAME;
      }
    } else if (user.ROLE === 'consignor' || user.ROLE === 'auctioneer') {
      const profile = await executeQuery(
        'SELECT * FROM Consignor WHERE Consignor_Id = :userId',
        { userId: user.USER_ID }
      );
      if (profile.rows.length > 0) {
        profileData = profile.rows[0];
        fullName = profileData.NAME;
      }
    }

    const mappedUser = {
      USER_ID: user.USER_ID,
      USERNAME: user.USERNAME,
      EMAIL: user.EMAIL,
      ROLE: user.ROLE,
      FULL_NAME: fullName
    };

    const token = generateToken(mappedUser);

    res.json({
      user: mappedUser,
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
      `SELECT user_id, username, email, role FROM users WHERE user_id = :userId`,
      { userId: req.user.userId }
    );

    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });
    const user = result.rows[0];
    let profile = null;
    let fullName = user.USERNAME;

    if (user.ROLE === 'artist') {
      const p = await executeQuery('SELECT * FROM Artist WHERE Artist_Id = :userId', { userId: req.user.userId });
      if (p.rows.length > 0) {
        profile = p.rows[0];
        fullName = `${profile.FNAME} ${profile.LNAME || ''}`.trim();
      }
    } else if (user.ROLE === 'bidder') {
      const p = await executeQuery('SELECT b.*, p.Bidder_PhoNo as PHONE FROM Bidder b LEFT JOIN Phone_No p ON b.Bidder_Id = p.Bidder_Id WHERE b.Bidder_Id = :userId', { userId: req.user.userId });
      if (p.rows.length > 0) {
        profile = p.rows[0];
        fullName = profile.NAME;
      }
    } else {
      const p = await executeQuery('SELECT * FROM Consignor WHERE Consignor_Id = :userId', { userId: req.user.userId });
      if (p.rows.length > 0) {
        profile = p.rows[0];
        fullName = profile.NAME;
      }
    }

    user.FULL_NAME = fullName;
    res.json({ user, profile });
  } catch (err) {
    console.error('Profile fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user profile (minimal implementation for ER schema)
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const { fullName, phone, style, nationality } = req.body;

    await executeTransaction(async (connection) => {
      if (req.user.role === 'artist') {
        const nameParts = fullName.trim().split(' ');
        const fname = nameParts[0];
        const lname = nameParts.length > 1 ? nameParts.slice(1).join(' ') : null;
        await connection.execute(
          `UPDATE Artist SET Fname = :fname, Lname = :lname, Style = :style, Nationality = :nat WHERE Artist_Id = :userId`,
          { fname, lname, style: style || null, nat: nationality || null, userId: req.user.userId }
        );
      } else if (req.user.role === 'bidder') {
        await connection.execute(`UPDATE Bidder SET Name = :fullName WHERE Bidder_Id = :userId`, { fullName, userId: req.user.userId });
        if (phone) {
          // Delete old, insert new
          await connection.execute(`DELETE FROM Phone_No WHERE Bidder_Id = :userId`, { userId: req.user.userId });
          await connection.execute(`INSERT INTO Phone_No (Bidder_Id, Bidder_PhoNo) VALUES (:userId, :phone)`, { userId: req.user.userId, phone });
        }
      } else {
        await connection.execute(`UPDATE Consignor SET Name = :fullName WHERE Consignor_Id = :userId`, { fullName, userId: req.user.userId });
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
    await executeQuery('UPDATE users SET is_active = 0 WHERE user_id = :userId', { userId: req.user.userId });
    res.json({ message: 'Account deactivated successfully' });
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ error: 'Failed to delete account' });
  }
});

export default router;