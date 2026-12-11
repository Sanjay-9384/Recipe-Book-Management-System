import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import {
  UtensilsCrossed,
  Heart,
  PlusCircle,
  Compass,
  Home,
  User,
  LogOut,
  Menu,
  X,
  Search,
} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { favoriteIds } = useFavorites();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <div className="logo-icon-wrap">
            <UtensilsCrossed className="logo-icon" size={22} />
          </div>
          <span className="logo-text">
            Recipe<span className="logo-text-accent">Book</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
          >
            <Home size={18} />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/explore"
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
          >
            <Compass size={18} />
            <span>Explore Recipes</span>
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
          >
            <div className="nav-fav-wrap">
              <Heart size={18} />
              {isAuthenticated && favoriteIds.size > 0 && (
                <span className="fav-counter-badge">{favoriteIds.size}</span>
              )}
            </div>
            <span>Favorites</span>
          </NavLink>

          <NavLink
            to="/add-recipe"
            className={({ isActive }) => `nav-link nav-add-btn ${isActive ? 'nav-link-active' : ''}`}
          >
            <PlusCircle size={18} />
            <span>Add Recipe</span>
          </NavLink>
        </nav>

        {/* Right Auth / Profile Controls */}
        <div className="navbar-auth-desktop">
          {isAuthenticated ? (
            <div className="auth-profile-group">
              <Link to="/profile" className="profile-chip" title="View Profile">
                <div className="avatar-circle">
                  {user?.name?.charAt(0).toUpperCase() || <User size={16} />}
                </div>
                <span className="profile-name">{user?.name?.split(' ')[0]}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="btn btn-outline-danger btn-sm logout-btn"
                title="Log Out"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="guest-actions">
              <Link to="/login" className="btn btn-outline btn-sm">
                Log In
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="mobile-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <nav className="mobile-nav-links">
            <NavLink to="/" end onClick={closeMenu} className="mobile-nav-item">
              <Home size={20} />
              <span>Home</span>
            </NavLink>
            <NavLink to="/explore" onClick={closeMenu} className="mobile-nav-item">
              <Compass size={20} />
              <span>Explore Recipes</span>
            </NavLink>
            <NavLink to="/favorites" onClick={closeMenu} className="mobile-nav-item">
              <Heart size={20} />
              <span>Favorites ({favoriteIds.size})</span>
            </NavLink>
            <NavLink to="/add-recipe" onClick={closeMenu} className="mobile-nav-item mobile-highlight">
              <PlusCircle size={20} />
              <span>Add Recipe</span>
            </NavLink>

            <div className="mobile-divider" />

            {isAuthenticated ? (
              <>
                <NavLink to="/profile" onClick={closeMenu} className="mobile-nav-item">
                  <User size={20} />
                  <span>My Profile ({user?.name})</span>
                </NavLink>
                <button onClick={handleLogout} className="mobile-nav-item mobile-logout-btn">
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="mobile-auth-btns">
                <Link to="/login" onClick={closeMenu} className="btn btn-outline" style={{ width: '100%' }}>
                  Log In
                </Link>
                <Link to="/register" onClick={closeMenu} className="btn btn-primary" style={{ width: '100%' }}>
                  Create Account
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
