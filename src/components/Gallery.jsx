import React from 'react';
import './Gallery.css';
import gallery1 from '../assets/lifestyle/gallery_1.png';
import gallery2 from '../assets/lifestyle/gallery_2.png';
import jack from '../assets/lifestyle/jack.jpg';

import { useScrollAnim } from '../hooks/useScrollAnim';

const Gallery = () => {
  const [ref, isVisible] = useScrollAnim({ threshold: 0.1 });

  return (
    <section className="gallery section-padding">
      <div className={`container fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
        <div className="section-header text-center">
          <h2 className="section-title">Esencia Rutik</h2>
          <p className="section-subtitle">Un espacio donde el diseño, el arte y el modelaje se unen para reflejar nuestra auténtica manera de ser.</p>
        </div>

        <div className="gallery-layout">
          <div className="gallery-main">
            <img src={gallery1} alt="Lifestyle model (new)" className="gallery-img" />
          </div>
          <div className="gallery-side-top">
            <img src={gallery2} alt="Rutik Brand Presentation" className="gallery-img" />
          </div>
          <div className="gallery-side-bottom">
            <div className="gallery-item-bag">
              <img src={jack} alt="Product detail" className="gallery-img" />
            </div>
            <div className="gallery-info-box">
              <h3>Moda con Identidad,<br />Actitud Genuina.</h3>
              <p>Diseños con identidad propia que acompañan y potencian tu estilo todos los días.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
