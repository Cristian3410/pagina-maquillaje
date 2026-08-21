import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import styles from "../Footer/Footer.module.css"
import {Link} from "react-router-dom"

function Footer() {
  return (
    <footer className={styles.footerContainer}>
      <div className={styles.footerContent}>
        
        {/* Columna 1: Síguenos en */}
        <div className={styles.footerColumn}>
          <h3 className={styles.footerTitle}>SÍGUENOS EN</h3>
          <div className={styles.socialIcons}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIconLink} aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIconLink} aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className={styles.socialIconLink} aria-label="TikTok">
              <FaTiktok />
            </a>
          </div>
        </div>

        {/* Columna 2: Horarios */}
        <div className={styles.footerColumn}>
          <h3 className={styles.footerTitle}>HORARIOS</h3>
          <p className={styles.footerText}>Lunes a Domingo</p>
          <p className={styles.footerText}>de 9:00 am a 10:00 pm</p>
        </div>

        {/* Columna 3: Conócenos */}
        <div className={styles.footerColumn}>
          <h3 className={styles.footerTitle}>CONÓCENOS</h3>
          <Link to="/quienes-somos" className={styles.footerLink}>Quienes somos</Link>
          <Link to="/preguntas-frecuentes" className={styles.footerLink}>Preguntas frecuentes</Link>
        </div>

        {/* Columna 4: Métodos de Pago */}
        <div className={styles.footerColumn}>
          <h3 className={styles.footerTitle}>METODOS DE PAGO</h3>
          <div className={styles.paymentMethodsGrid}>
            <span className={styles.paymentBadge}>VISA</span>
            <span className={styles.paymentBadge}>Mastercard</span>
            <span className={styles.paymentBadge}>PayPal</span>
            <span className={styles.paymentBadge}>Transferencia</span>
          </div>
        </div>

      </div>


      <div className={styles.footerLogoWrapper}>
        <img src="/logoEmpresa.png" alt="Glam Reebel Logo" className={styles.footerLogoImg} />
      </div>
    </footer>
  );
}

export default Footer