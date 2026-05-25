import styles from "./Videos.module.css";

const videos = [
  {
    title: "Proceso de fabricación",
    desc: "Conoce cómo fabricamos cada estructura con los más altos estándares de calidad.",
    embedId: "dQw4w9WgXcQ",
  },
  {
    title: "Proyectos realizados",
    desc: "Recorrido por algunos de nuestros proyectos de juegos infantiles más destacados.",
    embedId: "dQw4w9WgXcQ",
  },
  {
    title: "Testimonios",
    desc: "Clientes satisfechos comparten su experiencia trabajando con nosotros.",
    embedId: "dQw4w9WgXcQ",
  },
];

export default function Videos() {
  return (
    <section id="videos" className="section">
      <div className="container">
        <h2 className="section-title">Videos</h2>
        <p className="section-subtitle">
          Mira nuestros procesos, proyectos y la calidad de nuestro trabajo en
          acci&oacute;n
        </p>
        <div className={styles.grid}>
          {videos.map((v) => (
            <div key={v.title} className={styles.card}>
              <div className={styles.videoWrap}>
                <iframe
                  src={`https://www.youtube.com/embed/${v.embedId}`}
                  title={v.title}
                  className={styles.iframe}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className={styles.body}>
                <h3 className={styles.title}>{v.title}</h3>
                <p className={styles.desc}>{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
