import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import Error from '../components/Error';

const LikedMeals = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLikedMeals();
  }, []);

  const fetchLikedMeals = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const likedIds = JSON.parse(localStorage.getItem('likedMeals')) || [];
      
      if (likedIds.length === 0) {
        setMeals([]);
        setLoading(false);
        return;
      }

      const mealPromises = likedIds.map(async (id) => {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await response.json();
        return data.meals ? data.meals[0] : null;
      });

      const fetchedMeals = await Promise.all(mealPromises);
      setMeals(fetchedMeals.filter(meal => meal !== null));
    } catch (err) {
      setError('Failed to fetch liked meals. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const removeFromLiked = (mealId) => {
    const liked = JSON.parse(localStorage.getItem('likedMeals')) || [];
    const updatedLiked = liked.filter(id => id !== mealId);
    localStorage.setItem('likedMeals', JSON.stringify(updatedLiked));
    
    // Update UI
    setMeals(meals.filter(meal => meal.idMeal !== mealId));
    
    // Dispatch custom event for navbar update
    window.dispatchEvent(new Event('likedUpdated'));
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  if (meals.length === 0) {
    return (
      <div className="container">
        <div className="no-liked">
          <h2>No liked meals yet</h2>
          <p>Go to the Search page and like some meals!</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Browse Meals
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem', color: '#2c3e50' }}>Your Liked Meals</h1>
      <div className="meals-grid">
        {meals.map(meal => (
          <div key={meal.idMeal} className="meal-card">
            <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-image" />
            <div className="meal-info">
              <h3 className="meal-name">{meal.strMeal}</h3>
              <p className="meal-category">{meal.strCategory}</p>
            </div>
            <div className="meal-actions">
              <Link to={`/meal/${meal.idMeal}`} className="btn btn-primary">
                Details
              </Link>
              <button
                className="btn btn-like"
                onClick={() => removeFromLiked(meal.idMeal)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LikedMeals;