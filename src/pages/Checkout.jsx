import { useState } from "react";
import Breadcrumbs from "../components/Breadcrumbs";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";


function Checkout() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        payment: "card",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Commande envoyée", form);
        navigate("/success");
    };

    return (
        <div className="checkout container">
            <header>
                <Navbar />
            </header>
            <Breadcrumbs />
            <h1>Paiement</h1>
            <form onSubmit={handleSubmit} className="checkout-form">
                <input
                    type="text"
                    name="name"
                    placeholder="Nom complet"
                    required
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="address"
                    placeholder="Adresse de livraison"
                    required
                    onChange={handleChange}
                />

                <select name="payment" onChange={handleChange}>
                    <option value="card">Carte bancaire</option>
                    <option value="mobile">Mobile Money</option>
                    <option value="cash">Paiement à la livraison</option>
                </select>

                <button type="submit">Payer</button>
            </form>
            <Footer />
        </div>
    );
}

export default Checkout;
