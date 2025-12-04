const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const postCtrl = require('../controllers/postController');
const auth = require('../middleware/auth');

router.get('/', postCtrl.getPosts);
router.post('/', auth, [body('title').notEmpty(), body('content').notEmpty()], postCtrl.createPost);
router.get('/:id', postCtrl.getPost);
router.put('/:id', auth, postCtrl.updatePost);
router.delete('/:id', auth, postCtrl.deletePost);

module.exports = router;
