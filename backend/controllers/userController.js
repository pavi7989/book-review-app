const User = require('../models/User');
const Book = require('../models/Book');
exports.getMe = async (req, res) => {
  try {
    // req.user is set by auth middleware
    const user = await User.findById(req.user.id).select('-password'); // exclude password
    if (!user) return res.status(404).json({ msg: 'User not found' });
    const books = await Book.find({ addedBy: user._id });
    res.json({ ...user.toObject(), books });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};
