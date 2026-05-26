import { Ruler, Wrench, Truck, ShieldCheck } from "lucide-react";
import styles from "./Services.module.css";

const services = [
  {
    icon: Ruler,
    title: "Diseño",
    desc: "Creamos planos y diseños personalizados según tu espacio y necesidades específicas.",
  },
  {
    icon: Wrench,
    title: "Fabricación",
    desc: "Producimos cada pieza con materiales certificados y soldadura de alta calidad.",
  },
  {
    icon: Truck,
    title: "Instalación",
    desc: "Transportamos e instalamos todo el equipo en sitio, garantizando seguridad y acabado.",
  },
  {
    icon: ShieldCheck,
    title: "Garantía",
    desc: "Respaldo total en cada proyecto con garantía de fabricación y servicio postventa.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Diseño, fabricación e instalación en Cali</h2>
        <p className="section-subtitle">
          Te acompañamos en todo el proceso, desde la idea hasta la instalación
        </p>
        <div className={styles.grid}>
          {services.map((s, i) => (
            <div key={s.title} className={styles.card}>
              <span className={styles.step}>0{i + 1}</span>
              <div className={styles.iconWrap}>
                <s.icon size={32} />
              </div>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
