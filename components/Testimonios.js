import styles from "./Testimonios.module.css";

const testimonios = [
  {
    texto: "Instalaron los juegos en tiempo récord. Los niños no paran de jugar y los profesores tranquilos porque todo cumple normas de seguridad.",
    autor: "Colegio Los Álamos",
    lugar: "Cali",
  },
  {
    texto: "Buscábamos un fabricante de parques infantiles en Cali con estructuras modulares seguras. Recreakids nos dio más de lo que esperábamos en diseño y calidad.",
    autor: "Conjunto Residencial Bosques del Valle",
    lugar: "Cali",
  },
  {
    texto: "El mantenimiento quedó impecable. Soldadura, pintura y fijaciones quedaron como nuevos. Los recomiendo sin reserva.",
    autor: "Finca Recreativa El Encanto",
    lugar: "Jamundí",
  },
  {
    texto: "Diseñaron una estructura personalizada para nuestra urbanización. Quedó hermosa y los niños no paran de jugar. El servicio postventa, excelente.",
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
          Esto es lo que dicen colegios, conjuntos residenciales y fincas que ya
          trabajaron con nosotros.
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
