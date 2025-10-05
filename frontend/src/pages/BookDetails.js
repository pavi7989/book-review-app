import { useEffect, useState, useContext, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "../axios";
import AuthContext from "../contexts/AuthContext";
import ReviewForm from "../components/ReviewForm";
import RatingChart from "../components/RatingChart";

const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch book data
  const fetchBook = useCallback(async () => {
    try {
      const res = await axios.get(`/books/${id}`);
      const fetchedBook = res.data;

      // Ensure addedBy is always an object
      if (fetchedBook.addedBy && typeof fetchedBook.addedBy === "string") {
        fetchedBook.addedBy = { _id: fetchedBook.addedBy };
      }

      setBook(fetchedBook);
    } catch (err) {
      console.error("Error fetching book:", err);
      setBook(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchBook();
  }, [fetchBook]);

  if (loading) return <p>Loading...</p>;
  if (!book) return <p>Book not found.</p>;

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await axios.delete(`/books/${id}`);
        alert("Book deleted successfully!");
        navigate("/");
      } catch (err) {
        console.error("Error deleting book:", err);
        alert("Failed to delete book");
      }
    }
  };

  // Safely check if current user is the owner
  const isOwner =
    user &&
    book.addedBy &&
    user._id &&
    ((book.addedBy._id && book.addedBy._id.toString() === user._id.toString()) ||
      book.addedBy.toString() === user._id.toString());

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
      <p className="text-gray-700">
        {book.author} | {book.genre} | {book.year}
      </p>
      <p className="mt-2">{book.description}</p>
      <p className="mt-2 font-semibold">
        Average Rating: {book.averageRating?.toFixed(1) || 0}
      </p>

      {/* Review Form */}
      {user && <ReviewForm bookId={id} onSubmit={fetchBook} />}

      <h2 className="text-xl mt-6 font-bold">Reviews</h2>
      {book.reviews && book.reviews.length > 0 ? (
        book.reviews.map((r) => (
          <div key={r._id} className="border p-2 mb-2 rounded">
            <p>
              <strong>{r.userId?.name || "Anonymous"}:</strong> {r.reviewText}
            </p>
            <p>Rating: {r.rating}</p>
          </div>
        ))
      ) : (
        <p className="text-gray-500 mt-2">No reviews yet.</p>
      )}

      <RatingChart reviews={book.reviews || []} />

      {/* Edit/Delete buttons only for owner */}
      {isOwner && (
        <div className="mt-4">
          <Link
            to={`/edit-book/${id}`}
            className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default BookDetailsPage;
