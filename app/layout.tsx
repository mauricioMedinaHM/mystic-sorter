import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EL ESPÍRITU SANTO SELECCIONADOR - Selección Mágica de Equipos",
  description: "Una herramienta de selección aleatoria de equipos con estética medieval y arcana oscura",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

