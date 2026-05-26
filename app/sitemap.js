const sections = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "productos", label: "Productos" },
  { id: "servicios", label: "Servicios" },
  { id: "galeria", label: "Galeria" },
  { id: "faq", label: "Preguntas-Frecuentes" },
  { id: "contacto", label: "Contacto" },
];

export default function sitemap() {
  const baseUrl = "https://recreakids.vercel.app";

  const entries = sections.map((s) => ({
    url: `${baseUrl}/#${s.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: s.id === "inicio" ? 1.0 : 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...entries,
  ];
}
