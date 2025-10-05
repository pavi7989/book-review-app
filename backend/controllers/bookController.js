const Book = require('../models/Book');
const Review = require('../models/Review');

// Add a new book
exports.addBook = async (req, res) => {
  const { title, author, description, genre, year } = req.body;
  try {
    const book = new Book({
      title,
      author,
      description,
      genre,
      year,
      addedBy: req.user.id
    });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    console.error("Error adding book:", err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Get all books with pagination, search, filter, and average rating
exports.getBooks = async (req, res) => {
  const { page = 1, limit = 5, search, genre, sort } = req.query;
  let query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { author: { $regex: search, $options: 'i' } }
    ];
  }

  if (genre) query.genre = genre;

  let sortOption = {};
  if (sort === 'year') sortOption.year = -1;

  try {
    const booksRaw = await Book.find(query)
      .sort(sortOption)
      .skip((page - 1) * parseInt(limit))
      .limit(parseInt(limit))
      .populate('addedBy', 'name');

    // Compute averageRating and fetch reviews
    const books = await Promise.all(
      booksRaw.map(async (book) => {
        const reviews = await Review.find({ bookId: book._id }).populate('userId', 'name');
        const averageRating = reviews.length
          ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
          : 0;
        return { ...book.toObject(), averageRating, reviews };
      })
    );

    const total = await Book.countDocuments(query);
    res.json({ books, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    console.error("Error fetching books:", err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Get single book by ID with reviews populated
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate('addedBy', 'name email');

    if (!book) return res.status(404).json({ msg: 'Book not found' });

    const reviews = await Review.find({ bookId: req.params.id })
      .populate('userId', 'name');
    const averageRating = reviews.length
      ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
      : 0;

    res.json({ ...book.toObject(), reviews, averageRating });
  } catch (err) {
    console.error("Error fetching book by ID:", err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Update a book
exports.updateBook = async (req, res) => {
  try {
    let book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: 'Book not found' });
    if (book.addedBy.toString() !== req.user.id)
      return res.status(403).json({ msg: 'Not authorized' });

    book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(book);
  } catch (err) {
    console.error("Error updating book:", err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Delete a book
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: 'Book not found' });
    if (book.addedBy.toString() !== req.user.id)
      return res.status(403).json({ msg: 'Not authorized' });

    await book.remove();
    await Review.deleteMany({ bookId: req.params.id }); // Clean up reviews
    res.json({ msg: 'Book deleted' });
  } catch (err) {
    console.error("Error deleting book:", err);
    res.status(500).json({ msg: 'Server error' });
  }
};
