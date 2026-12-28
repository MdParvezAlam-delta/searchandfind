import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SearchBar from './SearchBar';
import CategoryMenu from './CategoryMenu';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <header id="top" className="navbar">
      <Link to="/" className="brand">
        Search and Find
      </Link>
      <SearchBar />
      <nav className="nav-links">
        <CategoryMenu />
        <Link to="/">Home</Link>
        {isAuthenticated ? (
          <button type="button" className="btn" onClick={logout}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/signin">Sign in</Link>
            <Link to="/login">Log in</Link>
          </>
        )}
      </nav>
    </header>
  );
}
