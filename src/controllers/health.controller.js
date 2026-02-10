async function healthCheck(req, res) {
  res.status(200).json({
    status: true,
    message: 'AP_TRANSCO API is running',
    uptime: process.uptime()
  });
}

module.exports = { healthCheck };
