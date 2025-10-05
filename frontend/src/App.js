import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SignupPage from "./pages/Signup";
import LoginPage from "./pages/Login";
import BookListPage from "./pages/BookList";
import BookDetailsPage from "./pages/BookDetails";
import AddEditBookPage from "./pages/AddEditBook";
import ProfilePage from "./pages/Profile";
import { useContext } from "react";
import AuthContext from "./contexts/AuthContext";

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Router>
      <nav className="p-4 bg-gray-800 text-white flex justify-between">
        <Link to="/">Home</Link>
        <div className="space-x-4">
          {user ? (
            <>
              <Link to="/profile">Profile</Link>
              <Link to="/add-book">Add Book</Link>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/signup">Signup</Link>
              <Link to="/login">Login</Link>
            </>
          )}
        </div>
      </nav>

      <div className="p-4">
        <Routes>
          <Route path="/" element={<BookListPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/books/:id" element={<BookDetailsPage />} />
          <Route path="/add-book" element={<AddEditBookPage />} />
          <Route path="/edit-book/:id" element={<AddEditBookPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
