"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import styles from "./Contact.module.css";

const contactInfo = [
  { icon: Phone, label: "Teléfono", value: "57 3133396263" },
  { icon: Mail, label: "Email", value: "recreakidscontacto@gmail.com" },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "calle 73 23-25 cali-valle",
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lun - Vie: 8:00 - 18:00 | Sáb: 9:00 - 14:00",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { nombre, email, telefono, mensaje } = form;
    const whatsappMsg = encodeURIComponent(
      `Hola Recreakids, soy ${nombre}. Vi su página web y quiero cotizar un proyecto de juegos infantiles.\n\n*Teléfono:* ${telefono}\n*Email:* ${email}\n*Mensaje:* ${mensaje}`
    );
    const mailtoBody = encodeURIComponent(
      `Nombre: ${nombre}\nEmail: ${email}\nTeléfono: ${telefono}\nMensaje: ${mensaje}`
    );

    window.open(`https://wa.me/573133396263?text=${whatsappMsg}`, "_blank");
    window.location.href = `mailto:recreakidscontacto@gmail.com?subject=Contacto desde la web - ${nombre}&body=${mailtoBody}`;
  }

  return (
    <section id="contacto" className="section">
      <div className="container">
        <h2 className="section-title">Cotiza tu estructura de juegos en Cali</h2>
        <p className="section-subtitle">
          Cu&eacute;ntanos qu&eacute; necesitas y te enviamos una cotizaci&oacute;n
          sin compromiso en menos de 24 horas.
        </p>
        <div className={styles.grid}>
          <div className={styles.info}>
            {contactInfo.map((item) => (
              <div key={item.label} className={styles.infoItem}>
                <span className={styles.icon}><item.icon size={22} /></span>
                <div>
                  <strong className={styles.label}>{item.label}</strong>
                  <p className={styles.value}>{item.value}</p>
                </div>
              </div>
            ))}
            <div className={styles.map}>
              <iframe
                src="https://maps.google.com/maps?q=3.4906988,-76.4884747&z=15&output=embed"
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: 14 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Recreakids"
              />
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              className={styles.input}
              value={form.nombre}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              className={styles.input}
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="telefono"
              placeholder="Teléfono"
              className={styles.input}
              value={form.telefono}
              onChange={handleChange}
            />
            <textarea
              name="mensaje"
              placeholder="Mensaje"
              className={styles.textarea}
              rows={5}
              value={form.mensaje}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btn btn-primary">
              Cotizar mi proyecto
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
