const express = require('express');
const router = express.Router();
const dashCtrl = require('../controllers/dashboardController');
const auth = require('../middleware/auth');

router.get('/stats', auth, dashCtrl.stats);

module.exports = router;
