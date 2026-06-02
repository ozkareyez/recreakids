import styles from "./Faq.module.css";

const faqs = [
  {
    q: "¿Hacen mantenimiento de parques infantiles en Cali?",
    a: "Sí, ofrecemos servicio de mantenimiento preventivo y correctivo para parques infantiles, estructuras metálicas y juegos en Cali y todo el Valle del Cauca. Revisamos soldadura, pintura, fijaciones y estado general para garantizar la seguridad de los niños.",
  },
  {
    q: "¿Qué normas de seguridad cumplen sus juegos infantiles?",
    a: "Todos nuestros juegos modulares se fabrican bajo normas técnicas colombianas NTC e internacionales. Usamos acero estructural certificado, pintura electrostática libre de plomo y diseños con bordes redondeados y alturas controladas para máxima seguridad.",
  },
  {
    q: "¿Hasta dónde cubren la instalación?",
    a: "Instalamos en toda Colombia con cobertura prioritaria en Cali, Jamundí, Palmira, Yumbo y el eje cafetero. Para proyectos fuera de esta zona, evaluamos la logística y te damos una cotización sin compromiso.",
  },
  {
    q: "¿Cuánto tiempo toma fabricar e instalar un parque infantil?",
    a: "Dependiendo de la complejidad, un proyecto típico toma entre 2 y 4 semanas desde la aprobación del diseño hasta la instalación completa. Proyectos modulares más sencillos pueden estar listos en menos de 10 días hábiles.",
  },
  {
    q: "¿Hacen diseños personalizados para conjuntos cerrados o colegios?",
    a: "Sí, ese es nuestro fuerte. Diseñamos estructuras de juegos a la medida del espacio disponible, con los colores y módulos que el cliente necesite. Incluimos zonas de sombra, pisos en caucho y mobiliario complementario si se requiere.",
  },
];

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container">
        <h2 className="section-title">
          Preguntas frecuentes sobre parques infantiles en Cali
        </h2>
        <p className="section-subtitle">
          Todo lo que necesitas saber sobre mantenimiento, seguridad, instalación
          y diseños personalizados.
        </p>
        <div className={styles.grid}>
          {faqs.map((item) => (
            <article key={item.q} className={styles.card}>
              <h3 className={styles.question}>{item.q}</h3>
              <p className={styles.answer}>{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
