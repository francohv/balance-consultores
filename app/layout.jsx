import "./globals.css";

export const metadata = {
  title: "Balance Consultores — Estudio contable",
  description:
    "Gestión contable clara para empresas que necesitan orden, previsión y respaldo profesional. Impuestos, contabilidad, sueldos y consultoría para PyMEs.",
  openGraph: {
    title: "Balance Consultores — Estudio contable",
    description:
      "Acompañamos a profesionales, PyMEs y empresas en la administración contable, fiscal y financiera de su negocio.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bc-paper font-sans text-bc-ink antialiased">
        {children}
      </body>
    </html>
  );
}
