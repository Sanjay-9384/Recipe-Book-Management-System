import React from 'react';
import { ChefHat } from 'lucide-react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ message = 'Simmering ingredients...' }) => {
  return (
    <div className="spinner-wrapper">
      <div className="spinner-inner">
        <div className="spinner-ring" />
        <ChefHat className="spinner-icon" size={28} />
      </div>
      <p className="spinner-text">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
