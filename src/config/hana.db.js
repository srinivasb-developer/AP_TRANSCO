const hana = require("@sap/hana-client");
const { hana: hanaConfig } = require("./env");
const logger = require("../utils/logger");

let conn;

const connectHana = () => {
  return new Promise((resolve, reject) => {
    conn = hana.createConnection();
    logger.info("🔄 Connecting to HANA...", {
      serverNode: hanaConfig.serverNode,
    });

    conn.connect(hanaConfig, (err) => {
      if (err) {
        logger.error("❌ HANA Connection Failed", { message: err.message });
        return reject(err);
      }
      logger.info("✅ HANA Connected Successfully");
      resolve(conn);
    });
  });
};

// Execute a query
const executeQuery = (query, params = []) => {
  return new Promise((resolve, reject) => {
    if (!conn) return reject(new Error("HANA connection not established"));
    conn.exec(query, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
};

module.exports = { connectHana, executeQuery };
