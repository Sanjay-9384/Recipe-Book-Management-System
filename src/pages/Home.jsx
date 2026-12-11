import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  PlusCircle,
  Sparkles,
  Flame,
  Clock,
  ArrowRight,
  Coffee,
  Utensils,
  Moon,
  Cookie,
  Cake,
  GlassWater,
} from 'lucide-react';
import api from '../services/api';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { handleImageError } from '../utils/imageFallback';
import './Home.css';

const categories = [
  { name: 'Breakfast', icon: Coffee, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80', count: 'Morning Treats' },
  { name: 'Lunch', icon: Utensils, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80', count: 'Hearty Meals' },
  { name: 'Dinner', icon: Moon, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80', count: 'Evening Feasts' },
  { name: 'Snacks', icon: Cookie, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80', count: 'Quick Bites' },
  { name: 'Desserts', icon: Cake, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80', count: 'Sweet Indulgence' },
  { name: 'Drinks', icon: GlassWater, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80', count: 'Cool Sips' },
  { name: 'Other', icon: Sparkles, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80', count: 'Salads & Wraps' },
];

const Home = () => {
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [recentRecipes, setRecentRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        // Fetch recipes with pagination to get featured and recent
        const [featuredRes, recentRes] = await Promise.all([
          api.get('/recipes?sort=cookTime_asc&limit=4'),
          api.get('/recipes?sort=newest&limit=6'),
        ]);

        if (featuredRes.data.success) {
          setFeaturedRecipes(featuredRes.data.recipes);
        }
        if (recentRes.data.success) {
          setRecentRecipes(recentRes.data.recipes);
        }
      } catch (error) {
        console.error('Failed to load home page recipes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Over 1,000+ Curated Home Recipes</span>
          </div>

          <h1 className="hero-title">
            Discover, Cook & Share <br />
            <span className="hero-highlight">Your Favorite Recipes</span>
          </h1>

          <p className="hero-subtitle">
            Unleash your inner chef with easy-to-follow, chef-tested recipes from across the globe. Save favorites, cook step-by-step, and publish your own masterpieces.
          </p>

          {/* Prominent Search Bar */}
          <div className="hero-search-wrapper">
            <SearchBar placeholder="Search recipes (e.g. Biryani, Pasta, Chocolate Cake)..." />
          </div>

          {/* Quick Stats Chips */}
          <div className="hero-stats">
            <div className="stat-pill">
              <span className="stat-num">100%</span>
              <span className="stat-label">Tested Recipes</span>
            </div>
            <div className="stat-pill">
              <span className="stat-num">Easy</span>
              <span className="stat-label">Step-by-Step Guides</span>
            </div>
            <div className="stat-pill">
              <span className="stat-num">Print</span>
              <span className="stat-label">Kitchen Friendly</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Popular Categories */}
      <section className="section categories-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Explore by Mood</span>
              <h2 className="section-title">Popular Categories</h2>
            </div>
            <Link to="/explore" className="section-link">
              <span>View All</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="categories-grid">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.name}
                  to={`/explore?category=${cat.name}`}
                  className="category-card"
                >
                  <div className="category-bg-image">
                    <img src={cat.image} alt={cat.name} loading="lazy" onError={handleImageError} />
                    <div className="category-overlay" />
                  </div>
                  <div className="category-details">
                    <div className="cat-icon-wrap">
                      <Icon size={20} />
                    </div>
                    <h3 className="cat-name">{cat.name}</h3>
                    <span className="cat-tagline">{cat.count}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Recipes */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Chef Recommendations</span>
              <h2 className="section-title">Featured Highlights</h2>
            </div>
            <Link to="/explore" className="section-link">
              <span>Explore More</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner message="Selecting chef favorites..." />
          ) : (
            <div className="recipe-grid">
              {featuredRecipes.map((recipe) => (
                <RecipeCard key={recipe._id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Call-to-Action (CTA) Banner */}
      <section className="container cta-section-wrap">
        <div className="cta-banner">
          <div className="cta-content">
            <span className="cta-badge">Join Our Food Community</span>
            <h2 className="cta-title">Got a Family Secret Recipe? Share It With the World!</h2>
            <p className="cta-desc">
              Publish your signature dishes, customize ingredients and instructions, and build your digital culinary portfolio today.
            </p>
            <div className="cta-actions">
              <Link to="/add-recipe" className="btn btn-accent btn-lg">
                <PlusCircle size={20} />
                <span>Create a Recipe</span>
              </Link>
              <Link to="/explore" className="btn btn-outline btn-lg cta-explore-btn">
                <Compass size={20} />
                <span>Discover Recipes</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Recently Added Recipes */}
      <section className="section recent-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Fresh Out of the Kitchen</span>
              <h2 className="section-title">Recently Added Recipes</h2>
            </div>
            <Link to="/explore?sort=newest" className="section-link">
              <span>See All New</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner message="Baking recent recipes..." />
          ) : (
            <div className="recipe-grid">
              {recentRecipes.map((recipe) => (
                <RecipeCard key={recipe._id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
