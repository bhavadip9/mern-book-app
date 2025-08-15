import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gray-800 text-white px-4 sm:px-6 lg:px-8 py-4 shadow-md">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div 
          className="text-xl font-bold cursor-pointer hover:text-blue-300 transition-colors duration-200"
          onClick={() => navigate('/dashboard')}
        >
          📚 Book Manager
        </div>
        
        <div className="flex items-center space-x-4">
          <span className="text-sm sm:text-base">
            Welcome, <span className="font-medium">{user?.name}!</span>
          </span>
          <button 
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-800"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
