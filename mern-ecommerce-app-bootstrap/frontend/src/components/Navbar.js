import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between">
      <div className="space-x-4">
        <Link to="/" className="hover:underline">Home</Link>
        {user?.role === 'admin' && <Link to="/admin" className="hover:underline">Admin</Link>}
        <Link to="/cart" className="hover:underline">Cart</Link>
      </div>
      <div>
        {user ? (
          <>
            <span className="mr-4">{user.username}</span>
            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="mr-4 hover:underline">Login</Link>
            <Link to="/register" className="hover:underline">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
