import { useState, type MouseEvent } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./Catalog.module.css";
import { allProducts } from "../../data/ProductsData"; 

const brandLogos: Record<string, string> = {
  "bloomshell": "/images/logomarca1.png",
  "trendy": "/images/logomarca6.png",
  "kevin": "/images/logomarca3.png",
  "engol": "/images/logomarca2.png",
  "ruby-rose": "/images/logomarca5.png"
};

export default function Catalog(){

  const { brandName, categoryName } = useParams();
  
  // Tipamos explícitamente el estado para evitar el error con objetos vacíos {}
  const [currentImageIndexes, setCurrentImageIndexes] = useState<Record<string, number>>({});

  const handleNextImage = (e: MouseEvent<HTMLButtonElement>, prodId: string, imagesLength: number) => {
    e.preventDefault(); // Evita que se abra el Link del producto
    e.stopPropagation();
    setCurrentImageIndexes(prev => {
      const currentIndex = prev[prodId] || 0;
      const nextIndex = (currentIndex + 1) % imagesLength;
      return { ...prev, [prodId]: nextIndex };
    });
  };

  const handlePrevImage = (e: MouseEvent<HTMLButtonElement>, prodId: string, imagesLength: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndexes(prev => {
      const currentIndex = prev[prodId] || 0;
      const prevIndex = (currentIndex - 1 + imagesLength) % imagesLength;
      return { ...prev, [prodId]: prevIndex };
    });
  };

  const filtered = allProducts.filter(p => {
    if(brandName){
      const formattedBrand = p.brand.toLowerCase();
      const searchBrand = brandName.toLowerCase();
      return formattedBrand.includes(searchBrand);
    }
    if(categoryName){
      return p.category.toLowerCase().includes(categoryName.toLowerCase());
    }
    return false;
  });

  return(
    <div className={styles.container}>
      <div className={styles.titles}>
        
        {/* Título principal: Muestra la imagen del logo si existe la marca, de lo contrario texto */}
        <h1>
          {brandName && brandLogos[brandName.toLowerCase()] ? (
            <img 
              src={brandLogos[brandName.toLowerCase()]} 
              alt={brandName} 
              className={styles.titleBrandLogo} 
            />
          ) : (
            brandName ? ` ${brandName} ` : (categoryName ? `${categoryName}` : "CATÁLOGO")
          )}
        </h1>

        <p>EXPLORA NUESTRA SECCIÓN EXCLUSIVA</p>
      </div>
       
       {filtered.length === 0 ? (
        <p className={styles.noProducts}>No hay productos disponibles en esta sección.</p>
       ):(

        <div className={styles.grid}>
          {filtered.map(prod => {
            const imagesList = Array.isArray(prod.images) && prod.images.length > 0 ? prod.images : [prod.image];
            const currentIndex = currentImageIndexes[prod.id] || 0;
            const activeImage = imagesList[currentIndex];

            return(
              <div key={prod.id} className={styles.CardContainer}>
                
                <div className={styles.CardImgWrapper}>
                  <Link to={`/products/${prod.id}`} className={styles.cardLinkImg}>
                    <div className={styles.CardImg}>
                      <img src={activeImage} alt={prod.name} className={styles.imagenBox} />
                    </div>
                  </Link>

                  {/* Flechas y puntos solo si hay más de una imagen */}
                  {imagesList.length > 1 && (
                    <>
                      <button 
                        type="button"
                        className={styles.prevArrow} 
                        onClick={(e) => handlePrevImage(e, prod.id, imagesList.length)}
                        aria-label="Anterior imagen"
                      >
                        &#10094;
                      </button>
                      <button 
                        type="button"
                        className={styles.nextArrow} 
                        onClick={(e) => handleNextImage(e, prod.id, imagesList.length)}
                        aria-label="Siguiente imagen"
                      >
                        &#10095;
                      </button>

                      <div className={styles.dotsContainer}>
                        {imagesList.map((_, idx) => (
                          <span 
                            key={idx} 
                            className={`${styles.dot} ${idx === currentIndex ? styles.activeDot : ""}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <Link to={`/products/${prod.id}`} className={styles.cardLinkText}>
                  <div className={styles.textContainer}>
                    <p>{prod.brand}</p>
                    <p>{prod.name}</p>
                    <p>{prod.price}</p>
                  </div>
                </Link>

              </div>
            )
          })}
        </div>

       )}

    </div>
  );
}