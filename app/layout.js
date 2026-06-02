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

const siteUrl = "https://recreakids.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fábrica de Parques Infantiles y Estructuras en Cali | Recreakids",
  description:
    "Fabricantes de juegos infantiles y estructuras metálicas en Cali, Colombia. Más de 500 proyectos instalados en colegios, conjuntos residenciales y fincas. Normas NTC, acero certificado y 15 años de experiencia.",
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
      "Fabricantes de juegos infantiles y estructuras metálicas en Cali. Más de 500 proyectos instalados en colegios, conjuntos y fincas. Normas NTC y acero certificado.",
    url: siteUrl,
    siteName: "Recreakids",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Recreakids - Fábrica de parques infantiles en Cali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fábrica de Parques Infantiles y Estructuras en Cali | Recreakids",
    description:
      "Fabricantes de juegos infantiles y estructuras metálicas en Cali. Más de 500 proyectos instalados con normas NTC y acero certificado.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: "Recreakids",
      url: siteUrl,
      image: `${siteUrl}/logo.png`,
      telephone: "+57 3133396263",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cali",
        addressRegion: "Valle del Cauca",
        addressCountry: "CO",
      },
      priceRange: "$$",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "08:00",
          closes: "13:00",
        },
      ],
      areaServed: [
        { "@type": "City", name: "Cali" },
        { "@type": "State", name: "Valle del Cauca" },
        { "@type": "Country", name: "Colombia" },
      ],
      description:
        "Fabricantes de juegos infantiles y estructuras metálicas en Cali, Colombia. Más de 500 proyectos instalados con normas de seguridad NTC.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Productos y servicios",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Diseño de parques infantiles" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Fabricación de estructuras metálicas" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Instalación de juegos modulares" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Mantenimiento de parques infantiles" },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Hacen mantenimiento de parques infantiles en Cali?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí, ofrecemos servicio de mantenimiento preventivo y correctivo para parques infantiles, estructuras metálicas y juegos en Cali y todo el Valle del Cauca. Revisamos soldadura, pintura, fijaciones y estado general para garantizar la seguridad de los niños.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué normas de seguridad cumplen sus juegos infantiles?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Todos nuestros juegos modulares se fabrican bajo normas técnicas colombianas NTC e internacionales. Usamos acero estructural certificado, pintura electrostática libre de plomo y diseños con bordes redondeados y alturas controladas para máxima seguridad.",
          },
        },
        {
          "@type": "Question",
          name: "¿Hasta dónde cubren la instalación?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Instalamos en toda Colombia con cobertura prioritaria en Cali, Jamundí, Palmira, Yumbo y el eje cafetero. Para proyectos fuera de esta zona, evaluamos la logística y te damos una cotización sin compromiso.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuánto tiempo toma fabricar e instalar un parque infantil?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Dependiendo de la complejidad, un proyecto típico toma entre 2 y 4 semanas desde la aprobación del diseño hasta la instalación completa. Proyectos modulares más sencillos pueden estar listos en menos de 10 días hábiles.",
          },
        },
        {
          "@type": "Question",
          name: "¿Hacen diseños personalizados para conjuntos cerrados o colegios?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí, ese es nuestro fuerte. Diseñamos estructuras de juegos a la medida del espacio disponible, con los colores y módulos que el cliente necesite. Incluimos zonas de sombra, pisos en caucho y mobiliario complementario si se requiere.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${oswald.variable} ${nunito.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <WhatsAppButton />
      </body>
    </html>
  );
}
