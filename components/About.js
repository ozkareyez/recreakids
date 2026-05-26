import Image from "next/image";
import { PartyPopper } from "lucide-react";
import styles from "./About.module.css";

const stats = [
  { num: "15+", label: "Años de experiencia", color: "var(--cyan)" },
  { num: "500+", label: "Proyectos realizados", color: "var(--pink)" },
  { num: "98%", label: "Clientes satisfechos", color: "var(--yellow)" },
];

export default function About() {
  return (
    <section id="nosotros" className="section">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.imageWrap}>
            <Image
              src="/galeria/cta.jpg"
              alt="Niños jugando"
              width={600}
              height={450}
              className={styles.image}
            />
            <div className={styles.imageBadge}>
              <PartyPopper size={18} className={styles.imageBadgeIcon} />
              Divertido y seguro
            </div>
          </div>
          <div className={styles.text}>
            <h2 className="section-title" style={{ textAlign: "left" }}>
              Fábrica de juegos infantiles en Cali
            </h2>
            <p className={styles.desc}>
              Somos una f&aacute;brica especializada en el dise&ntilde;o y
              fabricaci&oacute;n de estructuras met&aacute;licas y juegos
              infantiles. Trabajamos con materiales de primera calidad
              certificados, garantizando la seguridad y durabilidad de cada
              producto.
            </p>
            <p className={styles.desc}>
              Nuestro equipo de ingenieros y dise&ntilde;adores crea soluciones
              a medida para parques, colegios, plazas y centros recreativos.
              Cada proyecto se ejecuta bajo estrictos est&aacute;ndares de
              calidad y normas de seguridad.
            </p>
            <div className={styles.stats}>
              {stats.map((s) => (
                <div key={s.num} className={styles.stat}>
                  <span className={styles.statNum} style={{ color: s.color }}>
                    {s.num}
                  </span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
