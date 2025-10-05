import { useContext, useEffect, useState } from "react";
import AuthContext from "../contexts/AuthContext";
import axios from "../axios";
import { Link } from "react-router-dom";

const ProfilePage = () => {
  const { user } = useContext(AuthContext);
  const [myBooks, setMyBooks] = useState([]);

  useEffect(() => {
    const fetchMyBooks = async () => {
      try {
        // ✅ remove extra /api
        const res = await axios.get("/users/me");
        setMyBooks(res.data.books || []);
      } catch (err) {
        console.error("Failed to load books:", err);
      }
    };

    if (user) fetchMyBooks();
  }, [user]);

  if (!user) return <p>Please login to see your profile</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold">Profile</h2>
      <p>Name: {user.name}</p>

      <h3 className="mt-4 font-bold">My Books</h3>
      {myBooks.length === 0 ? (
        <p>No books added yet.</p>
      ) : (
        myBooks.map((book) => (
          <div key={book._id} className="border p-2 mb-2">
            <p>{book.title}</p>
            <Link to={`/books/${book._id}`} className="text-blue-500">
              View
            </Link>
          </div>
        ))
      )}
    </div>
  );
};

export default ProfilePage;
