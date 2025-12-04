const User = require('../models/User');
const Post = require('../models/Post');

const stats = async (req, res, next) => {
  try {
    const users = await User.countDocuments();
    const posts = await Post.countDocuments();
    res.json({ users, posts });
  } catch (err) {
    next(err);
  }
};

module.exports = { stats };
