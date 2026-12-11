import React, { useEffect } from 'react';
import { Heart, Compass } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import './Favorites.css';

const Favorites = () => {
  const { favoriteRecipes, loading, refreshFavorites } = useFavorites();

  useEffect(() => {
    refreshFavorites();
  }, [refreshFavorites]);

  return (
    <div className="favorites-page">
      <div className="favorites-hero">
        <div className="container">
          <div className="favorites-hero-content">
            <div className="favorites-badge">
              <Heart size={16} className="heart-icon-filled" />
              <span>Personal Cookbook</span>
            </div>
            <h1 className="favorites-title">My Favorite Recipes</h1>
            <p className="favorites-subtitle">
              Quick access to your curated collection of mouth-watering dishes and culinary inspirations.
            </p>
          </div>
        </div>
      </div>

      <div className="container favorites-grid-container">
        {loading ? (
          <LoadingSpinner message="Fetching your favorite recipes..." />
        ) : favoriteRecipes.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="No Favorite Recipes Yet"
            description="You haven't saved any recipes to your favorites. Explore our delicious collection and click the heart icon to save dishes here!"
            actionText="Explore Recipes"
            actionLink="/explore"
          />
        ) : (
          <>
            <div className="favorites-meta-bar">
              <span className="favorites-count-tag">
                <strong>{favoriteRecipes.length}</strong> {favoriteRecipes.length === 1 ? 'saved recipe' : 'saved recipes'}
              </span>
            </div>
            <div className="recipe-grid">
              {favoriteRecipes.map((recipe) => (
                <RecipeCard key={recipe._id} recipe={recipe} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Favorites;
