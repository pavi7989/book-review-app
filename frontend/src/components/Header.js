import { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../contexts/AuthContext';
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid';

const Header = ({ darkMode, setDarkMode }) => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">Book Review Platform</Link>
      <nav className="flex items-center space-x-4">
        {user ? (
          <>
            <Link to="/add-book">Add Book</Link>
            <Link to="/profile">Profile</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/signup">Signup</Link>
            <Link to="/login">Login</Link>
          </>
        )}
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <SunIcon className="h-6 w-6" /> : <MoonIcon className="h-6 w-6" />}
        </button>
      </nav>
    </header>
  );
};

export default Header;