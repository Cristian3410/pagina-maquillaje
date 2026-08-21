import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./TopSales.module.css";
import { Link } from "react-router-dom";
import { allProducts } from "../../data/ProductsData"; 

function TopSales() {
  // 1. Especificamos que la ref es para un div HTML
  const carouselRef = useRef<HTMLDivElement>(null);
  const bestSellersData = allProducts.slice(0, 6); 

  // 2. Definimos que 'direction' solo puede ser 'left' o 'right'
  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const container = carouselRef.current;
      const cardWidth = 260 + 24; 
      
      container.scrollBy({
        left: direction === "left" ? -cardWidth : cardWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className={styles.bestSellersSection}>
      <h2 className={styles.sectionTitle}>MÁS VENDIDOS</h2>
      <p className={styles.sectionSubtitle}>ENAMÓRATE DE NUESTROS PRODUCTOS MÁS VENDIDOS</p>

      <div className={styles.carouselWrapper}>
        <button 
          className={`${styles.sectionArrow} ${styles.prevProd}`} 
          onClick={() => scrollCarousel("left")} 
          aria-label="Anterior"
        >
          <FaChevronLeft />
        </button>

        <div className={styles.productsGrid} ref={carouselRef}>
          {bestSellersData.map((prod) => (
            <Link to={`/products/${prod.id}`} key={prod.id} className={styles.productCard}>
              <div className={styles.productImgContainer}>
                <img src={prod.image} alt={prod.name} className={styles.productCardImg} />
              </div>
              <div className={styles.productInfo}>
                <p className={styles.productCategories}>
                  {prod.brand.toUpperCase()} · {prod.category.toUpperCase()}
                </p>
                <h3 className={styles.productName}>{prod.name}</h3>
                <span className={styles.productPrice}>{prod.price}</span>
              </div>
            </Link>
          ))}
        </div>

        <button 
          className={`${styles.sectionArrow} ${styles.nextProd}`} 
          onClick={() => scrollCarousel("right")} 
          aria-label="Siguiente"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}

export default TopSales;