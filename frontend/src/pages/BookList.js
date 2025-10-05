import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../axios";

const BookListPage = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        // ✅ Corrected: No extra /api
        const res = await axios.get("/books");
        setBooks(res.data.books || res.data);
      } catch (err) {
        console.error("Error fetching books:", err);
      }
    };
    fetchBooks();
  }, []);

  if (!books.length) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Books</h2>
        <p>No books available yet. Try adding one!</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Books</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {books.map((book) => (
          <div key={book._id} className="border rounded-lg p-4 shadow-sm">
            <h3 className="font-bold text-lg">{book.title}</h3>
            <p className="text-gray-700">by {book.author}</p>
            <p className="text-sm text-gray-500">
              Genre: {book.genre} | Year: {book.year}
            </p>
            <Link
              to={`/books/${book._id}`}
              className="text-blue-500 hover:underline mt-2 block"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookListPage;
