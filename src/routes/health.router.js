const router = require('express').Router();
const { healthCheck } = require('../controllers/health.controller');

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: API Health Check
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: API is running
 */
router.get('/health', healthCheck);

module.exports = router;
