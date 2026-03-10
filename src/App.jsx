import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Gallery from './components/Gallery';
import Heritage from './components/Heritage';
import CustomProducts from './components/CustomProducts';
import Footer from './components/Footer';
import CategoryDetail from './components/CategoryDetail';
import './App.css';

// Default hero image
import defaultHero from './assets/products/general/hero_bag.png';

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryImage, setCategoryImage] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const handleCategoryClick = (category, image) => {
    setSelectedCategory(category);
    setCategoryImage(image);
    window.scrollTo(0, 0);
  };

  const toggleFavorite = (productName) => {
    setFavorites((prev) =>
      prev.includes(productName)
        ? prev.filter((name) => name !== productName)
        : [...prev, productName]
    );
  };

  const handleScrollToCustom = () => {
    if (selectedCategory) {
      setSelectedCategory(null);
      // Wait for re-render before scrolling
      setTimeout(() => {
        const element = document.getElementById('custom-products');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById('custom-products');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="app">
      <Navbar onCategoryClick={handleCategoryClick} onScrollToCustom={handleScrollToCustom} />

      {!selectedCategory ? (
        <main>
          <Hero />
          <Collections onCategoryClick={handleCategoryClick} />
          <Gallery />
          <CustomProducts onCategoryClick={handleCategoryClick} />
          <Heritage />
        </main>
      ) : (
        <CategoryDetail
          category={selectedCategory}
          heroImage={categoryImage || defaultHero}
          onBack={() => setSelectedCategory(null)}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      )}

      <Footer favorites={favorites} />
    </div>
  );
}

export default App;
