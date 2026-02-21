import React from 'react';

const Loading = ({ message = "Loading delicious meals..." }) => {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p className="loading-message">{message}</p>
      <p className="loading-submessage">Please wait while we prepare your content...</p>
    </div>
  );
};

// Optional: Different loading variants
export const SkeletonLoader = () => {
  return (
    <div className="skeleton-grid">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div key={item} className="skeleton-card">
          <div className="skeleton-image"></div>
          <div className="skeleton-content">
            <div className="skeleton-line"></div>
            <div className="skeleton-line short"></div>
            <div className="skeleton-actions">
              <div className="skeleton-button"></div>
              <div className="skeleton-button"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const MiniLoader = () => {
  return (
    <div className="mini-loader">
      <div className="mini-spinner"></div>
    </div>
  );
};

export default Loading;