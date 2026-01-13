import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { Trash2 } from 'lucide-react';
import Breadcrumbs from "../components/Breadcrumbs";
import { useNavigate } from "react-router-dom";
import Checkout from "./checkout";


function Cart() {
    
const navigate = useNavigate();

    const { cartItems,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart } = useCart();

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    return (
        <div className="container">
            <header>
                <Navbar />
            </header>
            <Breadcrumbs />
            <div className="main-content cart">
                <h1>Votre panier</h1>
                {cartItems.length === 0 ? (
                    <p>Panier vide</p>
                ) : (
                    cartItems.map(item => (
                        <div className="cartItem" key={item.id}>
                            <div className="productImage">
                                <img src={item.image} alt="productImage" />
                            </div>
                            <div className="cart-product-detail">
                                <h4>{item.title}</h4>
                                <p>categorie:{item.category} </p>
                                <div className="quantity-controls">
                                    <button onClick={() => decreaseQuantity(item.id)}>−</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                                </div>
                            </div>
                            <div className="product-info">
                                <button className="deletBtn" onClick={() => removeFromCart(item.id)}>
                                    <Trash2 />
                                </button>
                                <p>{item.price} €</p>
                            </div>
                        </div>
                    ))
                )}
                <h3>Total : {totalPrice.toFixed(2)} €</h3>
                <button
                    className="checkout-btn"
                    onClick={() => navigate("/checkout")}
                >
                    Commander
                </button>
            </div>
            <footer>
                <Footer />
            </footer>
        </div>
    );
}

export default Cart;
