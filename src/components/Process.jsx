import React from 'react';
import './Process.css';
import processImg from '../assets/lifestyle/process.png';

const Process = () => {
  return (
    <section className="process section-padding">
      <div className="container process-grid">
        <div className="process-info">
          <span className="process-subtitle">THE PROCESS</span>
          <h2 className="process-title">Meticulously Crafted <br /> Sustainable Luxury</h2>
          <p className="process-text">
            Our artisans spend over 40 hours on every single piece, ensuring that every stitch and seam meets the highest standard of durability and aesthetics. We source only Gold-rated LWG leather.
          </p>
          <div className="process-features">
            <div className="feature">
              <span className="feature-icon">🍃</span>
              <div className="feature-content">
                <h4>Eco-Tanned Leather</h4>
                <p>Vegetable tanned processes reduce chemical waste by 90%.</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">🪡</span>
              <div className="feature-content">
                <h4>Artisanal Stitching</h4>
                <p>Hand-finished details that define our signature aesthetic.</p>
              </div>
            </div>
          </div>
          <button className="btn btn-outline dark">Our Craftsmanship Story</button>
        </div>
        <div className="process-image-container">
          <img src={processImg} alt="Artisan hands working with leather" className="process-image" />
        </div>
      </div>
    </section>
  );
};

export default Process;
