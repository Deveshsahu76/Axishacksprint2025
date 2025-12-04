const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authCtrl = require('../controllers/authController');
const { loginLimiter } = require('../middleware/rateLimiter');

router.post('/register', [body('name').notEmpty(), body('email').isEmail(), body('password').isLength({ min: 6 })], authCtrl.register);
router.post('/login', loginLimiter, authCtrl.login);
router.post('/refresh-token', authCtrl.refreshToken);
router.post('/logout', authCtrl.logout);
router.post('/forgot-password', [body('email').isEmail()], authCtrl.forgotPassword);
router.post('/reset-password/:token', [body('password').isLength({ min: 6 })], authCtrl.resetPassword);

module.exports = router;
