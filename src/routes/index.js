const router = require('express').Router();

router.use('/', require('./health.router'));
router.use('/', require('./app.router'));

module.exports = router;
