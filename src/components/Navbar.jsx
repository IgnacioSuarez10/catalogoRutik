import React from 'react';
import './Navbar.css';

// Import hero images for primary categories
import carteraHero from '../assets/products/carteras/cartera_hero.png';
import bag3 from '../assets/products/general/bag_3.png';
import accPrincipal from '../assets/products/accesorios/acc_principal.jpg';

const Navbar = ({ onCategoryClick, onScrollToCustom }) => {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <div className="logo">
          <button onClick={() => onCategoryClick(null)} style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', font: 'inherit', cursor: 'pointer' }}>
            RUTIK
          </button>
        </div>
        <ul className="nav-links">
          <li>
            <button className="nav-btn" onClick={() => onCategoryClick('CARTERAS/MINIBAGS', carteraHero)}>
              Carteras/Minibags
            </button>
          </li>
          <li>
            <button className="nav-btn" onClick={() => onCategoryClick('MORRALES/NECESER', bag3)}>
              Morrales/Neceser
            </button>
          </li>
          <li>
            <button className="nav-btn" onClick={() => onCategoryClick('ACCESORIOS', accPrincipal)}>
              Accesorios
            </button>
          </li>
          <li>
            <button className="nav-btn accent-link" onClick={onScrollToCustom}>
              POR PEDIDO
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
