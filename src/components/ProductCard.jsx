import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ id, image, title, category, price }) {
  return (
    <div className="product-card">
      <Link to={`/product/${id}`} className="product-image">
        <img src={image} alt={title} />
      </Link>
      <div className="product-info">
        <h4>{title}</h4>
        <p>{category}</p>
        <span>{price.toFixed(2)} €</span>
      </div>
    </div>
  );
}

export default ProductCard;
