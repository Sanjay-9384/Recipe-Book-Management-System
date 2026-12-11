import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';
import './EmptyState.css';

const EmptyState = ({
  icon: Icon = UtensilsCrossed,
  title = 'No Recipes Found',
  description = 'Try adjusting your search criteria or filters to discover other appetizing dishes.',
  actionText,
  actionLink,
  onAction,
}) => {
  return (
    <div className="empty-state-card">
      <div className="empty-icon-bubble">
        <Icon size={38} />
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-desc">{description}</p>
      {actionText && (
        <div className="empty-state-action">
          {actionLink ? (
            <Link to={actionLink} className="btn btn-primary">
              {actionText}
            </Link>
          ) : (
            <button type="button" onClick={onAction} className="btn btn-primary">
              {actionText}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
