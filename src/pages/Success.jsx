import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="success">
      <h1>🎉 Merci pour votre commande</h1>
      <p>Votre paiement a été effectué avec succès.</p>

      <Link to="/shop">Retour à la boutique</Link>
    </div>
  );
}

export default Success;
