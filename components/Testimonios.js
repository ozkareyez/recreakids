import styles from "./Testimonios.module.css";

const testimonios = [
  {
    texto: "Instalaron los juegos en nuestro colegio en tiempo récord. Los niños están fascinados y los profesores tranquilos sabiendo que todo cumple con las normas de seguridad.",
    autor: "Colegio Los Álamos",
    lugar: "Cali",
  },
  {
    texto: "Buscábamos una fábrica de parques infantiles en Cali que nos ofreciera estructuras modulares de alta seguridad. Recreakids superó nuestras expectativas en diseño y calidad.",
    autor: "Conjunto Residencial Bosques del Valle",
    lugar: "Cali",
  },
  {
    texto: "El mantenimiento que le hicieron a nuestros juegos infantiles quedó impecable. Soldadura, pintura y fijaciones como nuevos. Totalmente recomendados.",
    autor: "Finca Recreativa El Encanto",
    lugar: "Jamundí",
  },
  {
    texto: "Nos diseñaron una estructura personalizada para el parque de la urbanización. Quedó hermosa y los niños no paran de jugar. Excelente servicio postventa.",
    autor: "Urbanización Altos de la Fuente",
    lugar: "Palmira",
  },
];

export default function Testimonios() {
  return (
    <section className="section" id="testimonios">
      <div className="container">
        <h2 className="section-title">Lo que dicen nuestros clientes en Cali</h2>
        <p className="section-subtitle">
          Reseñas reales de colegios, conjuntos cerrados y fincas que confiaron
          en nosotros
        </p>
        <div className={styles.grid}>
          {testimonios.map((t) => (
            <article key={t.autor} className={styles.card}>
              <svg
                className={styles.quote}
                viewBox="0 0 24 24"
                fill="currentColor"
                width="32"
                height="32"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>
              <p className={styles.texto}>“{t.texto}”</p>
              <div className={styles.author}>
                <strong className={styles.nombre}>{t.autor}</strong>
                <span className={styles.lugar}>{t.lugar}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
