import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, Heart, ChefHat } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { handleImageError } from '../utils/imageFallback';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(recipe._id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(recipe);
  };

  const difficultyClass = `badge-${recipe.difficulty?.toLowerCase() || 'easy'}`;

  return (
    <article className="recipe-card">
      <Link to={`/recipes/${recipe._id}`} className="recipe-card-link">
        {/* Card Image Banner */}
        <div className="card-image-wrap">
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            className="recipe-card-img"
            loading="lazy"
            onError={handleImageError}
          />
          <button
            type="button"
            className={`card-fav-btn ${favorited ? 'active' : ''}`}
            onClick={handleFavoriteClick}
            aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
            title={favorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              size={18}
              className={favorited ? 'heart-icon-filled' : 'heart-icon-outline'}
            />
          </button>
          <div className="card-category-tag">
            <span>{recipe.category}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="card-body">
          <div className="card-meta-top">
            <span className="card-cuisine">{recipe.cuisine}</span>
            <span className={`badge ${difficultyClass}`}>{recipe.difficulty}</span>
          </div>

          <h3 className="card-title" title={recipe.title}>
            {recipe.title}
          </h3>

          <p className="card-description">
            {recipe.description}
          </p>

          {/* Card Footer Details */}
          <div className="card-footer-info">
            <div className="info-item">
              <Clock size={15} />
              <span>{recipe.cookingTime} mins</span>
            </div>
            <div className="info-item">
              <Users size={15} />
              <span>{recipe.servings} {recipe.servings === 1 ? 'serving' : 'servings'}</span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default RecipeCard;
