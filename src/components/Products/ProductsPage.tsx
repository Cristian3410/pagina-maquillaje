import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { FaChevronLeft, FaShoppingCart, FaTruck, FaShieldAlt } from "react-icons/fa";
import styles from "./Products.module.css"; 

// 1. Importa tu array global de productos
import { allProducts } from "../../data/ProductsData.tsx"; 

function Products() {
  const { id } = useParams(); // Captura el identificador de la URL (ej. "rubor-beverly")
  const [quantity, setQuantity] = useState(1);

  // 2. Busca el producto en tu base de datos global en lugar de usar un array local
  const product = allProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "5rem", fontFamily: "Poppins" }}>
        <h2>Producto no encontrado</h2>
        <Link to="/" style={{ color: "#db2777", fontWeight: "bold" }}>Volver al inicio</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    alert(`¡Se han añadido ${quantity} unidad(es) de "${product.name}" al carrito!`);
  };

  return (
    <div className={styles.detailContainer}>
      <Link to="/" className={styles.backButton}>
        <FaChevronLeft /> Volver a la tienda
      </Link>

      <div className={styles.detailGrid}>
        {/* Imagen grande del producto */}
        <div className={styles.imageSection}>
          <img src={product.image} alt={product.name} className={styles.mainImage} />
        </div>

        {/* Información, Precio, Descripción y Compra */}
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