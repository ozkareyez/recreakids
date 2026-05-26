"use client";

import { MessageCircle } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          &copy; {new Date().getFullYear()} Estructuras &amp; Juegos Infantiles.
          Todos los derechos reservados.
        </p>
        <div className={styles.links}>
          <a href="https://www.facebook.com/share/18YD15B2v9/" target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a href="https://www.instagram.com/recreakidsesctructuras/" target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a href="https://wa.me/573133396263" target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="WhatsApp">
            <MessageCircle size={22} />
          </a>
        </div>
      </div>
    </footer>
  );
}
