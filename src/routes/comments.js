const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const commentCtrl = require('../controllers/commentController');
const auth = require('../middleware/auth');

router.post('/', auth, [body('postId').notEmpty(), body('content').notEmpty()], commentCtrl.addComment);
router.delete('/:id', auth, commentCtrl.deleteComment);

module.exports = router;
