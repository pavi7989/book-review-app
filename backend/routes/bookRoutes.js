const express = require('express');
const auth = require('../middleware/authMiddleware');
const { addBook, getBooks, getBookById, updateBook, deleteBook } = require('../controllers/bookController');

const router = express.Router();

router.post('/', auth, addBook);
router.get('/', getBooks); // Public
router.get('/:id', getBookById); // Public
router.put('/:id', auth, updateBook);
router.delete('/:id', auth, deleteBook);

module.exports = router;