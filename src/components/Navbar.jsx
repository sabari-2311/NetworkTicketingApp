import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ user, setUser }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear();
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-gray-900 to-indigo-900 text-white shadow-lg">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link 
          className="text-xl font-bold tracking-wider hover:text-indigo-400 transition-colors duration-200" 
          to="/"
        >
          <span className="text-indigo-400">Network</span>Ticketing
        </Link>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button 
            className="text-white p-2 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200" 
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop & Mobile menu */}
        <div className={`${isOpen ? 'block' : 'hidden'} md:flex absolute md:relative top-16 md:top-0 left-0 right-0 md:space-x-6 items-center bg-gray-900 md:bg-transparent p-4 md:p-0 shadow-lg md:shadow-none transition-all duration-200`}>
          {!user && (
            <>
              <Link 
                className="block md:inline-block py-2 px-4 rounded-lg hover:bg-indigo-600 transition-colors duration-200" 
                to="/"
              >
                Home
              </Link>
              <Link 
                className="block md:inline-block py-2 px-4 rounded-lg hover:bg-indigo-600 transition-colors duration-200" 
                to="/login"
              >
                Login
              </Link>
              <Link 
                className="block md:inline-block py-2 px-4 rounded-lg hover:bg-indigo-600 transition-colors duration-200" 
                to="/register"
              >
                Register
              </Link>
            </>
          )}
          {user && (
            <>
              <span className="block md:inline-block py-2 px-4 text-indigo-300">
                Welcome, {user.role}
              </span>
              <button
                className="w-full md:w-auto px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
