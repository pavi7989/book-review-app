const Review = require('../models/Review');

// Add Review
exports.addReview = async (req, res) => {
  const { rating, reviewText } = req.body;
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ msg: 'Unauthorized, user not found in token' });
    }

    const review = new Review({
      book: req.params.bookId,
      user: req.user.id,
      rating,
      reviewText,
    });

    await review.save();
    res.status(201).json(review);
  } catch (err) {
    console.error("Add Review Error:", err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Update Review
exports.updateReview = async (req, res) => {
  try {
    let review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ msg: 'Review not found' });

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Not authorized' });
    }

    review = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(review);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Delete Review
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ msg: 'Review not found' });

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Not authorized' });
    }

    await review.deleteOne();
    res.json({ msg: 'Review deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Get all reviews for a book
exports.getReviewsByBook = async (req, res) => {
  try {
    const reviews = await Review.find({ book: req.params.bookId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};
