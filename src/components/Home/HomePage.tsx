import { useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./Home.module.css";

const slidesData = [
  {
    id: 1,
    image: "/images/BANNER (1) (1).png", 
    link: "/trendy",
  },
  {
    id: 2,
    image: "/imagenprueba2.jpg", 
    link: "/ruby-rose",
  },
];

function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slidesData.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slidesData.length - 1 : prev - 1));
  };

  return (
    <div className={styles.carouselContainer}>
      {slidesData.map((slide, index) => (
        <div
          key={slide.id}
          className={`${styles.slide} ${index === currentSlide ? styles.active : ""}`}
        >
          {/* La imagen ocupa todo el contenedor directamente */}
          <img src={slide.image} alt="Banner promocional" className={styles.productImage} />
          
          {/* Botón flotando dentro de la imagen */}
          <Link to={slide.link} className={styles.buyButton}>
            COMPRA AHORA
          </Link>
        </div>
      ))}

      {/* Flechas de navegación laterales */}
      <button className={`${styles.arrow} ${styles.prev}`} onClick={prevSlide} aria-label="Anterior">
        <FaChevronLeft />
      </button>
      <button className={`${styles.arrow} ${styles.next}`} onClick={nextSlide} aria-label="Siguiente">
        <FaChevronRight />
      </button>

      {/* Contador inferior izquierdo estilo Canva */}
      <div className={styles.slideCounter}>
        {currentSlide + 1} / {slidesData.length}
      </div>
    </div>
  );
}

export default HomePage;