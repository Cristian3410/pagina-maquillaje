import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./Home.module.css";

const slidesData = [
  {
    id: 1,
    image: "/images/BANNER (2).png", 
    link: "/trendy",
  },
  {
    id: 2,
    image: "/images/BANNER 1 (4).png", 
    link: "/ruby-rose",
  },
  {
    id: 3,
    image: "/images/BANNER 3 (4).png", // <--- Cambia esto por la ruta de tu tercera foto
    link: "/catalog",            // <--- Esto enviará al usuario a la vista de todos los productos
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
    }, 4000);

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
          {/* Al hacer clic en esta imagen (especialmente en la 3era), redirigirá a /catalog */}
          <Link to={slide.link}>
            <img src={slide.image} alt="Banner promocional" className={styles.productImage} />
          </Link>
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