const express = require('express');
const router = express.Router();
const mentorCtrl = require('../controllers/mentorController');
const auth = require('../middleware/auth');

router.get('/', mentorCtrl.listMentors);
router.post('/recommend', auth, mentorCtrl.recommendMentors);

module.exports = router;
