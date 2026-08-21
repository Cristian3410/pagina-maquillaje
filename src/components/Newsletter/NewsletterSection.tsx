import { useState } from "react";
import type { ChangeEvent, SyntheticEvent } from "react";
import styles from "../Newsletter/NewsletterSection.module.css";

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    if (parseInt(captchaAnswer) !== 13) {
      alert("La respuesta de la verificación matemática es incorrecta.");
      return;
    }
    alert(`¡Gracias por suscribirte, ${email}! Revisa tu correo para tu descuento.`);
    setEmail("");
    setCaptchaAnswer("");
  };

  return (
    <section className={styles.newsletterSection}>
      <div className={styles.newsletterCard}>
        <h2 className={styles.newsletterTitle}>Suscríbete en GlamReebel</h2>
        <p className={styles.newsletterSubtitle}>
          Recibe un <span className={styles.highlightDiscount}>5% de descuento</span> en tu primera compra y entérate de lanzamientos exclusivos.
        </p>

        <form onSubmit={handleSubmit} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <input
            type="email"
            placeholder="Tu correo electronico"
            value={email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            className={styles.emailInput}
            required
          />

          <div className={styles.newsletterBottom}>
            <div className={styles.captchaBox}>
              <span>12 + 1 =</span>
              <input
                type="text"
                placeholder="?"
                value={captchaAnswer}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setCaptchaAnswer(e.target.value)}
                className={styles.captchaInput}
                maxLength={2}
                required
              />
            </div>

            <button type="submit" className={styles.subscribeButton}>
              SUSCRIBIRME
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default NewsletterSection;