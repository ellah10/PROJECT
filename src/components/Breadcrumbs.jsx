import { Link, useLocation } from "react-router-dom";

function Breadcrumbs({ productTitle }) {
  const location = useLocation();
  const paths = location.pathname.split("/").filter(Boolean);

  return (
    <nav className="breadcrumbs">
      <Link to="/">Accueil</Link>

      {paths.map((path, index) => {
        if (path === "shop") {
          return (
            <span key={index}>
              {" > "}
              <span className="current">Boutique</span>
            </span>
          );
        }
        if (path === "product") {
          return (
            <span key={index}>
              {" > "}
              <Link to="/shop">Boutique</Link>
            </span>
          );
        }
        if (path === "cart") {
          return (
            <span key={index}>
              {" > "}
              <span className="current">Panier</span>
            </span>
          );
        }
        if (productTitle && index === paths.length - 1) {
          return (
            <span key={index}>
              {" > "}
              <span className="current">{productTitle}</span>
            </span>
          );
        }
        return null;
      })}
    </nav>
  );
}

export default Breadcrumbs;
