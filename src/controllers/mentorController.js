const Mentor = require('../models/Mentor');

const listMentors = async (req, res, next) => {
  try {
    const mentors = await Mentor.find().sort({ rating: -1 });
    res.json({ mentors });
  } catch (err) {
    next(err);
  }
};

const recommendMentors = async (req, res, next) => {
  try {
    const { skills } = req.body; // array of skills
    if (!skills || !Array.isArray(skills)) return res.status(400).json({ message: 'Provide skills array' });
    const mentors = await Mentor.find({ skills: { $in: skills } }).limit(10);
    res.json({ mentors });
  } catch (err) {
    next(err);
  }
};

module.exports = { listMentors, recommendMentors };
