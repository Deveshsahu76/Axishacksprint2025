const express = require('express');
const router = express.Router();
const bookingCtrl = require('../controllers/bookingController');
const auth = require('../middleware/auth');

router.post('/', auth, bookingCtrl.createBooking);
router.get('/', auth, bookingCtrl.listBookings);

module.exports = router;
