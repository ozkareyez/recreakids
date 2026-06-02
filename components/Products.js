import Image from "next/image";
import styles from "./Products.module.css";

const products = [
  {
    title: "Juegos Infantiles",
    desc: "Niños activos, seguros y divirtiéndose al aire libre. Resbaladillas, columpios y torres con acero certificado y diseño de alturas controladas.",
    src: "https://images.pexels.com/photos/8613146/pexels-photo-8613146.jpeg?auto=compress&cs=tinysrgb&w=400",
    accent: "var(--cyan)",
  },
  {
    title: "Estructuras Metálicas",
    desc: "Espacios funcionales que duran décadas. Pérgolas, techados y barandales fabricados con materiales resistentes a la intemperie.",
    src: "https://images.pexels.com/photos/19230066/pexels-photo-19230066.jpeg?auto=compress&cs=tinysrgb&w=400",
    accent: "var(--pink)",
  },
  {
    title: "Diseño Personalizado",
    desc: "Un parque que se adapta a tu espacio, no al revés. Elegimos colores, módulos y distribución según lo que necesitas.",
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
          Desde un juego para el jard&iacute;n de tu casa hasta un parque
          completo para un colegio &mdash; todo fabricado con acero certificado
          y normas de seguridad NTC.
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
