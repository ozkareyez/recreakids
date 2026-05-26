import Image from "next/image";
import styles from "./Products.module.css";

const products = [
  {
    title: "Juegos Infantiles",
    desc: "Resbaladillas, columpios, pasamanos, torres de juego y estructuras multijuego para parques y escuelas.",
    src: "https://images.pexels.com/photos/8613146/pexels-photo-8613146.jpeg?auto=compress&cs=tinysrgb&w=400",
    accent: "var(--cyan)",
  },
  {
    title: "Estructuras Metálicas",
    desc: "Pérgolas, techados, barandales, estructuras para áreas deportivas y más.",
    src: "https://images.pexels.com/photos/19230066/pexels-photo-19230066.jpeg?auto=compress&cs=tinysrgb&w=400",
    accent: "var(--pink)",
  },
  {
    title: "Diseño Personalizado",
    desc: "Creamos proyectos a la medida de tu espacio, con diseño único y funcional.",
    src: "https://images.pexels.com/photos/34889832/pexels-photo-34889832.jpeg?auto=compress&cs=tinysrgb&w=400",
    accent: "var(--yellow)",
  },
];

export default function Products() {
  return (
    <section id="productos" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Estructuras de juegos modulares de alta seguridad</h2>
        <p className="section-subtitle">
          Ofrecemos soluciones completas en fabricaci&oacute;n de estructuras y
          juegos para espacios infantiles
        </p>
        <div className={styles.grid}>
          {products.map((p) => (
            <article key={p.title} className={styles.card}>
              <div
                className={styles.topBorder}
                style={{ background: p.accent }}
              />
              <div className={styles.imageWrap}>
                <Image
                  src={p.src}
                  alt={p.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, (max-width: 992px) 50vw, 33vw"
                />
              </div>
              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{p.title}</h3>
                <p className={styles.cardDesc}>{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
