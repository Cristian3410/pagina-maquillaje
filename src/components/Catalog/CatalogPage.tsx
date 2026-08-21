import { useParams, Link } from "react-router-dom";
import styles from "./Catalog.module.css";
import { allProducts } from "../../data/ProductsData"; 

export default function Catalog() {
  const { brandName, categoryName } = useParams();

  const filtered = allProducts.filter(p => {
    if (brandName) {
      // Normalizamos ambos textos (quitamos espacios, guiones y pasamos a minúsculas)
      const formattedBrand = p.brand.toLowerCase();
      const searchBrand = brandName.toLowerCase();
      
      // Si la marca del producto incluye la palabra buscada (ej: "trendy" está dentro de "trendy-by-camila-orrego")
      return formattedBrand.includes(searchBrand);
    }
    if (categoryName) {
      return p.category.toLowerCase().includes(categoryName.toLowerCase());
    }
    return false;
  });

  return (
    <div className={styles.catalogContainer}>
      <h2 className={styles.title}>
        {brandName ? `MARCA: ${brandName.toUpperCase()}` : (categoryName ? `CATEGORÍA: ${categoryName.toUpperCase()}` : "CATÁLOGO")}
      </h2>

      {filtered.length === 0 ? (
        <p className={styles.noProducts}>No hay productos disponibles en esta sección.</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map(prod => (
            <Link to={`/products/${prod.id}`} key={prod.id} className={styles.card}>
              <img src={prod.image} alt={prod.name} />
              <div className={styles.info}>
                <h3>{prod.name}</h3>
                <span>{prod.price}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}