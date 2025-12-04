const User = require('../models/User');
const Post = require('../models/Post');

const listUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password -refreshTokens');
    res.json({ users });
  } catch (err) {
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await user.remove();
    res.json({ message: 'User deleted' });
  } catch (err) {
    next(err);
  }
};

const deletePostAdmin = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    await post.remove();
    res.json({ message: 'Post deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { listUsers, deleteUser, deletePostAdmin };
