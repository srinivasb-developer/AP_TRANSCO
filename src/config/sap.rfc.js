const { Client } = require('node-rfc');
const { sap } = require('./env');
const logger = require('../utils/logger');

const sapClient = new Client(sap);

const connectSAP = async () => {
  try {
    if (sapClient.alive) {
      logger.info('ℹ️ SAP already connected', { timestamp: new Date().toISOString() });
      return;
    }

    logger.info('🔄 Connecting to SAP...', { timestamp: new Date().toISOString() });

    await sapClient.open();

    if (sapClient.alive) {
      logger.info('✅ SAP Connected Successfully', { timestamp: new Date().toISOString() });
    } else {
      logger.error('❌ SAP Connection Failed: SAP client not alive after open', { timestamp: new Date().toISOString() });
    }

  } catch (error) {
    logger.error('❌ SAP Connection Exception', {
      message: error.message,
      code: error.code,
      key: error.key,
      timestamp: new Date().toISOString()
    });
    throw error;
  }
};

module.exports = { sapClient, connectSAP };
