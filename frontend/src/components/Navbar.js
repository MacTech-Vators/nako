import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="navbar bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          🚐 Nako Shuttle
        </Link>

        <div className="nav-links flex gap-4 items-center">
          {!token ? (
            <>
              <Link to="/login" className="hover:bg-blue-700 p-2 rounded">
                Login
              </Link>
              <Link to="/register" className="hover:bg-blue-700 p-2 rounded">
                Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/schedule-ride" className="hover:bg-blue-700 p-2 rounded">
                Book Ride
              </Link>
              <Link to="/driver-dashboard" className="hover:bg-blue-700 p-2 rounded">
                Driver Dashboard
              </Link>
              <Link to="/vehicle-mileage" className="hover:bg-blue-700 p-2 rounded">
                Vehicle Tracking
              </Link>
              <span className="text-sm">Welcome, {user?.firstName}</span>
              <button
                onClick={handleLogout}
                className="hover:bg-red-700 p-2 rounded"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
