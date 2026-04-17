// server/config/database.js
import oracledb from 'oracledb';
import dotenv from 'dotenv';

dotenv.config();

// For Oracle 11g thick client mode
// Make sure Oracle Instant Client is installed and configured
try {
  oracledb.initOracleClient({ libDir: process.env.ORACLE_CLIENT_DIR || undefined });
} catch (err) {
  console.log('Oracle client already initialized or running in thin mode');
}

const dbConfig = {
  user: process.env.DB_USER || 'art_auction',
  password: process.env.DB_PASSWORD || 'password123',
  connectString: process.env.DB_CONNECT_STRING || 'localhost:1521/XE',
};

let pool;

export async function initializePool() {
  try {
    pool = await oracledb.createPool({
      ...dbConfig,
      poolMin: 2,
      poolMax: 10,
      poolIncrement: 1,
      poolTimeout: 60,
    });
    console.log('Oracle connection pool created successfully');

    // Test connection
    const connection = await pool.getConnection();
    const result = await connection.execute('SELECT 1 FROM dual');
    console.log('Database connection verified:', result.rows);
    await connection.close();

    return pool;
  } catch (err) {
    console.error('Failed to create Oracle pool:', err);
    throw err;
  }
}

export async function getConnection() {
  if (!pool) {
    await initializePool();
  }
  return pool.getConnection();
}

export async function executeQuery(sql, binds = [], options = {}) {
  let connection;
  try {
    connection = await getConnection();
    const result = await connection.execute(sql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
      autoCommit: true,
      ...options,
    });
    return result;
  } catch (err) {
    console.error('Query execution error:', err);
    throw err;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error('Error closing connection:', err);
      }
    }
  }
}

export async function executeTransaction(callback) {
  let connection;
  try {
    connection = await getConnection();
    const result = await callback(connection);
    await connection.commit();
    return result;
  } catch (err) {
    if (connection) {
      try {
        await connection.rollback();
      } catch (rollbackErr) {
        console.error('Rollback error:', rollbackErr);
      }
    }
    throw err;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error('Error closing connection:', err);
      }
    }
  }
}

export default { initializePool, getConnection, executeQuery, executeTransaction };