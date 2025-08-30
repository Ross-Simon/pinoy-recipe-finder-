import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useFavorites } from '../contexts/FavoritesContext.jsx';

function Header() {
  const { favoritesCount } = useFavorites();
  const location = useLocation();

  return (
    <header className="bg-gradient-to-r from-green-700 via-green-600 to-green-500 text-green-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-center items-center">
          <Link to="/" className="hover:text-green-200 transition-colors duration-300">
            <h1 className="text-2xl lg:text-3xl font-bold text-center drop-shadow">
              Filipino Recipe Finder
            </h1>
          </Link>
        </div>
        <div className="flex justify-center mt-2">
          <nav className="flex space-x-6 text-sm">
            <Link
              to="/"
              className={`font-medium px-2 py-1 rounded transition-colors duration-300 ${
                location.pathname === '/' 
                  ? 'bg-green-900 text-green-100' 
                  : 'hover:bg-green-800 hover:text-green-200'
              }`}
            >
              Home
            </Link>
            <Link
              to="/favorites"
              className={`font-medium px-2 py-1 rounded transition-colors duration-300 ${
                location.pathname === '/favorites' 
                  ? 'bg-green-900 text-green-100' 
                  : 'hover:bg-green-800 hover:text-green-200'
              }`}
            >
              Favorites ({favoritesCount})
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;