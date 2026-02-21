import React, { useState, useEffect } from 'react';
import Loading from '../components/Loading';
import Error from '../components/Error';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        'https://www.themealdb.com/api/json/v1/1/categories.php'
      );
      const data = await response.json();
      
      if (data.categories) {
        setCategories(data.categories);
      }
    } catch (err) {
      setError('Failed to fetch categories. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const truncateDescription = (description) => {
    if (description.length > 100) {
      return description.substring(0, 100) + '...';
    }
    return description;
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem', color: '#2c3e50' }}>Meal Categories</h1>
      <div className="categories-grid">
        {categories.map(category => (
          <div key={category.idCategory} className="category-card">
            <img
              src={category.strCategoryThumb}
              alt={category.strCategory}
              className="category-image"
            />
            <div className="category-info">
              <h3 className="category-name">{category.strCategory}</h3>
              <p className="category-description">
                {truncateDescription(category.strCategoryDescription)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;