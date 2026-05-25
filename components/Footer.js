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
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.link}>Facebook</a>
          <a href="https://www.instagram.com/recreakidsesctructuras/" target="_blank" rel="noopener noreferrer" className={styles.link}>Instagram</a>
          <a href="https://wa.me/573133396263" target="_blank" rel="noopener noreferrer" className={styles.link}>
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
