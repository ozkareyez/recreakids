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
  title: "Fábrica de Parques Infantiles y Estructuras en Cali | Recreakids",
  description:
    "Somos fabricantes de juegos infantiles, estructuras metálicas y parques de recreación en Cali, Colombia. Cotiza tu proyecto para colegios, conjuntos residenciales o fincas. ¡Seguridad y calidad certificada!",
  keywords: [
    "parques infantiles Cali",
    "fábrica de juegos infantiles",
    "estructuras metálicas para juegos",
    "juegos modulares alta seguridad",
    "parques infantiles para colegios Cali",
    "fabricantes de parques infantiles Colombia",
    "estructuras de juegos para conjuntos cerrados",
    "Recreakids",
  ],
  openGraph: {
    title: "Fábrica de Parques Infantiles y Estructuras en Cali | Recreakids",
    description:
      "Somos fabricantes de juegos infantiles, estructuras metálicas y parques de recreación en Cali, Colombia. Cotiza tu proyecto.",
    url: "https://recreakids.vercel.app",
    siteName: "Recreakids",
    locale: "es_CO",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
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
