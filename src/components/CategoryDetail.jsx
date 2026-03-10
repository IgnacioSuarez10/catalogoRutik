import React, { useRef, useState, useEffect } from 'react';
import './CategoryDetail.css';

// Import real cartuchera assets
import cartuPrincipal from '../assets/products/cartucheras/cartuchera_principal.jpg';
import cartu1 from '../assets/products/cartucheras/cartuchera_1.jpg';
import cartu2 from '../assets/products/cartucheras/cartuchera_2.jpg';
import cartu3 from '../assets/products/cartucheras/detalle 3.2.webp';
import cartu4 from '../assets/products/cartucheras/cartuchera_4.jpg';
import cartu5 from '../assets/products/cartucheras/detalle 5.2.webp';
import cartu6 from '../assets/products/cartucheras/cartuchera_6.jpg';
import cartu7 from '../assets/products/cartucheras/cartuchera_7.jpg';
import carteraPrincipal from '../assets/products/carteras/cartera_tirsa.jpeg';
import morralPrincipal from '../assets/products/morrales/morral_principal.jpg';
import morralNilo from '../assets/products/morrales/mochila_nilo.jpeg';
import morralFutbol from '../assets/products/morrales/neceser_futbol.jpeg';
import morralAda from '../assets/products/morrales/morral_ada.jpeg';
import neceserDiamante from '../assets/products/morrales/neceser_diamante.jpeg';
import rinoneraSeki from '../assets/products/morrales/rinonera_seki.jpeg';

// New Carteras Imports
import cartPeni from '../assets/products/carteras/cartera_peni.jpeg';
import cartJacquemus from '../assets/products/carteras/cartera_jacquemus.jpeg';
import cartHarmony from '../assets/products/carteras/cartera_harmony.jpeg';
import cartMagda from '../assets/products/carteras/cartera_magda.jpeg';
import cartRoma from '../assets/products/carteras/cartera_roma.jpeg';
import cartVenezia from '../assets/products/carteras/cartera_venezia.jpeg';
import cartCrema from '../assets/products/carteras/cartera_crema.jpeg';
import cartTrinidad from '../assets/products/carteras/cartera_trinidad.jpeg';
import cartEsther from '../assets/products/carteras/cartera_esther.jpeg';
import cartTirsa from '../assets/products/carteras/cartera_tirsa.jpeg';
import cartAdhara from '../assets/products/carteras/cartera_adhara.jpeg';
import cartAngela from '../assets/products/carteras/cartera_angela.jpeg';

// Import real bolso assets
import bolsoPrincipal from '../assets/products/bolsos/bolso_principal.jpg';
import bolso1 from '../assets/products/bolsos/bolso_1.jpg';
import bolso2 from '../assets/products/bolsos/bolso_2.jpg';
import bolso3 from '../assets/products/bolsos/bolso_3.jpg';
import bolso4 from '../assets/products/bolsos/bolso_4.webp';
import bolso5 from '../assets/products/bolsos/bolso_5.webp';
import bolso6 from '../assets/products/bolsos/bolso_6.webp';
import bolso7 from '../assets/products/bolsos/bolso_7.webp';

// Import real mochila assets
import mochilaPrincipal from '../assets/products/mochilas/mochila_principal.webp';
import mochila1 from '../assets/products/mochilas/mochila_1.webp';
import mochila2 from '../assets/products/mochilas/mochila_2.webp';
import mochila3 from '../assets/products/mochilas/mochila_3.webp';
import mochila4 from '../assets/products/mochilas/mochila_4.webp';
import mochila5 from '../assets/products/mochilas/mochila_5.webp';
import mochila6 from '../assets/products/mochilas/mochila_6.webp';
import mochila7 from '../assets/products/mochilas/mochila_7.webp';
import mochila8 from '../assets/products/mochilas/mochila_8.webp';
import mochila9 from '../assets/products/mochilas/mochila_9.webp';

// Import real infantil assets
import infantilPrincipal from '../assets/products/infantil/infantil_principal.webp';
import infantil1 from '../assets/products/infantil/infantil_1.webp';
import infantil2 from '../assets/products/infantil/infantil_2.webp';
import infantil3 from '../assets/products/infantil/infantil_3.webp';
import infantil4 from '../assets/products/infantil/infantil_4.webp';
import infantil5 from '../assets/products/infantil/infantil_5.webp';
import infantil6 from '../assets/products/infantil/infantil_6.webp';
import infantil7 from '../assets/products/infantil/infantil_7.webp';
import infantil8 from '../assets/products/infantil/infantil_8.webp';
import infantil9 from '../assets/products/infantil/infantil_9.webp';
import infantil10 from '../assets/products/infantil/infantil_10.webp';
import infantil11 from '../assets/products/infantil/infantil_11.webp';
import infantil12 from '../assets/products/infantil/infantil_12.webp';
import infantil13 from '../assets/products/infantil/infantil_13.webp';
import infantil14 from '../assets/products/infantil/infantil_14.webp';
import infantil15 from '../assets/products/infantil/infantil_15.webp';
import infantil16 from '../assets/products/infantil/infantil_16.webp';
import infantil17 from '../assets/products/infantil/infantil_17.webp';
import infantil18 from '../assets/products/infantil/infantil_18.webp';
import infantil19 from '../assets/products/infantil/infantil_19.webp';
import infantil20 from '../assets/products/infantil/infantil_20.webp';
import infantil21 from '../assets/products/infantil/infantil_21.webp';
import infantil22 from '../assets/products/infantil/infantil_22.webp';
import infantil23 from '../assets/products/infantil/infantil_23.webp';
import infantil24 from '../assets/products/infantil/infantil_24.webp';
import infantil25 from '../assets/products/infantil/infantil_25.webp';
import infantil26 from '../assets/products/infantil/infantil_26.webp';
import infantil27 from '../assets/products/infantil/infantil_27.webp';
import infantil28 from '../assets/products/infantil/infantil_28.webp';
import infantil29 from '../assets/products/infantil/infantil_29.webp';
import infantil30 from '../assets/products/infantil/infantil_30.webp';
import infantil31 from '../assets/products/infantil/infantil_31.webp';
import infantil32 from '../assets/products/infantil/infantil_32.webp';
import infantil33 from '../assets/products/infantil/infantil_33.webp';

// Import real accesorios assets
import accPrincipal from '../assets/products/accesorios/acc_principal.jpg';
import acc1 from '../assets/products/accesorios/acc_1.jpg';
import acc2 from '../assets/products/accesorios/acc_2.jpg';
import acc3 from '../assets/products/accesorios/acc_3.jpg';
import acc4 from '../assets/products/accesorios/acc_4.jpg';
import acc5 from '../assets/products/accesorios/acc_5.jpg';
import acc6 from '../assets/products/accesorios/acc_6.jpg';
import acc7 from '../assets/products/accesorios/acc_7.jpg';
import acc8 from '../assets/products/accesorios/acc_8.jpg';
import accBroches from '../assets/products/accesorios/broches.jpg';

// Import placeholders for other categories
import cartera1 from '../assets/products/carteras/cartera_1.png';
import cartera2 from '../assets/products/carteras/cartera_2.png';
import cartera3 from '../assets/products/carteras/cartera_3.png';
import cartera4 from '../assets/products/carteras/cartera_4.png';
import bag1 from '../assets/products/general/bag_1.png';
import bag2 from '../assets/products/general/bag_2.png';
import bag3 from '../assets/products/general/bag_3.png';

const CategoryDetail = ({ category, heroImage, onBack, favorites, toggleFavorite }) => {
  const productsRef = useRef(null);
  const [showAlert, setShowAlert] = useState(false);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const categoryProducts = {
    'CARTERAS/MINIBAGS': [
      { id: 210, name: 'Tirsa', material: '', color: '', image: cartTirsa, price: '45.000' },
      { id: 211, name: 'Peni', material: '', color: '', image: cartPeni, price: '34.000' },
      { id: 212, name: 'Jaquemus', material: '', color: '', image: cartJacquemus, price: '34.000' },
      { id: 213, name: 'Harmony', material: '', color: '', image: cartHarmony, price: '43.500' },
      { id: 214, name: 'Magda', material: '', color: '', image: cartMagda, price: '34.000' },
      { id: 215, name: 'Roma', material: '', color: '', image: cartRoma, price: '43.500' },
      { id: 216, name: 'Venezia', material: '', color: '', image: cartVenezia, price: '34.000' },
      { id: 217, name: 'Crema', material: '', color: '', image: cartCrema, price: '45.000' },
      { id: 218, name: 'Trinidad', material: '', color: '', image: cartTrinidad, price: '45.000' },
      { id: 219, name: 'Esther', material: '', color: '', image: cartEsther, price: '34.000' },
      { id: 220, name: 'Adhara', material: '', color: '', image: cartAdhara, price: '34.000' },
      { id: 221, name: 'Angela', material: '', color: '', image: cartAngela, price: '34.000' },
    ],
    'MORRALES/NECESER': [
      { id: 301, name: 'Mochila Nilo', image: morralNilo, price: '34.000' },
      { id: 302, name: 'Neceser Futbol', image: morralFutbol, price: '24.000' },
      { id: 303, name: 'Morral Ada', image: morralAda, price: '33.000' },
      { id: 304, name: 'Neceser Diamante', image: neceserDiamante, price: '24.000' },
      { id: 305, name: 'Riñonera Seki', image: rinoneraSeki, price: '28.000' },
    ],
    'ACCESORIOS': [
      { id: 401, name: 'Broches de Pelo', material: 'Varios', color: 'Consultar modelos, colores y promociones', image: accBroches, price: '3.500' },
      { id: 402, name: 'Pulsera / Brazalete', material: 'Minimalista', color: 'Dorado', image: acc3, price: '4.000' },
      { id: 403, name: 'Brazaletes', material: 'Mix Materiales', color: 'Varios', image: acc4, price: '4.800' },
      { id: 404, name: 'Corbatines', material: 'Textil Premium', color: 'Negro', image: acc6, price: '4.500' },
      { id: 405, name: 'Collares', material: 'Artesanal', color: 'Varios', image: acc7, price: '4.500' },
      { id: 406, name: 'Pañuelos de Seda', material: 'Seda', color: 'Tamaño 50x50', image: acc8, price: '5.000' },
      { id: 407, name: 'Pañuelos de Seda', material: 'Seda', color: 'Tamaño 70x70', image: acc8, price: '7.500' },
      { id: 408, name: 'Aros', material: 'Acero Quirúrgico', color: 'Plata / Dorado', image: acc1, price: '5.000' },
      { id: 409, name: 'Anteojos + Estuche', material: 'Premium Selection', color: 'Varios', image: accPrincipal, price: '15.000' },
      { id: 410, name: 'Cinto', material: 'Cuero Legítimo', color: 'Negro', image: acc5, price: '8.000' },
      { id: 411, name: 'Billeteras', material: 'Cuero Sintético', color: 'Negro y Marrón', image: acc2, price: '17.200' },
    ],
    'Infantil': [
      { id: 801, name: 'Mochila Everlast Azul', material: 'Azul', color: '42x31x17', image: infantilPrincipal, price: '62.000' },
      { id: 802, name: 'Mochila Capibaroide', material: 'Aqua', color: '40x30x12', image: infantil1, price: '55.000' },
      { id: 803, name: 'Mochila Heart', material: 'Rosa', color: '44x32x17', image: infantil2, price: '80.000' },
      { id: 805, name: 'Mochila Dino', material: 'Verde', color: '37x26x12', image: infantil4, price: '45.000' },
      { id: 806, name: 'Mochila Everlast Celeste', material: 'Celeste', color: '44x32x17', image: infantil5, price: '62.000' },
      { id: 807, name: 'Mochila Everlast Lila', material: 'Lila', color: '44x32x17', image: infantil6, price: '62.000' },
      { id: 808, name: 'Mochila Everlast Negra y Gris', material: 'Negro', color: '44x32x17', image: infantil7, price: '65.000' },
      { id: 809, name: 'Mochila Everlast Negra', material: 'Negro', color: '44x32x17', image: infantil8, price: '74.000' },
      { id: 810, name: 'Mochila Everlast Negro y Celeste', material: 'Gris', color: '44x32x17', image: infantil9, price: '75.000' },
      { id: 811, name: 'Mochila Everlast Rosa', material: 'Rosa', color: '44x32x17', image: infantil10, price: '62.000' },
      { id: 812, name: 'Mochila Everlast Classic', material: 'Verde Militar', color: '44x32x17', image: infantil11, price: '75.000' },
      { id: 813, name: 'Mochila Gamer', material: 'Azul', color: '42x30x14', image: infantil12, price: '65.000' },
      { id: 814, name: 'Mochila Marcianito', material: 'Azul', color: '40x30x12', image: infantil13, price: '45.000' },
      { id: 815, name: 'Mochila Unicornio', material: 'Lila', color: '40x30x12', image: infantil14, price: '55.000' },
      { id: 816, name: 'Mochila Unicornios Pattern', material: 'Lila', color: '37x26x12', image: infantil15, price: '60.000' },
      { id: 817, name: 'Lunchera Discovery', material: 'Negro y Verde Militar', color: '26x21x12', image: infantil16, price: '27.000' },
      { id: 818, name: 'Lunchera Trendy Simple', material: 'Aqua, Azul Marino y Gris', color: '21x21x15', image: infantil17, price: '22.000' },
      { id: 819, name: 'Lunchera Trendy Duo', material: 'Kaky, Menta y Rosa', color: '20x23x15', image: infantil18, price: '30.000' },
      { id: 820, name: 'Lunchera Trendy', material: 'Lila, Menta y Rosa', color: '20x23x15', image: infantil19, price: '30.000' },
      { id: 821, name: 'Lunchera Trendy Quad', material: 'Celeste, Rosa, Violeta', color: '21x21x15', image: infantil20, price: '22.000' },
      { id: 822, name: 'Mochi Peluche Bunny', material: 'Celeste, Rosa, Beige', color: '26x21x7', image: infantil21, price: '17.000' },
      { id: 823, name: 'Mochila Trendy Rainbow', material: '', color: '', image: infantil22, price: '25.000' },
      { id: 824, name: 'Mochila Infantil Capibara', material: 'Azul, Fucsia y Violeta', color: '30x22x9', image: infantil23, price: '22.000' },
      { id: 825, name: 'Mochila Infantil Tech', material: '', color: '', image: infantil24, price: '25.000' },
      { id: 826, name: 'Mochila Peluche Koala', material: 'Rosa, Coral y Violeta', color: '30x25x8', image: infantil25, price: '18.000' },
      { id: 827, name: 'Mochila Peluche Capi Relax', material: 'Marrón con papas', color: '31x20x15', image: infantil26, price: '25.000' },
      { id: 828, name: 'Mochila Peluche Original', material: 'Azul Violeta y Beige', color: '29x24x8', image: infantil27, price: '22.000' },
      { id: 829, name: 'Mochila Trendy', material: '', color: '', image: infantil28, price: '25.000' },
      { id: 830, name: 'Mochila Trendy Sunset', material: '', color: '', image: infantil29, price: '25.000' },
      { id: 831, name: 'Mochila Trendy Forest', material: '', color: '', image: infantil30, price: '25.000' },
      { id: 832, name: 'Mochila Trendy Sparkle', material: '', color: '', image: infantil31, price: '25.000' },
      { id: 833, name: 'Vianda Lunchera', material: 'Aqua, Rosa, Verde', color: '7x16.5x16.5', image: infantil32, price: '20.000' },
      { id: 834, name: 'Vianda Classic', material: 'Lila, Rosa y Menta', color: '20x28x12', image: infantil33, price: '30.000' },
    ],
    'Mochilas': [
      { id: 501, name: 'Mochila Portanotebook', material: 'Negro y Azul', color: '16"', image: mochilaPrincipal, price: '40.000' },
      { id: 502, name: 'Mochila Pez', material: 'Varios Colores', color: 'Consultar', image: mochila1, price: '33.000' },
      { id: 503, name: 'Mochila Classic', material: 'Gris claro', color: '19"', image: mochila2, price: '44.000' },
      { id: 504, name: 'Mochila Essential', material: 'Negro y Azul', color: '19"', image: mochila3, price: '44.000' },
      { id: 506, name: 'Mochila Travel', material: 'Negro y Gris', color: '19"', image: mochila5, price: '44.000' },
      { id: 507, name: 'Mochila Compact', material: 'Negro y Gris', color: '19"', image: mochila6, price: '44.000' },
      { id: 508, name: 'Mochila Elite', material: 'Negro y Azul/Celeste', color: '18"', image: mochila7, price: '46.000' },
      { id: 509, name: 'Mochila Zenith Portanotebook', material: 'Negro y Azul', color: '16"', image: mochila8, price: '44.000' },
      { id: 510, name: 'Mochila Forest Fusion', material: 'Azul, Negro, Verde', color: '16"', image: mochila9, price: '44.000' },
    ],
    'Bolsos': [
      { id: 601, name: 'Bolso Principal', material: 'Gris oscuro y Azul', color: '36x49x29 cm', image: bolsoPrincipal, price: '44.000' },
      { id: 602, name: 'Bolso Estructural', material: 'Gris y Verde Militar', color: '36x49x29 cm', image: bolso1, price: '44.000' },
      { id: 603, name: 'Bolso de Mano', material: 'Negro y Verde Militar', color: '32x49x29 cm', image: bolso2, price: '44.000' },
      { id: 605, name: 'Bolso Urban', material: 'Gris y Verde', color: '36x49x29 cm', image: bolso4, price: '44.000' },
      { id: 606, name: 'Bolso Daily', material: 'Negro y Azul Marino', color: '34x49x29 cm', image: bolso5, price: '44.000' },
      { id: 607, name: 'Bolso Classic', material: 'Negro y Aqua', color: '36x49x29 cm', image: bolso6, price: '44.000' },
      { id: 608, name: 'Bolso Petite', material: 'Negro y Verde Militar', color: '36x49x29 cm', image: bolso7, price: '44.000' },
    ],
    'Cartucheras': [
      { id: 701, name: 'Cartuchera Classic', material: 'Cuero Genuino', color: 'Negro', image: cartuPrincipal, price: '12.500' },
      { id: 702, name: 'Cartuchera Soft', material: 'Cuero Soft', color: 'Siena', image: cartu1, price: '13.000' },
      { id: 703, name: 'Cartuchera Napa', material: 'Cuero Napa', color: 'Miel', image: cartu2, price: '12.000' },
      { id: 704, name: 'Cartuchera Lisa', material: 'Cuero Liso', color: 'Chocolate', image: cartu3, price: '10.000' },
      { id: 705, name: 'Cartuchera Vintage', material: 'Cuero Vintage', color: 'Café', image: cartu4, price: '12.500' },
      { id: 706, name: 'Cartuchera Rústica', material: 'Cuero Rústico', color: 'Natural', image: cartu5, price: '10.000' },
      { id: 707, name: 'Cartuchera Premium', material: 'Cuero Premium', color: 'Negro', image: cartu6, price: '18.000' },
      { id: 708, name: 'Cartuchera Artesanal', material: 'Cuero Artesanal', color: 'Marrón', image: cartu7, price: '16.000' },
    ],
  };

  const products = categoryProducts[category] || Array(8).fill(null).map((_, i) => ({
    id: 900 + i,
    name: `Modelo ${category} ${i + 1}`,
    material: 'Cuero Artesanal',
    color: 'Personalizado',
    image: heroImage
  }));

  // Standard Logic
  let displayHero = heroImage;
  // If we came from a generic selection or hero, and we have a specific principal image for the category, use it
  if (category === 'Cartucheras' && (typeof heroImage === 'string' && (heroImage.includes('hero_bag') || heroImage.includes('bag')))) {
    displayHero = cartuPrincipal;
  } else if (category === 'Bolsos' && (typeof heroImage === 'string' && (heroImage.includes('hero_bag') || heroImage.includes('bag')))) {
    displayHero = bolsoPrincipal;
  } else if (category === 'MORRALES/NECESER' && (typeof heroImage === 'string' && (heroImage.includes('hero_bag') || heroImage.includes('bag')))) {
    displayHero = morralPrincipal;
  } else if (category === 'Mochilas' && (typeof heroImage === 'string' && (heroImage.includes('hero_bag') || heroImage.includes('bag')))) {
    displayHero = mochilaPrincipal;
  } else if (category === 'CARTERAS/MINIBAGS' && (typeof heroImage === 'string' && (heroImage.includes('hero_bag') || heroImage.includes('bag')))) {
    displayHero = carteraPrincipal;
  } else if (category === 'ACCESORIOS' && (typeof heroImage === 'string' && (heroImage.includes('hero_bag') || heroImage.includes('bag')))) {
    displayHero = accPrincipal;
  }

  const handleFavoriteClick = (productName) => {
    toggleFavorite(productName);
    if (!favorites.includes(productName)) {
      setShowAlert(true);
    }
  };

  useEffect(() => {
    let timer;
    if (showAlert) {
      timer = setTimeout(() => {
        setShowAlert(false);
      }, 3500);
    }
    return () => clearTimeout(timer);
  }, [showAlert]);

  return (
    <div className="category-detail">
      <div className="container">
        <nav className="breadcrumb">
          <button onClick={onBack}>Home</button>
          <span>›</span>
          <span className="current">{category}</span>
        </nav>

        <div className="category-hero-detail">
          <div className="category-hero-content">
            <span className="badge">PRODUCTO SELECCIONADO</span>
            <h1>{category}</h1>
            <p>
              Explora nuestra selección exclusiva de {category.toLowerCase()}. Cada pieza está diseñada bajo los más altos estándares de calidad artesanal.
            </p>
            <button className="btn btn-accent" onClick={scrollToProducts}>
              Ver Productos →
            </button>
          </div>
          <div className="category-hero-image">
            <img
              src={displayHero}
              alt={category}
              className={['Mochilas', 'Bolsos', 'Cartucheras', 'Infantil'].includes(category) ? 'img-custom-product' : ''}
            />
          </div>
        </div>

        <div className="product-grid-detail" ref={productsRef}>
          {products.map((product) => (
            <div key={product.id} className="product-card-detail">
              <div className="product-image-wrapper">
                <img src={product.image} alt={product.name} />
                <button
                  type="button"
                  className={`favorite-btn ${favorites.includes(product.name) ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleFavoriteClick(product.name);
                  }}
                  aria-label="Agregar a favoritos"
                >
                  <svg viewBox="0 0 24 24" fill={favorites.includes(product.name) ? '#8B5A2B' : 'none'} stroke={favorites.includes(product.name) ? '#8B5A2B' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>
              </div>
              <div className="product-info-detail">
                <h3>{product.name}</h3>
                {(product.material || product.color) && (
                  <p>
                    {[product.material, product.color].filter(Boolean).join(' • ')}
                  </p>
                )}
                {product.price && <p className="product-price">${product.price}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {showAlert && (
        <div className="favorite-alert">
          Al finalizar de elegir los productos envianos tus datos por el formulario de abajo.
        </div>
      )}
    </div>
  );
};

export default CategoryDetail;
