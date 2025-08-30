import React, { useState } from 'react';

function SearchBar({ onSearch, placeholder = "Search recipes..." }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    // Real-time search - call onSearch as user types
    onSearch(value);
  };

  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <input
            type="text"
            value={searchTerm}
            onChange={handleChange}
            placeholder={placeholder}
            className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none transition-all duration-300"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-primary-600 text-xl transition-colors duration-300"
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
        <button 
          type="submit" 
          className="bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg whitespace-nowrap px-8 py-3 text-lg transition-colors duration-300"
    >
        🔍 Search
      </button>
      </form>
    </div>
  );
}

export default SearchBar;