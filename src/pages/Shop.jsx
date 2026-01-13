import React, { useState } from "react";
import Navbar from '../components/Navbar'
import PRODUCTS from "../data/products";
import ProductCard from '../components/ProductCard';
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";



function shop() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const categories = ["Tous", "Chaussures", "Accessoires", "Tech", "Décoration"];
  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts =
    selectedCategories.length === 0
      ? PRODUCTS
      : PRODUCTS.filter((product) =>
        selectedCategories.includes(product.category)
      );

  const handleCheckboxChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const categoryCount = PRODUCTS.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {});
  return (
    <div className='container'>
      <header>
        <Navbar />
      </header>
      <Breadcrumbs />
      <h1 className="shopTitle">Catalogue</h1>
      <div className="main-content shop">
        <div className="filters">
          <div className="filters-head">
            <h4>categories</h4>
            <button
              className="reset-btn"
              onClick={() => setSelectedCategories([])}
              disabled={selectedCategories.length === 0}
            >
              Réinitialiser
            </button>
          </div>
          {categories.map((cat) => (
            <label key={cat} className="filter-item">
              <input
                type="checkbox"
                value={cat}
                checked={selectedCategories.includes(cat)}
                onChange={() => handleCheckboxChange(cat)}
              />
              {cat} ({categoryCount[cat] || 0})
            </label>
          ))}
        </div>
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
      <Footer />
    </div>

  );
}

export default shop