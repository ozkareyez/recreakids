import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.overlay} />
      <Image
        src="/galeria/header.jpg"
        alt="Juegos infantiles"
        fill
        className={styles.bg}
        priority
      />
      <div className={`container ${styles.content}`}>
        <span className={styles.badge}>Calidad y seguridad</span>
        <h1 className={styles.title}>
          Fabricamos{" "}
          <span className={styles.highlightCyan}>estructuras</span> y{" "}
          <span className={styles.highlightYellow}>juegos infantiles</span> de
          alta calidad
        </h1>
        <p className={styles.subtitle}>
          M&aacute;s de 15 a&ntilde;os construyendo espacios seguros y
          divertidos para ni&ntilde;os en todo el pa&iacute;s. Dise&ntilde;o,
          fabricaci&oacute;n e instalaci&oacute;n profesional.
        </p>
        <div className={styles.actions}>
          <a href="#productos" className="btn btn-primary">
            Ver productos <ArrowRight size={18} />
          </a>
          <a href="#contacto" className={styles.btnOutline}>
            Solicitar cotizaci&oacute;n
          </a>
        </div>
      </div>
    </section>
  );
}
