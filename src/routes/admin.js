const express = require('express');
const router = express.Router();
const adminCtrl = require('../controllers/adminController');
const auth = require('../middleware/auth');
const { permit } = require('../middleware/role');

router.get('/users', auth, permit('admin'), adminCtrl.listUsers);
router.delete('/users/:id', auth, permit('admin'), adminCtrl.deleteUser);
router.delete('/posts/:id', auth, permit('admin'), adminCtrl.deletePostAdmin);

module.exports = router;
