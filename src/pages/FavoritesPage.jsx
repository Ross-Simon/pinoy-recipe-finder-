// pages/FavoritesPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../contexts/FavoritesContext.jsx';
import RecipeCard from '../components/RecipeCard';

function FavoritesPage() {
  const { favorites, favoritesCount } = useFavorites();

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* Page Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-primary-700 mb-3">
          My Favorite Recipes
        </h2>
        {favoritesCount > 0 ? (
          <p className="text-gray-600">
            You have {favoritesCount} favorite recipe{favoritesCount === 1 ? '' : 's'}
          </p>
        ) : (
          <p className="text-gray-600">
            No favorites yet. Start exploring and save your favorite Filipino dishes!
          </p>
        )}
      </div>

      {/* Content */}
      {favorites.length === 0 ? (
        // Empty State
        <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
          <div className="text-6xl mb-4">🍽️</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-3">
            Your favorites list is empty
          </h3>
          <p className="text-gray-500 mb-6 leading-relaxed max-w-md mx-auto">
            Discover amazing Filipino recipes and click the heart icon to save them here.
          </p>
          <Link to="/" className="btn-primary">
            Explore Recipes
          </Link>
        </div>
      ) : (
        // Favorites Grid
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
            {favorites.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
          
          {/* Back to Browse Link */}
          <div className="text-center pt-6 border-t border-gray-200">
            <Link 
              to="/" 
              className="text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors duration-300"
            >
              ← Browse all recipes
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default FavoritesPage;