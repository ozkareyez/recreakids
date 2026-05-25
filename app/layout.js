import { Oswald, Nunito } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

export const metadata = {
  title: "Estructuras & Juegos Infantiles | Fábrica",
  description:
    "Fabricación de estructuras metálicas y juegos infantiles. Calidad y seguridad para espacios de recreación.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${oswald.variable} ${nunito.variable}`}>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
