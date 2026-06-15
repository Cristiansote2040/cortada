import type { Metadata } from "next";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Cortada | Productos Argentinos para tu Asado",
  description: "Tu tienda de productos 100% argentinos. Carnes, embutidos, quesos, vinos, empanadas y más. Envíos a todo el país. Desde 1995.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Bebas+Neue&family=Pacifico&family=Yellowtail&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#121212]">
        <TopBar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}