import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, onLogout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="container mx-auto flex flex-wrap items-center justify-between px-4 py-4">
        <Link to="/" className="font-semibold text-xl text-slate-900">
          Blog Platform
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-slate-600">
          <Link to="/">Home</Link>
          {user ? (
            <>
              <Link to="/create" className="text-indigo-600">Create Post</Link>
              <Link to="/dashboard">Dashboard</Link>
              <button onClick={handleLogout} className="rounded-md bg-slate-900 px-3 py-2 text-white">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="rounded-md bg-indigo-600 px-3 py-2 text-white">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
