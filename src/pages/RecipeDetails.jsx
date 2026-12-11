import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Clock,
  Users,
  ChefHat,
  Calendar,
  Heart,
  Printer,
  Edit,
  Trash2,
  ArrowLeft,
  Flame,
  CheckCircle2,
  Circle,
  Share2,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { handleImageError } from '../utils/imageFallback';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import './RecipeDetails.css';

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/recipes/${id}`);
        if (res.data.success) {
          setRecipe(res.data.recipe);
        }
      } catch (error) {
        console.error('Failed to fetch recipe:', error);
        toast.error('Recipe not found or failed to load.');
        navigate('/explore');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <LoadingSpinner message="Gathering fresh ingredients and instructions..." />
      </div>
    );
  }

  if (!recipe) return null;

  // Check if current user is owner
  const isOwner =
    isAuthenticated &&
    user &&
    recipe.author &&
    (user._id === (recipe.author._id || recipe.author));

  const favorited = isFavorite(recipe._id);

  const toggleIngredientCheck = (index) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: recipe.title,
        text: recipe.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Recipe link copied to clipboard! 📋');
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      const res = await api.delete(`/recipes/${recipe._id}`);
      if (res.data.success) {
        toast.success('Recipe successfully deleted.');
        navigate('/explore');
      }
    } catch (error) {
      console.error('Failed to delete recipe:', error);
      toast.error(error.response?.data?.message || 'Could not delete recipe.');
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const formattedDate = new Date(recipe.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const totalTime = (recipe.preparationTime || 0) + (recipe.cookingTime || 0);

  return (
    <div className="recipe-details-page">
      <div className="container recipe-details-container">
        {/* Navigation Breadcrumb & Back button (hidden on print) */}
        <div className="recipe-nav-header no-print">
          <button onClick={() => navigate(-1)} className="back-btn">
            <ArrowLeft size={18} />
            <span>Back</span>
          </button>
          <div className="action-button-group">
            <button onClick={handleShare} className="icon-action-btn" title="Share Recipe">
              <Share2 size={18} />
            </button>
            <button onClick={handlePrint} className="icon-action-btn" title="Print Recipe">
              <Printer size={18} />
              <span className="btn-label-desktop">Print</span>
            </button>
            <button
              onClick={() => toggleFavorite(recipe)}
              className={`icon-action-btn ${favorited ? 'active-fav' : ''}`}
              title={favorited ? 'Saved in favorites' : 'Save to favorites'}
            >
              <Heart size={18} className={favorited ? 'heart-filled' : ''} />
              <span className="btn-label-desktop">{favorited ? 'Saved' : 'Favorite'}</span>
            </button>
            {isOwner && (
              <>
                <Link to={`/edit-recipe/${recipe._id}`} className="icon-action-btn edit-btn" title="Edit Recipe">
                  <Edit size={18} />
                  <span className="btn-label-desktop">Edit</span>
                </Link>
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="icon-action-btn delete-btn"
                  title="Delete Recipe"
                >
                  <Trash2 size={18} />
                  <span className="btn-label-desktop">Delete</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Recipe Title & Meta Header */}
        <header className="recipe-header">
          <div className="recipe-badge-row">
            <span className="badge badge-primary">{recipe.category}</span>
            <span className="badge badge-accent">{recipe.cuisine}</span>
            <span className={`badge badge-${recipe.difficulty?.toLowerCase()}`}>
              {recipe.difficulty}
            </span>
          </div>

          <h1 className="recipe-title">{recipe.title}</h1>
          <p className="recipe-description">{recipe.description}</p>

          <div className="recipe-author-bar">
            <div className="author-info">
              <div className="author-avatar">
                {recipe.author?.name ? recipe.author.name.charAt(0).toUpperCase() : 'C'}
              </div>
              <div className="author-text">
                <span className="author-name">{recipe.author?.name || 'Chef Contributor'}</span>
                <span className="recipe-date">
                  <Calendar size={13} /> {formattedDate}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Image */}
        <div className="recipe-hero-image-wrap">
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            className="recipe-hero-image"
            onError={handleImageError}
          />
        </div>

        {/* Quick Stats Grid */}
        <div className="recipe-stats-grid">
          <div className="stat-card">
            <Clock size={20} className="stat-icon" />
            <div className="stat-meta">
              <span className="stat-title">Prep Time</span>
              <span className="stat-value">{recipe.preparationTime} mins</span>
            </div>
          </div>

          <div className="stat-card">
            <Flame size={20} className="stat-icon" />
            <div className="stat-meta">
              <span className="stat-title">Cook Time</span>
              <span className="stat-value">{recipe.cookingTime} mins</span>
            </div>
          </div>

          <div className="stat-card">
            <Clock size={20} className="stat-icon" />
            <div className="stat-meta">
              <span className="stat-title">Total Time</span>
              <span className="stat-value">{totalTime} mins</span>
            </div>
          </div>

          <div className="stat-card">
            <Users size={20} className="stat-icon" />
            <div className="stat-meta">
              <span className="stat-title">Servings</span>
              <span className="stat-value">{recipe.servings} people</span>
            </div>
          </div>
        </div>

        {/* Main 2-column layout: Ingredients & Instructions */}
        <div className="recipe-main-body">
          {/* Left Column: Ingredients & Nutrition */}
          <aside className="recipe-sidebar">
            {/* Ingredients Card */}
            <div className="recipe-section-card ingredients-card">
              <div className="card-heading-wrap">
                <ChefHat className="heading-icon" size={22} />
                <h2 className="card-section-title">Ingredients</h2>
              </div>
              <p className="checklist-subtext no-print">Click items to cross off as you prep:</p>
              <ul className="ingredients-checklist">
                {recipe.ingredients.map((ing, idx) => {
                  const isChecked = !!checkedIngredients[idx];
                  return (
                    <li
                      key={idx}
                      className={`ingredient-item ${isChecked ? 'checked' : ''}`}
                      onClick={() => toggleIngredientCheck(idx)}
                    >
                      <button type="button" className="checkbox-btn" aria-label="Toggle ingredient check">
                        {isChecked ? (
                          <CheckCircle2 size={18} className="checkbox-icon checked" />
                        ) : (
                          <Circle size={18} className="checkbox-icon" />
                        )}
                      </button>
                      <div className="ingredient-label">
                        <span className="ingredient-qty">
                          {ing.quantity} {ing.unit}
                        </span>
                        <span className="ingredient-name">{ing.name}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Nutrition Information */}
            {recipe.nutrition && (recipe.nutrition.calories > 0 || recipe.nutrition.protein || recipe.nutrition.carbs || recipe.nutrition.fat) && (
              <div className="recipe-section-card nutrition-card">
                <h3 className="nutrition-heading">Nutrition Facts (Per Serving)</h3>
                <div className="nutrition-grid">
                  {recipe.nutrition.calories > 0 && (
                    <div className="nutri-item">
                      <span className="nutri-val">{recipe.nutrition.calories}</span>
                      <span className="nutri-label">Calories</span>
                    </div>
                  )}
                  {recipe.nutrition.protein && (
                    <div className="nutri-item">
                      <span className="nutri-val">{recipe.nutrition.protein}</span>
                      <span className="nutri-label">Protein</span>
                    </div>
                  )}
                  {recipe.nutrition.carbs && (
                    <div className="nutri-item">
                      <span className="nutri-val">{recipe.nutrition.carbs}</span>
                      <span className="nutri-label">Carbs</span>
                    </div>
                  )}
                  {recipe.nutrition.fat && (
                    <div className="nutri-item">
                      <span className="nutri-val">{recipe.nutrition.fat}</span>
                      <span className="nutri-label">Fat</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </aside>

          {/* Right Column: Step-by-Step Cooking Instructions */}
          <main className="recipe-instructions-content">
            <div className="recipe-section-card instructions-card">
              <div className="card-heading-wrap">
                <Flame className="heading-icon" size={22} />
                <h2 className="card-section-title">Cooking Instructions</h2>
              </div>
              <ol className="instructions-list">
                {recipe.instructions.map((step, idx) => (
                  <li key={idx} className="instruction-step">
                    <div className="step-number-bubble">{idx + 1}</div>
                    <div className="step-text-wrap">
                      <h4 className="step-title">Step {idx + 1}</h4>
                      <p className="step-desc">{step}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </main>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-backdrop" onClick={() => setShowDeleteModal(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Delete Recipe</h3>
            <p className="modal-message">
              Are you sure you want to delete <strong>"{recipe.title}"</strong>? This action is permanent and cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Yes, Delete Recipe'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeDetails;
