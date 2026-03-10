import React, { useState } from 'react';
import './Footer.css';
import { useScrollAnim } from '../hooks/useScrollAnim';

const Footer = ({ favorites = [] }) => {
  const [ref, isVisible] = useScrollAnim({ threshold: 0.1 });
  const [formData, setFormData] = useState({
    nombre: '',
    localidad: '',
    mensaje: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const phoneNumber = "5491169213248";
    
    let text = `Hola Rutik!\n\nMi nombre es: ${formData.nombre}\nLocalidad: ${formData.localidad}\n\nTe contacto por: ${formData.mensaje}`;
    
    if (favorites.length > 0) {
      text += `\n\nMis productos favoritos seleccionados son:\n- ${favorites.join('\n- ')}`;
    }
    
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
  };

  return (
    <footer className="footer">
      <div className={`container fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="logo">RUTIK</h2>
            <p className="footer-about">
              Tu esencia, tu estilo, tu Rutik. Descubrí el arte de llevar lo que te identifica.
            </p>
            <div className="social-links">
              <a href="https://www.instagram.com/rutik.moda" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://www.tiktok.com/@rutik.moda" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
              </a>
            </div>
          </div>

          <div className="footer-contact">
            <h3>Contacto</h3>
            <form className="contact-form" onSubmit={handleWhatsApp}>
              <input
                type="text"
                name="nombre"
                placeholder="Nombre y Apellido"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="localidad"
                placeholder="Localidad"
                value={formData.localidad}
                onChange={handleChange}
                required
              />
              <textarea
                name="mensaje"
                placeholder="¿En qué podemos ayudarte?"
                rows="3"
                value={formData.mensaje}
                onChange={handleChange}
                required
              ></textarea>
              {favorites.length > 0 && (
                <p className="favorites-note">
                  Se incluirán tus {favorites.length} producto(s) favorito(s) en el mensaje.
                </p>
              )}
              <button type="submit" className="btn-contact">Contactarme</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Rutik Accessories. Todos los derechos reservados.</p>
          <div className="footer-legal">
            <a href="#">Política de Privacidad</a>
            <a href="#">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
