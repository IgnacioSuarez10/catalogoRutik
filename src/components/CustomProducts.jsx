import React from 'react';
import './CustomProducts.css';
import mochilaPrincipal from '../assets/products/mochilas/mochila_principal.webp';
import bolsoPrincipal from '../assets/products/bolsos/bolso_principal.jpg';
import cartuPrincipal from '../assets/products/cartucheras/cartuchera_principal.jpg';
import infantilPrincipal from '../assets/products/infantil/infantil_principal.webp';

const services = [
  { image: mochilaPrincipal, title: 'Mochilas' },
  { image: bolsoPrincipal, title: 'Bolsos' },
  { image: cartuPrincipal, title: 'Cartucheras' },
  { image: infantilPrincipal, title: 'Infantil' },
];

import { useScrollAnim } from '../hooks/useScrollAnim';

const CustomProducts = ({ onCategoryClick }) => {
  const [ref, isVisible] = useScrollAnim({ threshold: 0.1 });

  return (
    <section id="custom-products" className="custom-products section-padding">
      <div className={`container text-center fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
        <h2 className="section-title">Productos <span>a Pedido</span></h2>

        <div className="custom-services-grid">
          {services.map((service, index) => (
            <div
              key={index}
              className="custom-service-card"
              onClick={() => onCategoryClick(service.title, service.image)}
              style={{ cursor: 'pointer' }}
            >
              <div className="custom-service-image-wrapper">
                <img src={service.image} alt={service.title} className="custom-service-image" />
              </div>
              <span className="custom-service-name">{service.title}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CustomProducts;
