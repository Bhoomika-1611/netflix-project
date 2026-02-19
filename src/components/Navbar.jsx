import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-text">NETFLIX</span>
      </Link>
      {user && (
        <div className="navbar-actions">
          <span className="navbar-user">{user.name || user.email}</span>
          <button className="btn-logout" onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
