import React from 'react'
import Logo from '../assets/topluxeLogo.png'
import { Link } from 'react-router-dom'
import { Search, User, ShoppingCart } from 'lucide-react';
import Home from '../pages/Home';
import { useCart } from '../context/CartContext';



function Navbar() {
  const { cartItems } = useCart();

  document.addEventListener('scroll', function () {
    let Header = document.querySelector('.navbar');
    if (window.scrollY > Header.offsetHeight) {
      Header.classList.add('fixed');
    } else {
      Header.classList.remove('fixed');
    }
  });

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className='navbar'>
      <div className="logo">
        <Link>
          <img src={Logo} alt="siteLogo" />
        </Link>
      </div>
      <nav>
        <ul>
          <li>
            <Link to="/" >home</Link>
          </li>
          <li>
            <Link to="/shop">shop</Link>
          </li>
          <li>
            <Link>about</Link>
          </li>
          <li>
            <Link>contact</Link>
          </li>
        </ul>
      </nav>
      <div className="searchBox">
        <input type="search" name="search" id="search" placeholder='rechercher' />
        <Search className='searchIcon' />
      </div>
      <div className="right-side">
        <Link className='user'>
          <User />
        </Link>
        <Link to="/cart" className="cart-count">
          <ShoppingCart />
          {totalItems > 0 && <span>{totalItems}</span>}
        </Link>
      </div>
    </div>
  )
}

export default Navbar