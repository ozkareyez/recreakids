import { Ruler, Wrench, Truck, ShieldCheck } from "lucide-react";
import styles from "./Services.module.css";

const services = [
  {
    icon: Ruler,
    title: "Diseño",
    desc: "Te entregamos los planos antes de fabricar. Ves exactamente cómo quedará tu parque antes de que empecemos.",
  },
  {
    icon: Wrench,
    title: "Fabricación",
    desc: "Cada pieza se produce con acero estructural certificado y pintura electrostática libre de plomo. Sin atajos.",
  },
  {
    icon: Truck,
    title: "Instalación",
    desc: "Llegamos, instalamos y dejamos todo funcionando. Tú no tienes que preocuparte por nada.",
  },
  {
    icon: ShieldCheck,
    title: "Garantía",
    desc: "Si algo no queda bien, lo arreglamos. Respaldamos cada proyecto con garantía de fabricación y servicio postventa.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Diseño, fabricación e instalación en Cali</h2>
        <p className="section-subtitle">
          Desde la primera idea hasta el &uacute;ltimo tornillo &mdash; te
          acompañamos en cada paso para que tu proyecto quede como lo imaginaste.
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
