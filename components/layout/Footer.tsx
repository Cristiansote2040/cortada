import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-asado-brown text-white py-8 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex justify-center gap-6 mb-4">
          <Link href="/productos" className="hover:text-accent">Productos</Link>
          <Link href="/envios" className="hover:text-accent">Envíos</Link>
          <Link href="/contacto" className="hover:text-accent">Contacto</Link>
        </div>
        <p className="text-gray-400">© 2025 Argentino - Productos Argentinos. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}