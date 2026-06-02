import Image from "next/image";
import styles from "./Gallery.module.css";

const media = [
  { type: "img", src: "/galeria/1.jpg", alt: "Estructura metálica para parque infantil instalada por Recreakids en colegio de Cali" },
  { type: "img", src: "/galeria/2.jpg", alt: "Juego modular de alta seguridad fabricado por Recreakids para conjunto cerrado en Cali" },
  { type: "img", src: "/galeria/3.jpg", alt: "Parque infantil con resbaladilla y columpios instalado en colegio de Cali" },
  { type: "img", src: "/galeria/4.jpg", alt: "Estructura recreativa metálica diseñada y fabricada en Cali por Recreakids" },
  { type: "img", src: "/galeria/5.jpeg", alt: "Área de juegos infantiles con estructuras modulares en conjunto residencial de Cali" },
  { type: "img", src: "/galeria/6.jpg", alt: "Juego infantil multicolor fabricado con acero certificado por Recreakids en Cali" },
  { type: "img", src: "/galeria/7.jpg", alt: "Estructura metálica para parque de juegos instalada en finca recreativa cerca a Cali" },
  { type: "img", src: "/galeria/9.jpeg", alt: "Espacio de recreación infantil con juegos modulares seguros en colegio de Cali" },
  { type: "img", src: "/galeria/10.jpeg", alt: "Estructura moderna para juegos infantiles fabricada por Recreakids en Cali" },
  { type: "img", src: "/galeria/11.jpeg", alt: "Juego para niños con torre y resbaladilla instalado en parque de Cali" },
  { type: "img", src: "/galeria/12.jpeg", alt: "Parque metálico infantil con pasamanos y columpios fabricado en Cali" },
  { type: "img", src: "/galeria/13.jpeg", alt: "Estructura infantil modular de alta seguridad para colegios en Cali" },
  { type: "img", src: "/galeria/14.jpeg", alt: "Área recreativa con juegos modulares metálicos instalada en conjunto cerrado de Cali" },
  { type: "img", src: "/galeria/15.jpg", alt: "Estructura infantil con diseño personalizado fabricada por Recreakids en Cali" },
  { type: "img", src: "/galeria/16.jpg", alt: "Área recreativa infantil con juegos de acero instalada en colegio de Cali" },
  { type: "video", src: "/galeria/video1.mp4", alt: "Video de estructura metálica para juegos infantiles fabricada por Recreakids" },
  { type: "video", src: "/galeria/video2.mp4", alt: "Video de juegos infantiles modulares instalados por Recreakids en Cali" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Proyectos fabricados en Cali</h2>
        <p className="section-subtitle">
          As&iacute; se ven nuestros parques infantiles y estructuras met&aacute;licas
          una vez instalados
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
