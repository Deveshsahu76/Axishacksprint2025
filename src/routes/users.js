const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const userCtrl = require('../controllers/userController');
const auth = require('../middleware/auth');

router.get('/me', auth, userCtrl.getProfile);
router.put('/me', auth, [body('name').optional().isString(), body('bio').optional().isString()], userCtrl.updateProfile);

module.exports = router;
