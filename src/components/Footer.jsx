import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className='footer'>
        <div className="footer-inner">
            <div className="footer-item ">
                <h4>Topluxe store</h4>
                <p>la destination pour un style de vie moderne et minimilaiste. qualité premium,design intemporel</p>
            </div>
            <div className="footer-item store">
                <h4>boutique</h4>
                <ul>
                    <li>
                        <Link>nouveautés</Link>
                        <Link>homme</Link>
                        <Link>femme</Link>
                        <Link>accessoires</Link>
                    </li>
                </ul>
            </div>
            <div className="footer-item help">
                <h4>aide</h4>
                <ul>
                    <li>
                        <Link>FAQ</Link>
                        <Link>Livraison</Link>
                        <Link>retours</Link>
                        <Link>Contact</Link>
                    </li>
                </ul>
            </div>
            <div className="footer-item store">
                <h4>légal</h4>
                <ul>
                    <li>
                        <Link>confidentialités</Link>
                        <Link>CGV</Link>
                        <Link>mentions legales</Link>
                    </li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Footer