// pages/Homepage.jsx
import React, { useState } from 'react';
import { useRecipes } from '../hooks/useRecipes';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';

function Homepage() {
  const { recipes, loading, error, searchRecipes } = useRecipes();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState([]);

  // Handle search functionality
  const handleSearch = (term) => {
    setSearchTerm(term);
    const results = searchRecipes(term);
    setFilteredRecipes(results);
  };

  // Use filtered recipes if there's a search term, otherwise show all recipes
  const displayedRecipes = searchTerm ? filteredRecipes : recipes;

  if (loading) {
    return (
      <div className="min-h-96 flex flex-col items-center justify-center">
        <div className="text-4xl mb-4 animate-spin">🍽️</div>
        <p className="text-lg text-gray-600">Loading delicious Filipino recipes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-96 flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold text-primary-700 mb-4">Oops! Something went wrong</h2>
        <p className="text-gray-600 mb-6">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Search Section */}
      <div className="text-center mb-8">
        <SearchBar 
          onSearch={handleSearch} 
          placeholder="Search for your favorite Filipino dish..."
        />
      </div>

      {/* Search Results Info */}
      {searchTerm && (
        <div className="text-center py-3 px-4 mb-6 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700 font-medium">
            {displayedRecipes.length === 0 
              ? `No recipes found for "${searchTerm}"` 
              : `Found ${displayedRecipes.length} recipe${displayedRecipes.length === 1 ? '' : 's'} for "${searchTerm}"`
            }
          </p>
        </div>
      )}

      {/* No Results Message */}
      {displayedRecipes.length === 0 && searchTerm ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm border">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No recipes found</h3>
          <p className="text-gray-500">Try searching for something else like "adobo", "sinigang", or "sisig"</p>
        </div>
      ) : (
        // Recipe Grid - More compact like GeeksforGeeks
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {displayedRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}

      {/* Footer Info */}
      {!searchTerm && recipes.length > 0 && (
        <div className="text-center py-6 mt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">Showing all {recipes.length} authentic Filipino recipes</p>
        </div>
      )}
    </div>
  );
}

export default Homepage;
