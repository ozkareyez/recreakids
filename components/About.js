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
              Fabricamos parques infantiles y estructuras met&aacute;licas en
              Cali desde hace m&aacute;s de 15 a&ntilde;os. Usamos acero
              estructural certificado y pintura electrost&aacute;tica libre de
              plomo para que cada juego dure a&ntilde;os sin perder color ni
              resistencia.
            </p>
            <p className={styles.desc}>
              Dise&ntilde;amos cada proyecto a la medida del espacio disponible.
              Ya sea un colegio, un conjunto residencial o una finca, el
              resultado es un parque seguro que los ni&ntilde;os aprovechan al
              m&aacute;ximo.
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
