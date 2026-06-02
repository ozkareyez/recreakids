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
          Fábrica de{" "}
          <span className={styles.highlightCyan}>parques infantiles</span> y{" "}
          <span className={styles.highlightYellow}>estructuras</span> en Cali
        </h1>
        <p className={styles.subtitle}>
          M&aacute;s de 15 a&ntilde;os fabricando parques infantiles seguros
          para colegios, conjuntos residenciales y fincas en Cali y todo
          Colombia.
        </p>
        <div className={styles.actions}>
          <a href="#productos" className="btn btn-primary">
            Ver modelos disponibles <ArrowRight size={18} />
          </a>
          <a href="#contacto" className={styles.btnOutline}>
            Cotizar mi proyecto
          </a>
        </div>
      </div>
    </section>
  );
}
