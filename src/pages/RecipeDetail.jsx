// pages/RecipeDetail.jsx
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useRecipes } from '../hooks/useRecipes';
import { useFavorites } from '../contexts/FavoritesContext.jsx';

function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getRecipeById, loading } = useRecipes();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  
  const recipe = getRecipeById(id);

  const handleFavoriteClick = () => {
    if (recipe) {
      if (isFavorite(recipe.id)) {
        removeFromFavorites(recipe.id);
      } else {
        addToFavorites(recipe);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-96 flex flex-col items-center justify-center">
        <div className="text-4xl mb-4 animate-spin">🍽️</div>
        <p className="text-lg text-gray-600">Loading recipe details...</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-96 flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold text-primary-700 mb-4">Recipe Not Found</h2>
        <p className="text-gray-600 mb-6">The recipe you're looking for doesn't exist.</p>
        <Link to="/" className="btn-secondary">Back to Recipes</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <button 
          onClick={() => navigate(-1)} 
          className="btn-secondary text-sm"
        >
          ← Back
        </button>
        <button 
          onClick={handleFavoriteClick}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
            isFavorite(recipe.id) 
              ? 'bg-red-500 text-white hover:bg-red-600' 
              : 'bg-primary-600 text-white hover:bg-primary-700'
          }`}
        >
          {isFavorite(recipe.id) ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>
      </div>

      {/* Recipe Card */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Recipe Image */}
        <div className="h-64 bg-gray-200">
          <img 
            src={recipe.image} 
            alt={recipe.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/800x256/22c55e/ffffff?text=Filipino+Dish';
            }}
          />
        </div>

        <div className="p-6">
          {/* Recipe Title and Description */}
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            {recipe.name}
          </h1>
          <p className="text-gray-600 mb-6 leading-relaxed">
            {recipe.description}
          </p>

          {/* Recipe Details Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Ingredients Section */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h2 className="text-xl font-semibold text-primary-700 mb-3">Ingredients:</h2>
              <ul className="space-y-2">
                {recipe.ingredients.map((ingredient, index) => (
                  <li 
                    key={index} 
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <span className="text-primary-600 font-bold mt-1">•</span>
                    <span>{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructions Section */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h2 className="text-xl font-semibold text-primary-700 mb-3">Instructions:</h2>
              <ol className="space-y-3">
                {recipe.instructions.map((instruction, index) => (
                  <li 
                    key={index} 
                    className="flex gap-3 text-sm text-gray-700"
                  >
                    <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-semibold">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{instruction}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Recipe Meta Info */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <span>⏱️</span>
                <span>Prep: 30 mins</span>
              </div>
              <div className="flex items-center gap-1">
                <span>👥</span>
                <span>Serves: 4-6 people</span>
              </div>
              <div className="flex items-center gap-1">
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-gray-200">
            <button 
              onClick={handleFavoriteClick}
              className={`flex-1 py-3 px-4 text-sm font-medium rounded-lg transition-all duration-300 ${
                isFavorite(recipe.id) 
                  ? 'bg-red-500 text-white hover:bg-red-600' 
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              }`}
            >
              {isFavorite(recipe.id) ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
            <Link 
              to="/" 
              className="flex-1 py-3 px-4 text-center text-sm font-medium bg-gray-100 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-200 transition-all duration-300"
            >
              Browse More Recipes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;