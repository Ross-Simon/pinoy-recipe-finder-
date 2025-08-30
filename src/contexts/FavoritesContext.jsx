import React, { createContext, useState, useContext, useEffect } from 'react';

// 1. Create the context
const FavoritesContext = createContext();

// 2. Create the Provider component
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage on component mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('recipeFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Add recipe to favorites
  const addToFavorites = (recipe) => {
    setFavorites(prev => {
      // Check if recipe is already in favorites
      const isAlreadyFavorite = prev.some(fav => fav.id === recipe.id);
      if (isAlreadyFavorite) {
        return prev; // Don't add if already exists
      }
      return [...prev, recipe];
    });
  };

  // Remove recipe from favorites
  const removeFromFavorites = (recipeId) => {
    setFavorites(prev => prev.filter(recipe => recipe.id !== recipeId));
  };

  // Check if recipe is in favorites
  const isFavorite = (recipeId) => {
    return favorites.some(recipe => recipe.id === recipeId);
  };

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    favoritesCount: favorites.length
  };

  return React.createElement(
    FavoritesContext.Provider,
    { value: value },
    children
  );
}

// 3. Create a custom hook for easy consumption
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};