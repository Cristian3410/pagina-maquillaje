import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import { useAuth } from "../../contexts/AuthContext";
import styles from "./Cart.module.css";

interface CartPageProps {
  onOpenLogin: () => void;
}

export default function CartPage({ onOpenLogin }: CartPageProps) {
  // Asegúrate de que tu CartContext tenga implementados increaseQuantity y decreaseQuantity
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart, totalPrice } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length === 0) return;

    if (!isAuthenticated) {
      onOpenLogin();
    } else {
      navigate("/checkout");
    }
  };

  if (cart.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <h2>Tu carrito de compras está vacío</h2>
        <p>¿Aún no te decides? Explora nuestro catálogo y llena tu cosmetiquera de brillo.</p>
        <Link to="/catalog" className={styles.emptyButton}>
          Ver Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.cartContainer}>
      <h1>TUS PRODUCTOS SELECCIONADOS</h1>
      
      <div className={styles.cartLayout}>
        {/* Lista de productos */}
        <div className={styles.itemsList}>
          {cart.map((item) => (
            <div key={item.id} className={styles.cartItemCard}>
              <img src={item.image} alt={item.name} className={styles.itemImage} />
              
              <div className={styles.itemDetails}>
                <h3>{item.name}</h3>
                <p className={styles.itemPrice}>{item.price}</p>
              </div>

              <div className={styles.quantityControls}>
                <span>Cantidad: <strong>{item.quantity}</strong></span>
                <div className={styles.buttonsGroup}>
                  {/* Botón menos (-) para disminuir de a 1 unidad */}
                  <button 
                    onClick={() => decreaseQuantity(item.id)}
                    title="Disminuir cantidad"
                  >
                    -
                  </button>

                  {/* Botón más (+) para aumentar de a 1 unidad exacta */}
                  <button 
                    onClick={() => increaseQuantity(item.id)}
                    title="Aumentar cantidad"
                  >
                    +
                  </button>

                  {/* Botón para eliminar por completo */}
                  <button 
                    onClick={() => removeFromCart(item.id)} 
                    className={styles.deleteBtn} 
                    title="Eliminar producto"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <div className={styles.subtotal}>
                <p>Subtotal:</p>
                <strong>${(item.numericPrice * item.quantity).toLocaleString()} COP</strong>
              </div>
            </div>
          ))}

          <button onClick={clearCart} className={styles.clearBtn}>
            Vaciar Carrito
          </button>
        </div>

        {/* Resumen de compra */}
        <div className={styles.summaryCard}>
          <h2>Resumen de la Orden</h2>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${totalPrice.toLocaleString()} COP</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Envío a toda Colombia</span>
            <span>Calculado en el pago</span>
          </div>
          <hr />
          <div className={styles.summaryTotal}>
            <span>Total</span>
            <span>${totalPrice.toLocaleString()} COP</span>
          </div>

          <button onClick={handleCheckout} className={styles.checkoutBtn}>
            {isAuthenticated ? "Proceder al Pago" : "Iniciar Sesión para Pagar"}
          </button>
          
          {!isAuthenticated && (
            <p className={styles.guestHint}>
              * No te preocupes, podrás revisar tus datos o crear tu cuenta al continuar.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}