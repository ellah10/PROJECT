import { useParams } from "react-router-dom";
import PRODUCTS from "../data/products";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Breadcrumbs from "./Breadcrumbs";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = PRODUCTS.find(
    (p) => p.id === parseInt(id)
  );
  if (!product) {
    return <h2>Produit introuvable</h2>;
  }
  return (
    <div className="container">
      <header>
      <Navbar />
      </header>
      <Breadcrumbs productTitle={product.title} />
      <div className="product-detail main-content">
        <div className="product-detail-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="product-detail-info">
          <h1>{product.title}</h1>
          <p className="category">{product.category}</p>
          <span className="price">{product.price} €</span>
          <p className="description">{product.description}</p>
          <Link to="/cart" onClick={() => addToCart(product)} className="add">
            Ajouter au panier
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default ProductDetail;
