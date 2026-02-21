import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import SearchMeals from './pages/SearchMeals.jsx';
import MealDetails from './pages/MealDetails.jsx';
import LikedMeals from './pages/LikedMeals.jsx';
import Categories from './pages/Categories.jsx';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<SearchMeals />} />
        <Route path="/meal/:id" element={<MealDetails />} />
        <Route path="/liked" element={<LikedMeals />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;