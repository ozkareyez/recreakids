import Image from "next/image";
import styles from "./Gallery.module.css";

const media = [
  { type: "img", src: "/galeria/1.jpg", alt: "Estructura infantil" },
  { type: "img", src: "/galeria/2.jpg", alt: "Juego metálico" },
  { type: "img", src: "/galeria/3.jpg", alt: "Parque infantil" },
  { type: "img", src: "/galeria/4.jpg", alt: "Estructura recreativa" },
  { type: "img", src: "/galeria/5.jpeg", alt: "Área de juegos" },
  { type: "img", src: "/galeria/6.jpg", alt: "Juego infantil" },
  { type: "img", src: "/galeria/7.jpg", alt: "Estructura metálica" },
  { type: "img", src: "/galeria/9.jpeg", alt: "Espacio de recreación" },
  { type: "img", src: "/galeria/10.jpeg", alt: "Estructura moderna" },
  { type: "img", src: "/galeria/11.jpeg", alt: "Juego para niños" },
  { type: "img", src: "/galeria/12.jpeg", alt: "Parque metálico" },
  { type: "img", src: "/galeria/13.jpeg", alt: "Estructura infantil" },
  { type: "img", src: "/galeria/14.jpeg", alt: "Área recreativa" },
  { type: "img", src: "/galeria/15.jpg", alt: "Estructura infantil" },
  { type: "img", src: "/galeria/16.jpg", alt: "Área recreativa" },
  { type: "video", src: "/galeria/video1.mp4", alt: "Video de estructura" },
  { type: "video", src: "/galeria/video2.mp4", alt: "Video de juegos infantiles" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Galer&iacute;a</h2>
        <p className="section-subtitle">
          Conoce algunos de nuestros trabajos realizados
        </p>
        <div className={styles.grid}>
          {media.map((item, i) => (
            <div key={i} className={styles.item}>
              {item.type === "video" ? (
                <video
                  src={item.src}
                  controls
                  className={styles.image}
                />
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={500}
                  height={350}
                  className={styles.image}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
