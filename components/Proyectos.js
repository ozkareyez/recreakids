import Image from "next/image";
import styles from "./Proyectos.module.css";

const proyectos = [
  {
    titulo: "Parque infantil para conjunto residencial",
    descripcion:
      "Diseño y fabricación de juegos modulares con torre, resbaladilla y columpios para las áreas comunes del conjunto. Estructura metálica con pintura electrostática y pisos en caucho.",
    cliente: "Conjunto Residencial Bosques del Valle",
    lugar: "Cali",
    img: "/galeria/3.jpg",
    whatsapp:
      "Hola Recreakids, vi el proyecto de Bosques del Valle y quiero cotizar un parque infantil similar para mi conjunto.",
  },
  {
    titulo: "Estructura multijuego para colegio",
    descripcion:
      "Juego modular infantil con pasamanos, escaleras y tobogán doble instalado en el patio principal del colegio. Diseñado para niños de 2 a 12 años con alturas controladas.",
    cliente: "Colegio Los Álamos",
    lugar: "Cali",
    img: "/galeria/6.jpg",
    whatsapp:
      "Hola Recreakids, vi el proyecto del Colegio Los Álamos y quiero cotizar una estructura multijuego para mi institución.",
  },
  {
    titulo: "Diseño personalizado para finca recreativa",
    descripcion:
      "Proyecto a medida con zona de juegos infantil, pérgola metálica y mobiliario complementario. Diseño único en colores personalizados según los requisitos del cliente.",
    cliente: "Finca Recreativa El Encanto",
    lugar: "Jamundí",
    img: "/galeria/13.jpeg",
    whatsapp:
      "Hola Recreakids, vi el proyecto de la Finca El Encanto y quiero cotizar un diseño personalizado para mi finca.",
  },
];

export default function Proyectos() {
  return (
    <section className="section section-alt" id="proyectos">
      <div className="container">
        <h2 className="section-title">
          Proyectos realizados en Cali y la regi&oacute;n
        </h2>
        <p className="section-subtitle">
          Conoce algunos de los parques infantiles y estructuras que hemos
          fabricado e instalado
        </p>
        <div className={styles.grid}>
          {proyectos.map((p) => (
            <article key={p.titulo} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={p.img}
                  alt={`${p.titulo} instalado por Recreakids en ${p.lugar}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={styles.image}
                />
              </div>
              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{p.titulo}</h3>
                <p className={styles.meta}>
                  {p.cliente} &mdash; {p.lugar}
                </p>
                <p className={styles.desc}>{p.descripcion}</p>
                <a
                  href={`https://wa.me/573133396263?text=${encodeURIComponent(p.whatsapp)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Cotizar proyecto similar
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
