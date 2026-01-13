import React from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Navbar from '../components/Navbar'
import HommeCat from '../assets/catHomme.jpg'
import femmeCat from '../assets/catFemme.jpg'
import accesoires from '../assets/watch.jpg'
import interiorDesign from '../assets/deco.jpg'
import { ArrowRight } from 'lucide-react';
import Footer from '../components/Footer'
import PRODUCTS from "../data/products";


function Home() {

  return (
    <div className='container'>
      <header>
        <Navbar />
        <div className="hero-banner">
          <div className="banner-overlay"></div>
          <div className="hero-banner-text">
            <h1>redefinissez votre style</h1>
            <p>une selection exclusive de produits modernes et epurés pour un quotidien inspirant.</p>
            <Link to="/shop" className="hero-btn">
              Découvrez la collection
            </Link>
          </div>
        </div>
      </header>
      <div className="category main-content">
        <h3>categories populaires</h3>
        <div className="categories-items">
          <div className="categorie-item">
            <img src={femmeCat} alt="femme" />
            <div className="categorie-content">
              <h4>pour elle</h4>
              <Link>
                Explorer
                <ArrowRight className='arrowIcon' />
              </Link>
            </div>
          </div>
          <div className="categorie-item">
            <img src={HommeCat} alt="homme" />
            <div className="categorie-content">
              <h4>pour lui</h4>
              <Link>
                Explorer
                <ArrowRight className='arrowIcon' />
              </Link>
            </div>
          </div>
          <div className="categorie-item">
            <img src={accesoires} alt="accesoires" />
            <div className="categorie-content">
              <h4>accesoires</h4>
              <Link>
                Explorer
                <ArrowRight className='arrowIcon' />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="limited-edition main-content">
        <div className="limited-edition-inner">
          <div className="limited-edition-text">
            <span>édition limitée</span>
            <h3>l'elegance du minimalisme</h3>
            <p>decouvrez notre nouvelle gamme de decoration intérieure. des lignes pures.des matériaux durables et une estetiques intemporelle pour transformer votre espace</p>
            <Link>
              voir le lookbook
            </Link>
          </div>
          <div className="limited-edition-image">
            <img src={interiorDesign} alt="interiorDesign" />
          </div>
        </div>
      </div>
      <div className="news">
        <div className="news-inner">
          <div className="news-head">
            <h4>nouveautés</h4>
            <Link to="/shop" >
              voir tout
              <ArrowRight className='arrow' />
            </Link>
          </div>
          <div className="news-items">
            {PRODUCTS.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                image={product.image}
                title={product.title}
                category={product.category}
                price={product.price}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="newsletter">
        <h3>Restez informé</h3>
        <p>inscrivez vous a notre newsletter pour recevoir les dernières tendances et offres exclusives</p>
        <div className="form-group">
          <input type="text" placeholder='votre adresse email' />
          <Link>S'inscrire</Link>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Home