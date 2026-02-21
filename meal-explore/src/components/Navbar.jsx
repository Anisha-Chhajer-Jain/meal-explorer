import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [likedCount, setLikedCount] = useState(0);

  useEffect(() => {
    const updateLikedCount = () => {
      const liked = JSON.parse(localStorage.getItem('likedMeals')) || [];
      setLikedCount(liked.length);
    };

    updateLikedCount();

    // Listen for storage changes
    window.addEventListener('storage', updateLikedCount);
    
    // Custom event for same-tab updates
    window.addEventListener('likedUpdated', updateLikedCount);

    return () => {
      window.removeEventListener('storage', updateLikedCount);
      window.removeEventListener('likedUpdated', updateLikedCount);
    };
  }, []);

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        Meal Explorer
      </NavLink>
      <div className="navbar-links">
        <NavLink to="/" className="nav-link" end>
          Search
        </NavLink>
        <NavLink to="/categories" className="nav-link">
          Categories
        </NavLink>
        <NavLink to="/liked" className="nav-link">
          Liked Meals
          {likedCount > 0 && <span className="liked-count">{likedCount}</span>}
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;