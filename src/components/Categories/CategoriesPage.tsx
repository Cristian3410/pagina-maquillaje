import styles from "./Categorias.module.css";
import { Link } from "react-router-dom";

const categoriesData = [
  {
    id: 1,
    title: "PIEL",
    image: "/imagenPrueba1.jpg", 
    link: "/category/piel",
  },
  {
    id: 2,
    title: "MEJILLAS",
    image: "/imagenPrueba1.jpg", 
    link: "/category/mejillas",
  },
  {
    id: 3,
    title: "LABIOS",
    image: "/imagenPrueba1.jpg",
    link: "/category/labios",
  },
  {
    id: 4,
    title: "OJOS",
    image: "/imagenPrueba1.jpg", 
    link: "/category/ojos",
  },
];

function CategoriesSection() {
  return (
    <section className={styles.categoriesSection}>
      <h2 className={styles.categoriesMainTitle}>CATEGORÍAS</h2>

      {/* Contenedor principal sin restricciones de ancho máximo para unirse de lado a lado */}
      <div className={styles.categoriesGrid}>
        {categoriesData.map((cat) => (
          <Link to={cat.link} key={cat.id} className={styles.categoryCard}>
            <div className={styles.categoryImgContainer}>
              <img src={cat.image} alt={cat.title} className={styles.categoryImg} />
              {/* Texto flotante integrado sobre la imagen */}
              <div className={styles.overlay}>
                <h3 className={styles.categoryTitle}>{cat.title}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategoriesSection;