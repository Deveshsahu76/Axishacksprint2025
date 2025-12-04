const { validationResult } = require('express-validator');
const User = require('../models/User');

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password -refreshTokens -resetPasswordToken -resetPasswordExpires');
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, bio } = req.body;
    const user = await User.findById(req.user._id);
    if (name) user.name = name;
    if (bio) user.bio = bio;
    await user.save();
    res.json({ message: 'Profile updated', user: { id: user._id, name: user.name, email: user.email, bio: user.bio } });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProfile, updateProfile };
