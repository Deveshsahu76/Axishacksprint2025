const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/users', require('./users'));
router.use('/posts', require('./posts'));
router.use('/comments', require('./comments'));
router.use('/mentors', require('./mentors'));
router.use('/bookings', require('./bookings'));
router.use('/admin', require('./admin'));
router.use('/dashboard', require('./dashboard'));

module.exports = router;
