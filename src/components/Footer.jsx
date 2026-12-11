import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Heart, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-wrap">
      <div className="container footer-content">
        {/* Brand & Bio */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-brand">
            <div className="footer-logo-icon">
              <UtensilsCrossed size={20} />
            </div>
            <span className="footer-brand-title">
              Recipe<span className="accent-span">Book</span>
            </span>
          </Link>
          <p className="footer-desc">
            Your daily culinary inspiration hub. Discover authentic recipes, cook delicious meals, and share your personal secret dishes with food lovers worldwide.
          </p>
          <div className="footer-badge">
            <span className="badge badge-primary">Summer Internship Project</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/explore">Explore All Recipes</Link></li>
            <li><Link to="/favorites">Saved Favorites</Link></li>
            <li><Link to="/add-recipe">Submit a Recipe</Link></li>
            <li><Link to="/profile">My Chef Profile</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-col">
          <h4 className="footer-heading">Popular Categories</h4>
          <ul className="footer-links">
            <li><Link to="/explore?category=Breakfast">Breakfast Specialties</Link></li>
            <li><Link to="/explore?category=Lunch">Wholesome Lunch</Link></li>
            <li><Link to="/explore?category=Dinner">Dinner Delicacies</Link></li>
            <li><Link to="/explore?category=Snacks">Quick Appetizers & Snacks</Link></li>
            <li><Link to="/explore?category=Desserts">Decadent Desserts</Link></li>
            <li><Link to="/explore?category=Drinks">Chilled Drinks & Beverages</Link></li>
            <li><Link to="/explore?category=Other">Bowls, Wraps & Salads</Link></li>
          </ul>
        </div>

        {/* Project & Tech Stack */}
        <div className="footer-col">
          <h4 className="footer-heading">Tech Stack</h4>
          <ul className="tech-stack-list">
            <li>React.js (Vite) & CSS3</li>
            <li>Node.js & Express REST API</li>
            <li>MongoDB & Mongoose</li>
            <li>JWT & Bcrypt Security</li>
            <li>Lucide Icons & React Hot Toast</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="copy-text">
            © {new Date().getFullYear()} Recipe Book Management System. Crafted with passion for culinary excellence.
          </p>
          <p className="dev-credit">
            Developed with <Heart size={14} className="heart-inline" /> for Summer Internship 2026
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
