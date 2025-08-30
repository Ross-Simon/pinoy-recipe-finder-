import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../contexts/FavoritesContext.jsx';

function IngredientList({ ingredients }) {
  return (
    <div className="ingredient-compact space-y-0.5">
      {ingredients.slice(0, 4).map((ingredient, idx) => (
        <div key={idx} className="flex items-start">
          <span className="text-primary-600 mr-1">•</span>
          <span className="text-xs">{ingredient}</span>
        </div>
      ))}
      {ingredients.length > 4 && (
        <div className="text-xs text-gray-500 italic">
          +{ingredients.length - 4} more ingredients
        </div>
      )}
    </div>
  );
}

function RecipeCard({ recipe }) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const { id, name, image, ingredients } = recipe;

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    isFavorite(id) ? removeFromFavorites(id) : addToFavorites(recipe);
  };

  return (
    <article className="recipe-card">
      <header className="relative h-40 bg-gray-200">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          onError={e => {
            e.target.src = 'https://via.placeholder.com/300x160/22c55e/ffffff?text=Filipino+Dish';
          }}
        />
        <button
          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-300 ${
            isFavorite(id) ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-600 hover:bg-white'
          }`}
          onClick={handleFavoriteClick}
          title={isFavorite(id) ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite(id) ? '❤️' : '🤍'}
        </button>
      </header>

      <section className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 text-lg leading-tight">{name}</h3>
        <div className="mb-3">
          <h4 className="font-medium text-gray-700 mb-1 text-sm">Ingredients:</h4>
          <IngredientList ingredients={ingredients} />
        </div>
        <div className="flex justify-between items-center">
          <Link to={`/recipe/${id}`}>
            <button className="view-recipe-btn">View Recipe</button>
          </Link>
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <span>⏱️</span>
            <span>30 min</span>
            <span>👥</span>
            <span>4-6</span>
          </div>
        </div>
      </section>
    </article>
  );
}

export default RecipeCard;