import { Link } from 'react-router-dom';

const BookCard = ({ book }) => (
  <div className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4">
    <h3 className="text-xl font-bold">{book.title}</h3>
    <p>Author: {book.author}</p>
    <p>Genre: {book.genre} | Year: {book.year}</p>
    <p>Average Rating: {book.averageRating?.toFixed(1) || 0}</p>
    <Link to={`/books/${book._id}`} className="text-blue-500">Details</Link>
  </div>
);

export default BookCard;