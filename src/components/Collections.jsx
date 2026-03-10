import React from 'react';
import './Collections.css';
import bag3 from '../assets/products/general/bag_3.png';
import accPrincipal from '../assets/products/accesorios/acc_principal.jpg';
import carteraPrincipal from '../assets/products/carteras/cartera_tirsa.jpeg';
import morralPrincipal from '../assets/products/morrales/morral_principal.jpg';

import { useScrollAnim } from '../hooks/useScrollAnim';

const collections = [
  { id: 1, title: 'CARTERAS/MINIBAGS', description: 'Diseños exclusivos para el día a día y eventos especiales.', image: carteraPrincipal },
  { id: 2, title: 'MORRALES/NECESER', description: 'Funcionalidad y elegancia para tus viajes y rutina.', image: morralPrincipal },
  { id: 3, title: 'ACCESORIOS', description: 'Calidad artesanal para complementar tu look con distinción.', image: accPrincipal },
];

const Collections = ({ onCategoryClick }) => {
  const [ref, isVisible] = useScrollAnim();

  return (
    <section id="collections" className="collections section-padding">
      <div className={`container fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
        <div className="collections-grid">
          {collections.map((item) => (
            <div
              key={item.id}
              className="collection-card"
              onClick={() => onCategoryClick(item.title, item.image)}
              style={{ cursor: 'pointer' }}
            >
              <div className="collection-image-wrapper">
                <img src={item.image} alt={item.title} className="collection-image" />
                <div className="collection-overlay">
                  {/* Visual overlay maintained without text as per request to remove "Ver Selección" */}
                </div>
              </div>
              <div className="collection-info">
                <h3 className="collection-name">{item.title}</h3>
                <p className="collection-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
