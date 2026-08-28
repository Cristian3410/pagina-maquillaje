import { useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaUser } from "react-icons/fa";
import { BsBag } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";
import styles from "./NavBar.module.css";
import { useCart } from "../../contexts/CartContext";
import { useAuth } from "../../contexts/AuthContext";

interface NavBarProps{
  onOpenLogin: () => void;
}

function NavBar({ onOpenLogin }: NavBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false); // Estado para el menú desplegable del usuario
  
  const toggleMenu = () => setIsOpen(!isOpen);

  // 1. Usamos los contextos que importaste
  const { cart } = useCart();
  const { isAuthenticated, user, logout } = useAuth();

  // 2. Calculamos el total de productos en el carrito para la insignia roja
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // 3. Lógica inteligente para el botón de perfil
  const handleUserClick = () => {
    if (isAuthenticated) {
      setIsUserMenuOpen(!isUserMenuOpen); // Si ya inició sesión, abre/cierra su menú de opciones
    } else {
      onOpenLogin(); // Si no ha iniciado sesión, abre el modal de login
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <span className={styles.topBarText}>¡ENVIOS A TODA COLOMBIA!</span>
      </div>

      <div className={styles.mainNavContainer}>
        <div className={styles.navContent}>
   
          <Link to="/" className={styles.logo}>
            <img src="/images/LOGO GLAM REEBEL PNG.png" alt="Logo Empresa" className={styles.imgLogo} />
          </Link>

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

            {/* Carrito con indicador de cantidad */}
            <Link to="/carrito" className={styles.iconButton} aria-label="carrito" style={{ position: "relative", textDecoration: "none", color: "inherit", display: "flex", alignItems: "center" }}>
              <BsBag />
              {totalItems > 0 && (
                <span style={{
                  position: "absolute",
                  top: "-5px",
                  right: "-8px",
                  backgroundColor: "#ff4d4d",
                  color: "white",
                  borderRadius: "50%",
                  padding: "2px 6px",
                  fontSize: "10px",
                  fontWeight: "bold"
                }}>
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Botón de Perfil con menú desplegable si está autenticado */}
            <div style={{ position: "relative" }}>
              <button className={styles.iconButton} aria-label="perfil" onClick={handleUserClick}>
                <FaUser />
              </button>

              {isAuthenticated && isUserMenuOpen && (
                <div style={{
                  position: "absolute",
                  right: 0,
                  top: "40px",
                  background: "white",
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
                  borderRadius: "8px",
                  padding: "12px",
                  width: "180px",
                  zIndex: 100,
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px"
                }}>
                  <p style={{ fontSize: "12px", color: "#666", margin: 0, borderBottom: "1px solid #eee", paddingBottom: "5px" }}>
                    Hola, <strong>{user?.usuario || "Cliente"}</strong>
                  </p>
                  <Link to="/mis-pedidos" onClick={() => setIsUserMenuOpen(false)} style={{ fontSize: "14px", color: "#333", textDecoration: "none" }}>
                    📦 Mis Pedidos
                  </Link>
                  <button 
                    onClick={() => { logout(); setIsUserMenuOpen(false); }} 
                    style={{ background: "none", border: "none", color: "#d9534f", textAlign: "left", cursor: "pointer", padding: 0, fontSize: "14px" }}
                  >
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>

            <button className={`${styles.iconButton} ${styles.menuButton}`} onClick={toggleMenu} aria-label="Menú">
              {isOpen ? <IoClose /> : <IoMdMenu />}
            </button>
          </div>
        </div>
      </div>
      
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