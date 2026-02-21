import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Loading from '../components/Loading';
import Error from '../components/Error';

const MealDetails = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    fetchMealDetails();
    checkIfLiked();
  }, [id]);

  const fetchMealDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      const data = await response.json();
      
      if (data.meals && data.meals[0]) {
        setMeal(data.meals[0]);
      } else {
        setError('Meal not found');
      }
    } catch (err) {
      setError('Failed to fetch meal details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const checkIfLiked = () => {
    const liked = JSON.parse(localStorage.getItem('likedMeals')) || [];
    setIsLiked(liked.includes(id));
  };

  const toggleLike = () => {
    const liked = JSON.parse(localStorage.getItem('likedMeals')) || [];
    let updatedLiked;
    
    if (isLiked) {
      updatedLiked = liked.filter(mealId => mealId !== id);
    } else {
      updatedLiked = [...liked, id];
    }
    
    localStorage.setItem('likedMeals', JSON.stringify(updatedLiked));
    setIsLiked(!isLiked);
    
    // Dispatch custom event for navbar update
    window.dispatchEvent(new Event('likedUpdated'));
  };

  const getIngredients = () => {
    if (!meal) return [];
    
    const ingredients = [];
    for (let i = 1; i <= 5; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure} ${ingredient}`.trim());
      }
    }
    return ingredients;
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;
  if (!meal) return null;

  const ingredients = getIngredients();

  return (
    <div className="container">
      <div className="meal-details">
        <div className="meal-details-header">
          <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-details-image" />
          <div className="meal-details-info">
            <h1 className="meal-details-name">{meal.strMeal}</h1>
            <div className="meal-details-meta">
              <div className="meta-item">
                <span className="meta-label">Category: </span>
                {meal.strCategory}
              </div>
              <div className="meta-item">
                <span className="meta-label">Area: </span>
                {meal.strArea}
              </div>
            </div>
            <button
              className={`btn btn-like ${isLiked ? 'liked' : ''}`}
              onClick={toggleLike}
              style={{ width: '200px', marginTop: '1rem' }}
            >
              {isLiked ? '❤️ Liked' : '🤍 Like'}
            </button>
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h3>Ingredients</h3>
          <ul className="ingredients-list">
            {ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h3>Instructions</h3>
          <p className="instructions">
            {meal.strInstructions.length > 500
              ? `${meal.strInstructions.substring(0, 500)}...`
              : meal.strInstructions}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MealDetails;