import React from 'react';
import './Heritage.css';

import { useScrollAnim } from '../hooks/useScrollAnim';

const Heritage = () => {
  const [ref, isVisible] = useScrollAnim({ threshold: 0.2 });

  return (
    <section className="heritage section-padding">
      <div className={`container text-center fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
        <span className="heritage-label">NUESTRO COMPROMISO</span>
        <h2 className="heritage-title">Calidad que nos Define,<br />Pasión que nos Mueve.</h2>
        <div className="heritage-divider"></div>
        <p className="heritage-text">
          En RUTIK, cada pieza es el resultado de un compromiso inquebrantable con la excelencia. Nos dedicamos a crear accesorios que no solo complementan tu estilo, sino que cuentan una historia de esfuerzo, diseño y dedicación constante en cada costura.
        </p>

        <div className="heritage-stats">
          <div className="stat">
            <span className="stat-number">+6</span>
            <span className="stat-label">MESES</span>
          </div>
          <div className="stat">
            <span className="stat-number">+60</span>
            <span className="stat-label">VENTAS</span>
          </div>
          <div className="stat">
            <span className="stat-number">100%</span>
            <span className="stat-label">CONFIABILIDAD</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Heritage;
