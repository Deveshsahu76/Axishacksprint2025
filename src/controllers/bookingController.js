const Booking = require('../models/Booking');
const Mentor = require('../models/Mentor');

const createBooking = async (req, res, next) => {
  try {
    const { mentorId, date, message } = req.body;
    const mentor = await Mentor.findById(mentorId);
    if (!mentor) return res.status(404).json({ message: 'Mentor not found' });
    const booking = await Booking.create({ user: req.user._id, mentor: mentorId, date, message });
    res.status(201).json({ booking });
  } catch (err) {
    next(err);
  }
};

const listBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('mentor', 'name skills');
    res.json({ bookings });
  } catch (err) {
    next(err);
  }
};

module.exports = { createBooking, listBookings };
