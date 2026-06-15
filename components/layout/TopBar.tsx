"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/#menu-section", label: "Menu" },
  { href: "/#promo-section", label: "Promociones" },
  { href: "/#horarios-section", label: "Horarios" },
  { href: "/#redes-section", label: "Redes" },
];

export default function TopBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header
        className="sticky top-0 z-50 shadow-lg border-b border-[#2a1a12]"
        style={{
          backgroundImage: "linear-gradient(rgba(21, 13, 9, 0.36), rgba(21, 13, 9, 0.36)), url('https://png.pngtree.com/thumb_back/fw800/background/20220514/pngtree-dark-wood-seamless-background-texture-textured-abstract-along-photo-photo-image_30343618.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center h-16 md:h-[74px] py-2">
            <nav className="hidden md:flex items-center gap-7 lg:gap-10">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative isolate font-medium group px-2 py-1 rounded-md overflow-visible"
                  style={{
                    fontFamily: "'Indie Flower', cursive",
                    color: "#f8ecdc",
                    textShadow: "0 1px 3px rgba(0,0,0,0.65)",
                    fontSize: "1.35rem",
                    animation: `navWarmGlow 10s ease-in-out ${index * 2}s infinite`,
                  }}
                >
                  <span
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-14 h-20 w-16 rounded-full"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(255,245,224,0.28) 0%, rgba(255,228,170,0.16) 45%, rgba(255,228,170,0) 100%)",
                      filter: "blur(1px)",
                      animation: `navTopDownBeam 10s ease-in-out ${index * 2}s infinite`,
                    }}
                  />
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute z-10 -bottom-1 left-0 w-0 h-0.5 bg-[#f9cf7a] group-hover:w-full transition-all duration-300 rounded-full" />
                  <span className="absolute z-0 inset-0 rounded-md bg-[#f9cf7a]/0 group-hover:bg-[#f9cf7a]/10 transition-colors duration-300" />
                </Link>
              ))}
            </nav>

            <button
              className="md:hidden p-2 text-[#f8ecdc] hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden px-4 pb-3">
            <div className="rounded-lg bg-black/30 border border-[#f9cf7a]/20 p-3 flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[#f8ecdc] px-2 py-1 rounded-md hover:bg-white/10"
                  style={{
                    fontFamily: "'Indie Flower', cursive",
                    fontSize: "1.2rem",
                    animation: `navWarmGlow 10s ease-in-out ${index * 2}s infinite`,
                  }}
                >
                  <span
                    className="pointer-events-none absolute inset-0 rounded-md"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(255,242,212,0) 0%, rgba(255,242,212,0.3) 48%, rgba(255,242,212,0) 100%)",
                      animation: `navTopDownBeam 5.2s ease-in-out ${index * 0.9}s infinite`,
                    }}
                  />
                  <span className="relative z-10">{link.label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

      </header>
    </>
  );
}
