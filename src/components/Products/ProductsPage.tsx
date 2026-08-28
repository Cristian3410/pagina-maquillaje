import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { FaChevronLeft, FaShoppingCart, FaTruck, FaShieldAlt } from "react-icons/fa";
import styles from "./Products.module.css"; 

import { allProducts } from "../../data/ProductsData.tsx"; 
import { useCart } from "../../contexts/CartContext";

function Products() {
  const { id } = useParams(); 
  const [quantity, setQuantity] = useState(1);
  
  const product = allProducts.find((p) => p.id === id);
  const { addToCart } = useCart();

  const imageList: string[] = product && product.images && product.images.length > 0 
    ? product.images 
    : product ? [product.image] : [];

  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "5rem", fontFamily: "Poppins" }}>
        <h2>Producto no encontrado</h2>
        <Link to="/" style={{ color: "#db2777", fontWeight: "bold" }}>Volver al inicio</Link>
      </div>
    );
  }

  // AQUÍ ESTÁ LA SOLUCIÓN: Añadimos el producto con la cantidad seleccionada
  const handleAddToCart = () => {
    // Si tu addToCart acepta recibir la cantidad directamente:
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: imageList[0] || product.image,
      quantity: quantity // <-- Mandamos la cantidad que eligió el usuario
    });

  };

  return (
    <div className={styles.detailContainer}>
      <Link to="/catalog" className={styles.backButton}>
        <FaChevronLeft /> Volver a la tienda
      </Link>

      <div className={styles.detailGrid}>
        {/* Sección de Imágenes */}
        <div className={styles.galleryContainer}>
          <div className={styles.imageSection}>
            <img 
              src={imageList[selectedImage]} 
              alt={product.name} 
              className={styles.mainImage} 
            />
          </div>

          {imageList.length > 1 && (
            <div className={styles.thumbnailsContainer}>
              {imageList.map((img, index) => (
                <button
                  key={index}
                  className={`${styles.thumbnailBtn} ${selectedImage === index ? styles.activeThumbnail : ""}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt={`${product.name} miniatura ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.infoSection}>
          <span className={styles.productCategory}>
            {product.brand ? `${product.brand.toUpperCase()} · ` : ""}
            {product.category.toUpperCase()}
          </span>
          <h1 className={styles.productTitle}>{product.name}</h1>
          <p className={styles.productPrice}>{product.price}</p>

          <p className={styles.productDescription}>{product.description}</p>

          <div className={styles.divider}></div>

          <div className={styles.actionsContainer}>
            <div className={styles.quantitySelector}>
              <button 
                onClick={() => setQuantity(prev => (prev > 1 ? prev - 1 : 1))}
                className={styles.qtyBtn}
              >-</button>
              <span className={styles.qtyValue}>{quantity}</span>
              <button 
                onClick={() => setQuantity(prev => prev + 1)}
                className={styles.qtyBtn}
              >+</button>
            </div>

            <button onClick={handleAddToCart} className={styles.addToCartBtn}>
              <FaShoppingCart /> AÑADIR AL CARRITO
            </button>
          </div>

          <div className={styles.benefitsBox}>
            <div className={styles.benefitItem}>
              <FaTruck className={styles.benefitIcon} />
              <span>Envíos seguros a toda Colombia</span>
            </div>
            <div className={styles.benefitItem}>
              <FaShieldAlt className={styles.benefitIcon} />
              <span>Productos 100% originales y garantizados</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;