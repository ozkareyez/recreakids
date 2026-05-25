"use client";

import { useState, useEffect } from "react";
import { X, Menu } from "lucide-react";
import styles from "./Navbar.module.css";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#productos", label: "Productos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <nav className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" className={styles.logo}>
          <img
            src="/logo.png"
            alt="Logo"
            className={styles.logoImg}
          />
          <span className={styles.logoText}>
            <strong>Estructuras </strong> &amp; Juegos
          </span>
        </a>

        <button
          className={styles.hamburger}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        <div
          className={`${styles.overlay} ${open ? styles.overlayVisible : ""}`}
          onClick={() => setOpen(false)}
        />

        <div className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}>
          <ul className={styles.links}>
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={styles.link}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
