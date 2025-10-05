const express = require('express');
const auth = require('../middleware/authMiddleware');
const {
  addReview,
  updateReview,
  deleteReview,
  getReviewsByBook
} = require('../controllers/reviewController');

const router = express.Router();

router.post('/:bookId', auth, addReview);
router.get('/:bookId', getReviewsByBook);
router.put('/:id', auth, updateReview);
router.delete('/:id', auth, deleteReview);


module.exports = router;
