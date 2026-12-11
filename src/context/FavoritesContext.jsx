import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFavorites = useCallback(async () => {
    if (!isAuthenticated) {
      setFavoriteIds(new Set());
      setFavoriteRecipes([]);
      return;
    }

    try {
      setLoading(true);
      const res = await api.get('/favorites');
      if (res.data.success) {
        const recipes = res.data.favorites || [];
        setFavoriteRecipes(recipes);
        const ids = new Set(recipes.map((r) => (typeof r === 'string' ? r : r._id)));
        setFavoriteIds(ids);
      }
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  const isFavorite = useCallback(
    (recipeId) => {
      if (!recipeId) return false;
      return favoriteIds.has(recipeId.toString());
    },
    [favoriteIds]
  );

  const toggleFavorite = async (recipe) => {
    if (!isAuthenticated) {
      toast.error('Please log in to save recipes to your favorites!');
      return false;
    }

    const recipeId = typeof recipe === 'object' ? recipe._id : recipe;
    const currentlyFav = isFavorite(recipeId);

    // Optimistic UI update
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (currentlyFav) {
        next.delete(recipeId);
      } else {
        next.add(recipeId);
      }
      return next;
    });

    if (currentlyFav) {
      setFavoriteRecipes((prev) => prev.filter((r) => (r._id || r) !== recipeId));
    } else if (typeof recipe === 'object') {
      setFavoriteRecipes((prev) => [recipe, ...prev]);
    }

    try {
      if (currentlyFav) {
        await api.delete(`/favorites/${recipeId}`);
        toast.success('Removed from favorites');
      } else {
        await api.post(`/favorites/${recipeId}`);
        toast.success('Saved to favorites! ❤️');
      }
      return true;
    } catch (error) {
      // Revert optimistic update on failure
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        if (currentlyFav) {
          next.add(recipeId);
        } else {
          next.delete(recipeId);
        }
        return next;
      });
      fetchFavorites();
      toast.error('Could not update favorites. Please try again.');
      return false;
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        favoriteRecipes,
        loading,
        isFavorite,
        toggleFavorite,
        refreshFavorites: fetchFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
