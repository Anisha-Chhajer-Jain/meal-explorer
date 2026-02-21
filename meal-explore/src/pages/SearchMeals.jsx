import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import Error from '../components/Error';

const SearchMeals = () => {
  const [meals, setMeals] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likedMeals, setLikedMeals] = useState([]);

  useEffect(() => {
    // Load liked meals from localStorage
    const savedLiked = JSON.parse(localStorage.getItem('likedMeals')) || [];
    setLikedMeals(savedLiked);
  }, []);

  useEffect(() => {
    fetchMeals('a');
  }, []);

  const fetchMeals = async (query) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?${query.length === 1 ? 'f' : 's'}=${query}`
      );
      const data = await response.json();
      
      if (data.meals) {
        setMeals(data.meals);
      } else {
        setMeals([]);
      }
    } catch (err) {
      setError('Failed to fetch meals. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (searchTerm.trim()) {
      fetchMeals(searchTerm);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const toggleLike = (mealId) => {
    let updatedLiked;
    if (likedMeals.includes(mealId)) {
      updatedLiked = likedMeals.filter(id => id !== mealId);
    } else {
      updatedLiked = [...likedMeals, mealId];
    }
    
    setLikedMeals(updatedLiked);
    localStorage.setItem('likedMeals', JSON.stringify(updatedLiked));
    
    // Dispatch custom event for navbar update
    window.dispatchEvent(new Event('likedUpdated'));
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <div className="container">
      <div className="search-section">
        <input
          type="text"
          className="search-input"
          placeholder="Search meals..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="search-button" onClick={handleSearch}>
          Search
        </button>
      </div>

      {meals.length === 0 ? (
        <div className="error">No meals found. Try a different search term.</div>
      ) : (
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
                  className={`btn btn-like ${likedMeals.includes(meal.idMeal) ? 'liked' : ''}`}
                  onClick={() => toggleLike(meal.idMeal)}
                >
                  {likedMeals.includes(meal.idMeal) ? 'Liked' : 'Like'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchMeals;