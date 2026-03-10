import React, { useEffect, useRef } from 'react';
import './Hero.css';
import heroImage from '../assets/products/general/hero_bag.png';

const Hero = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.1 }
    );

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero">
      <div className="hero-image-wrapper">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="hero-video"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
          <img src={heroImage} alt="Rutik Background fallback" className="hero-image" />
        </video>
      </div>
      <div className="container hero-content-container">
        <div className="hero-content fade-in" ref={contentRef}>
          <span className="hero-subtitle">COLECCIÓN 2026</span>
          <h1 className="hero-title">
            Tu estilo, <br />
            Tu esencia, <br />
            <span>tu Rutik.</span>
          </h1>
          <p className="hero-description">
            Una selección exclusiva de accesorios diseñados para acompañar tu día a día con elegancia y distinción.
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => document.getElementById('collections').scrollIntoView({ behavior: 'smooth' })}>Explorar Colección</button>
            <button className="btn btn-outline" onClick={() => document.getElementById('custom-products').scrollIntoView({ behavior: 'smooth' })}>Ver Pedidos</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
