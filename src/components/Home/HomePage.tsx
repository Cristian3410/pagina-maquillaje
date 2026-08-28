import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./Home.module.css";

const slidesData = [
  {
    id: 1,
    image: "/images/BANNER (3).png", 
    link: "/catalog",
    buttonText:"Comprar ahora",
    buttonClass:styles.buyButton,
    
  },
  {
    id: 2,
    image: "/images/BANNER 1 SIN BOTON (1).png", 
    link: "/ruby-rose",
     buttonText:"¡DESCRUBELO YA!",
    buttonClass:styles.buyButtonSlide2,
  },
  {
    id: 3,
    image: "/images/BANNER (2).png", 
    link: "/catalog",  
    buttonText:null,          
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

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 9000);

    return () => clearInterval(timer);
  }, [currentSlide]);

  return (
    <div 
      className={styles.carouselContainer}
      onMouseEnter={() => {}} 
      onMouseLeave={() => {}}
    >
      {slidesData.map((slide, index) => (
        <div
          key={slide.id}
          className={`${styles.slide} ${index === currentSlide ? styles.active : ""}`}
        >
          {/* Si el banner tiene un botón definido, mostramos la imagen limpia y el botón flotante por encima */}
          {slide.buttonText ? (
            <>
              <img src={slide.image} alt="Banner promocional" className={styles.productImage} />
              <Link to={slide.link} className={slide.buttonClass}>
                {slide.buttonText}
              </Link>
            </>
          ) : (
            /* Para los demás banners, toda la imagen sigue siendo el enlace */
            <Link to={slide.link}>
              <img src={slide.image} alt="Banner promocional" className={styles.productImage} />
            </Link>
          )}
        </div>
      ))}

      <button className={`${styles.arrow} ${styles.prev}`} onClick={prevSlide} aria-label="Anterior">
        <FaChevronLeft />
      </button>
      <button className={`${styles.arrow} ${styles.next}`} onClick={nextSlide} aria-label="Siguiente">
        <FaChevronRight />
      </button>

      <div className={styles.slideCounter}>
        {currentSlide + 1} / {slidesData.length}
      </div>
    </div>
  );
}

export default HomePage;