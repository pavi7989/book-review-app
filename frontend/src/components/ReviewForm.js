import { useState } from "react";
import axios from "../axios";

const ReviewForm = ({ bookId, onSubmit }) => {
  const [rating, setRating] = useState(1);
  const [reviewText, setReviewText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!reviewText.trim()) {
      alert("Please enter a review before submitting!");
      return;
    }

    setLoading(true);
    try {
      // ✅ Send review to backend with Authorization header automatically (via axios interceptor)
      const res = await axios.post(`/reviews/${bookId}`, { rating, reviewText });

      if (res.status === 201 || res.status === 200) {
        alert("Review added successfully!");
        setReviewText("");
        setRating(1);
        if (onSubmit) onSubmit();
      } else {
        alert("Failed to add review. Please try again.");
      }
    } catch (err) {
      console.error("Error adding review:", err);
      alert(err.response?.data?.msg || "Error submitting review. Check login or server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      <div>
        <label className="block font-semibold mb-1">Rating:</label>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="border p-2 rounded"
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-semibold mb-1">Review:</label>
        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="Write your review..."
          className="border p-2 w-full rounded"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
};

export default ReviewForm;
