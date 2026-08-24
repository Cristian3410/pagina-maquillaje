import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./TopSales.module.css";
import { Link } from "react-router-dom";
import { allProducts } from "../../data/ProductsData"; 

// Interfaz opcional para tipar el producto si usas TypeScript estricto
interface Product {
  id: string;
  brand: string;
  category: string;
  name: string;
  price: string;
  image: string;
  images?: string[]; // Propiedad opcional por si agregas más fotos en el futuro
  description: string;
}

// Subcomponente individual para manejar el estado de las imágenes por tarjeta
function ProductCardItem({ prod }: { prod: Product }) {
  // Si el producto tiene 'images' (array), lo usa; si no, toma la 'image' única y la convierte en array
  const imageList: string[] = prod.images && prod.images.length > 0 ? prod.images : [prod.image];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault(); // Evita que se abra el Link al cambiar de foto
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % imageList.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
  };

  return (
    <Link to={`/products/${prod.id}`} className={styles.productCard}>
      <div className={styles.productImgContainer}>
        <img 
          src={imageList[currentImageIndex]} 
          alt={prod.name} 
          className={styles.productCardImg} 
        />

        {/* Controles de imágenes múltiples (solo aparecen si hay más de 1 foto) */}
        {imageList.length > 1 && (
          <>
            <button className={`${styles.cardArrow} ${styles.cardPrev}`} onClick={handlePrevImage} aria-label="Imagen anterior">
              ‹
            </button>
            <button className={`${styles.cardArrow} ${styles.cardNext}`} onClick={handleNextImage} aria-label="Imagen siguiente">
              ›
            </button>

            <div className={styles.cardDots}>
              {imageList.map((_, idx) => (
                <span 
                  key={idx} 
                  className={`${styles.dot} ${idx === currentImageIndex ? styles.activeDot : ""}`} 
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className={styles.productInfo}>
        <p className={styles.productCategories}>
          {prod.brand.toUpperCase()} · {prod.category.toUpperCase()}
        </p>
        <h3 className={styles.productName}>{prod.name}</h3>
        <span className={styles.productPrice}>{prod.price}</span>
      </div>
    </Link>
  );
}

function TopSales() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const bestSellersData = allProducts.slice(0, 6); 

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
            <ProductCardItem key={prod.id} prod={prod} />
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