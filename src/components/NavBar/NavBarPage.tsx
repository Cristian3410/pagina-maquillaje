import { useState } from "react";
import { Link } from "react-router-dom";
import {  FaSearch, FaUser } from "react-icons/fa";
import { BsBag } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";
import styles from "./NavBar.module.css";
function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <span className={styles.topBarText}>¡ENVIOS A TODA COLOMBIA!</span>
      </div>

      <div className={styles.mainNavContainer}>
        <div className={styles.navContent}>
          {/* 1. Logo apuntando directamente a la raíz de public */}
          <Link to="/" className={styles.logo}>
            <img src="/images/LOGO GLAM REEBEL PNG.png" alt="Logo Empresa" className={styles.imgLogo} />
          </Link>

          {/* MENÚ DESKTOP - Rutas ajustadas para hacer match exacto */}
          <nav className={styles.desktopMenu}>
            <Link to="/">INICIO</Link>
            <Link to="/brand/trendy">TRENDY</Link>
            <Link to="/brand/ruby-rose">RUBY ROSE</Link>
            <Link to="/brand/engol">ENGOL</Link>
            <Link to="/brand/kevin">KEVIN & COCO</Link>
            <Link to="/brand/bloomshell">BLOOMSHELL</Link>
          </nav>

          <div className={styles.actions}>
            <button className={styles.iconButton} aria-label="Buscar">
              <FaSearch />
            </button>

            <div className={styles.iconButton} aria-label="carrito">
              <BsBag />
            </div>

            <button className={styles.iconButton} aria-label="perfil">
              <FaUser />
            </button>

            <button className={`${styles.iconButton} ${styles.menuButton}`} onClick={toggleMenu} aria-label="Menú">
              {isOpen ? <IoClose /> : <IoMdMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* MENÚ MOBILE */}
      {isOpen && (
        <div className={styles.mobileMenu}>
          <Link to="/" onClick={toggleMenu}>INICIO</Link>
          <Link to="/brand/trendy" onClick={toggleMenu}>TRENDY</Link>
          <Link to="/brand/ruby-rose" onClick={toggleMenu}>RUBY ROSE</Link>
          <Link to="/brand/engol" onClick={toggleMenu}>ENGOL</Link>
          <Link to="/brand/kevin" onClick={toggleMenu}>KEVIN & COCO</Link>
          <Link to="/brand/bloomshell" onClick={toggleMenu}>BLOOMSHELL</Link>
        </div>
      )}
    </header>
  );
}

export default NavBar;