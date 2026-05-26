"use client";

import { useState, useEffect } from "react";
import { X, Menu, MessageCircle } from "lucide-react";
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
          <div className={styles.drawerSocial}>
            <a href="https://www.facebook.com/share/18YD15B2v9/" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Facebook" onClick={() => setOpen(false)}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/recreakidsesctructuras/" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram" onClick={() => setOpen(false)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="https://wa.me/573133396263" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp" onClick={() => setOpen(false)}>
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
