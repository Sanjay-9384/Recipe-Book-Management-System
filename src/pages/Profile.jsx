import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { User, Mail, Calendar, BookOpen, Heart, PlusCircle, Edit, Trash2, ChefHat } from 'lucide-react';
import api from '../services/api';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const { favoriteIds } = useFavorites();

  const [myRecipes, setMyRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyRecipes = async () => {
      if (!user?._id) return;
      try {
        setLoading(true);
        const res = await api.get(`/recipes?author=${user._id}&limit=50`);
        if (res.data.success) {
          setMyRecipes(res.data.recipes);
        }
      } catch (error) {
        console.error('Failed to fetch user recipes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyRecipes();
  }, [user]);

  const handleDeleteRecipe = async (recipeId, recipeTitle) => {
    if (!window.confirm(`Are you sure you want to delete "${recipeTitle}"?`)) {
      return;
    }

    try {
      const res = await api.delete(`/recipes/${recipeId}`);
      if (res.data.success) {
        toast.success('Recipe deleted successfully.');
        setMyRecipes((prev) => prev.filter((r) => r._id !== recipeId));
      }
    } catch (error) {
      toast.error('Failed to delete recipe.');
    }
  };

  const formattedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : 'Member';

  return (
    <div className="profile-page">
      <div className="container profile-container">
        {/* Profile Card Header */}
        <div className="profile-card">
          <div className="profile-card-top">
            <div className="profile-avatar-large">
              {user?.name ? user.name.charAt(0).toUpperCase() : <ChefHat size={36} />}
            </div>
            <div className="profile-identity">
              <span className="profile-role-pill">Verified Home Chef</span>
              <h1 className="profile-name-heading">{user?.name}</h1>
              <div className="profile-contact-row">
                <span className="contact-item">
                  <Mail size={15} />
                  {user?.email}
                </span>
                <span className="contact-item">
                  <Calendar size={15} />
                  Joined {formattedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="profile-stats-bar">
            <div className="profile-stat-box">
              <span className="stat-big-num">{myRecipes.length}</span>
              <span className="stat-sub-label">Recipes Created</span>
            </div>
            <div className="profile-stat-box">
              <span className="stat-big-num">{favoriteIds.size}</span>
              <span className="stat-sub-label">Saved Favorites</span>
            </div>
            <div className="profile-actions-inline">
              <Link to="/add-recipe" className="btn btn-primary">
                <PlusCircle size={18} />
                <span>Create New Recipe</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Authored Recipes Section */}
        <section className="my-recipes-section">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Your Creations</span>
              <h2 className="section-title">My Authored Recipes</h2>
            </div>
            <Link to="/add-recipe" className="btn btn-outline btn-sm">
              <PlusCircle size={16} />
              <span>Add Another</span>
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner message="Loading your delicious creations..." />
          ) : myRecipes.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="You Haven't Created Any Recipes Yet"
              description="Share your culinary talent with fellow home cooks! Publish your first recipe today."
              actionText="Create My First Recipe"
              actionLink="/add-recipe"
            />
          ) : (
            <div className="recipe-grid">
              {myRecipes.map((recipe) => (
                <div key={recipe._id} className="profile-recipe-wrapper">
                  <RecipeCard recipe={recipe} />
                  <div className="card-quick-actions">
                    <Link
                      to={`/edit-recipe/${recipe._id}`}
                      className="btn btn-outline btn-sm"
                      title="Edit this recipe"
                    >
                      <Edit size={14} />
                      <span>Edit</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDeleteRecipe(recipe._id, recipe.title)}
                      className="btn btn-outline-danger btn-sm"
                      title="Delete this recipe"
                    >
                      <Trash2 size={14} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Profile;
