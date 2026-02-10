const mysql = require('mysql2/promise');
const { mysql: mysqlConfig } = require('./env');
const logger = require('../utils/logger');

let pool;

const connectMySQL = async () => {
  try {
    pool = mysql.createPool({
      host: mysqlConfig.host,
      user: mysqlConfig.user,
      password: mysqlConfig.password,
      database: mysqlConfig.database,
      port: mysqlConfig.port,
      waitForConnections: true,
      connectionLimit: 10
    });

    // REAL TEST CONNECTION
    await pool.query('SELECT 1');

    logger.info('✅ MySQL Connected Successfully');
    return pool;
  } catch (err) {
    logger.error('MySQL Connection Failed', { message: err.message });
    throw err;
  }
};

const executeMySQLQuery = async (query, params = []) => {
  if (!pool) throw new Error('MySQL connection not established');
  const [rows] = await pool.execute(query, params);
  return rows;
};

module.exports = { connectMySQL, executeMySQLQuery };
