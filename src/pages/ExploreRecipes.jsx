import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, RotateCcw, Search, Sparkles } from 'lucide-react';
import api from '../services/api';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import './ExploreRecipes.css';

const categoriesList = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Desserts', 'Drinks', 'Other'];
const difficultiesList = ['All', 'Easy', 'Medium', 'Hard'];

const ExploreRecipes = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecipes, setTotalRecipes] = useState(0);

  // Filters state initialized from URL search params
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [difficulty, setDifficulty] = useState(searchParams.get('difficulty') || 'All');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');

  // Debounce search input
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');

  // Keep search params in sync
  const updateUrlParams = useCallback((newParams) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, value]) => {
      if (!value || value === 'All') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    setSearchParams(params);
  }, [searchParams, setSearchParams]);

  const fetchRecipes = useCallback(async (isLoadMore = false, targetPage = 1) => {
    try {
      if (!isLoadMore) setLoading(true);

      const params = {
        page: targetPage,
        limit: 9,
        sort,
      };

      if (search.trim()) params.search = search.trim();
      if (category !== 'All') params.category = category;
      if (difficulty !== 'All') params.difficulty = difficulty;

      const res = await api.get('/recipes', { params });
      if (res.data.success) {
        if (isLoadMore) {
          setRecipes((prev) => [...prev, ...res.data.recipes]);
        } else {
          setRecipes(res.data.recipes);
        }
        setTotalPages(res.data.totalPages);
        setTotalRecipes(res.data.total);
        setPage(targetPage);
      }
    } catch (error) {
      console.error('Failed to fetch recipes:', error);
    } finally {
      setLoading(false);
    }
  }, [search, category, difficulty, sort]);

  useEffect(() => {
    // When filters change, reset to page 1
    fetchRecipes(false, 1);
  }, [fetchRecipes]);

  // Sync category or search from URL if changed externally
  useEffect(() => {
    const urlCat = searchParams.get('category') || 'All';
    const urlSearch = searchParams.get('search') || '';
    const urlSort = searchParams.get('sort') || 'newest';

    setCategory(urlCat);
    setSearch(urlSearch);
    setSearchInput(urlSearch);
    setSort(urlSort);
  }, [searchParams]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    updateUrlParams({ search: searchInput, category, difficulty, sort });
  };

  const handleCategorySelect = (cat) => {
    setCategory(cat);
    updateUrlParams({ search, category: cat, difficulty, sort });
  };

  const handleDifficultySelect = (e) => {
    const diff = e.target.value;
    setDifficulty(diff);
    updateUrlParams({ search, category, difficulty: diff, sort });
  };

  const handleSortChange = (e) => {
    const newSort = e.target.value;
    setSort(newSort);
    updateUrlParams({ search, category, difficulty, sort: newSort });
  };

  const handleResetFilters = () => {
    setSearch('');
    setSearchInput('');
    setCategory('All');
    setDifficulty('All');
    setSort('newest');
    setSearchParams({});
  };

  const handleLoadMore = () => {
    if (page < totalPages) {
      fetchRecipes(true, page + 1);
    }
  };

  return (
    <div className="explore-page">
      <div className="explore-hero-banner">
        <div className="container">
          <div className="explore-hero-content">
            <span className="badge badge-accent">Curated Collection</span>
            <h1 className="explore-title">Explore Delicious Recipes</h1>
            <p className="explore-subtitle">
              Browse through authentic dishes, filter by ingredient or course, and discover what's for dinner tonight.
            </p>

            {/* In-page search bar */}
            <form className="explore-search-form" onSubmit={handleSearchSubmit}>
              <Search className="explore-search-icon" size={20} />
              <input
                type="text"
                placeholder="Search recipe title, cuisine, or ingredients (e.g. potato, biryani, chocolate)..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="explore-search-input"
              />
              <button type="submit" className="btn btn-primary explore-search-btn">
                Search
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="container explore-main-container">
        {/* Category Pills Bar */}
        <div className="category-pills-wrap">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`cat-pill-btn ${category === cat ? 'active' : ''}`}
              onClick={() => handleCategorySelect(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filter & Sort Bar */}
        <div className="explore-filter-bar">
          <div className="filter-left-stats">
            <span className="results-count-text">
              Showing <strong>{recipes.length}</strong> of <strong>{totalRecipes}</strong> recipes
            </span>
            {(search || category !== 'All' || difficulty !== 'All' || sort !== 'newest') && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="reset-filters-btn"
                title="Reset all active filters"
              >
                <RotateCcw size={14} />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          <div className="filter-right-controls">
            {/* Difficulty select */}
            <div className="filter-control-item">
              <label htmlFor="difficulty-select" className="filter-label">Difficulty:</label>
              <select
                id="difficulty-select"
                value={difficulty}
                onChange={handleDifficultySelect}
                className="form-select filter-select"
              >
                {difficultiesList.map((d) => (
                  <option key={d} value={d}>{d === 'All' ? 'All Difficulties' : d}</option>
                ))}
              </select>
            </div>

            {/* Sort select */}
            <div className="filter-control-item">
              <label htmlFor="sort-select" className="filter-label">Sort by:</label>
              <select
                id="sort-select"
                value={sort}
                onChange={handleSortChange}
                className="form-select filter-select"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="cookTime_asc">Cooking Time: Low to High</option>
                <option value="cookTime_desc">Cooking Time: High to Low</option>
                <option value="title_asc">Name: A to Z</option>
                <option value="title_desc">Name: Z to A</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <LoadingSpinner message="Searching through recipe collection..." />
        ) : recipes.length === 0 ? (
          <EmptyState
            title="No Recipes Found"
            description={
              search
                ? `No recipes matched your search for "${search}". Try different keywords or reset your filters.`
                : 'No recipes found matching the selected category and difficulty criteria.'
            }
            actionText="Clear All Filters"
            onAction={handleResetFilters}
          />
        ) : (
          <>
            <div className="recipe-grid">
              {recipes.map((recipe) => (
                <RecipeCard key={recipe._id} recipe={recipe} />
              ))}
            </div>

            {/* Pagination / Load More Button */}
            {page < totalPages && (
              <div className="load-more-wrap">
                <button
                  type="button"
                  className="btn btn-outline btn-lg load-more-btn"
                  onClick={handleLoadMore}
                >
                  <Sparkles size={18} />
                  <span>Load More Delicious Recipes</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ExploreRecipes;
