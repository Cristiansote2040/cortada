"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const whatsAppNumber = "5491112345678";

const chalkItems = [
  { text: ["C","O","R","T","A","D","A"], style: "text-5xl md:text-7xl font-bold", delay: "0ms", anim: "titleSpin" },
  { text: ["~"," ","d","e","s","d","e"," ","1","9","9","5"," ","~"], style: "text-xl md:text-2xl italic", delay: "1500ms", anim: "letterSlideIn" },
  { text: ["C","A","R","N","E"," ","A","R","G","E","N","T","I","N","A"], style: "text-3xl md:text-4xl tracking-[0.3em]", delay: "3000ms", anim: "letterSlideIn" },
  { text: ["▬","▬","▬","▬","▬","▬","▬","▬","▬","▬","▬"], style: "text-2xl", delay: "4500ms", anim: "titleSpin" },
  { text: ["P","r","o","d","u","c","t","o","s"," ","d","e","l"," ","c","a","m","p","o"], style: "text-lg md:text-xl", delay: "6000ms", anim: "letterSlideIn" },
  { text: ["a"," ","t","u"," ","m","e","s","a"], style: "text-lg md:text-xl", delay: "7500ms", anim: "letterSlideIn" },
];

const decorations = [
  { char: "🍖", position: "top-12 left-8", delay: "400ms" },
  { char: "🍷", position: "top-20 right-12", delay: "800ms" },
  { char: "🥩", position: "bottom-16 left-16", delay: "1200ms" },
  { char: "🧀", position: "bottom-20 right-20", delay: "600ms" },
];

const products = [
  {
    name: "Asado de Bondiola Premium",
    price: 12500,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80",
    category: "Carnes"
  },
  {
    name: "Matambre a la Pizza",
    price: 8900,
    image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80",
    category: "Carnes"
  },
  {
    name: "Chorizo Criollo x6",
    price: 4500,
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80",
    category: "Embutidos"
  },
  {
    name: "Morcilla x4",
    price: 3200,
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80",
    category: "Embutidos"
  },
  {
    name: "Provola Fundida",
    price: 2800,
    image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400&q=80",
    category: "Quesos"
  },
  {
    name: "Vino Malbec Reserva",
    price: 15600,
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80",
    category: "Vinos"
  },
  {
    name: "Empanadas de Carne x12",
    price: 6800,
    image: "https://images.unsplash.com/photo-1604467794349-0b74285de7e7?w=400&q=80",
    category: "Empanadas"
  },
  {
    name: "Dulce de Leche Artesanal",
    price: 2200,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80",
    category: "Dulces"
  },
];

const promoImages = [
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80", alt: "Promo carnes premium" },
  { src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=80", alt: "Promo vinos reserva" },
  { src: "https://images.unsplash.com/photo-1604467794349-0b74285de7e7?w=1200&q=80", alt: "Promo empanadas artesanales" },
  { src: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=1200&q=80", alt: "Promo quesos especiales" },
];


export default function Home() {
  const [mounted, setMounted] = useState(true);
  const [menuVisible, setMenuVisible] = useState(false);
  const [reserveVisible, setReserveVisible] = useState(false);
  const [activeReserveCard, setActiveReserveCard] = useState(0);

  const reserveCards = [
    {
      title: "Asado Clasico",
      text: "Seleccion de cortes tradicionales, picada inicial y maridaje para reunion familiar.",
      image: "https://images.unsplash.com/photo-1558030006-450675393462?w=1200&q=80",
    },
    {
      title: "Parrilla Premium",
      text: "Menu gourmet con cortes premium, guarniciones especiales y final dulce artesanal.",
      image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1200&q=80",
    },
    {
      title: "Evento Personalizado",
      text: "Armamos tu asado a medida segun cantidad de personas, estilo y presupuesto.",
      image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=1200&q=80",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMenuVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    const element = document.getElementById("menu-section");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  useEffect(() => {
    const reserveObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReserveVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const reserveElement = document.getElementById("reserve-section");
    if (reserveElement) {
      reserveObserver.observe(reserveElement);
    }

    return () => {
      if (reserveElement) {
        reserveObserver.unobserve(reserveElement);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#121212]">
      {/* Chalk Board Welcome */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        
        {/* Argentine Flags on Top Corners - Static */}
        <div className="absolute top-3 left-0 w-full flex justify-between px-10 z-20">
          {/* Left Flag */}
          <div className="flex items-center gap-3 opacity-80">
            <div className="flex flex-col gap-1">
              <div className="w-16 h-1 bg-[#74ACDF] rounded" />
              <div className="w-16 h-1 bg-white rounded" />
              <div className="w-16 h-1 bg-[#74ACDF] rounded" />
            </div>
          </div>
          {/* Right Flag */}
          <div className="flex items-center gap-3 opacity-80">
            <div className="flex flex-col gap-1">
              <div className="w-16 h-1 bg-[#74ACDF] rounded" />
              <div className="w-16 h-1 bg-white rounded" />
              <div className="w-16 h-1 bg-[#74ACDF] rounded" />
            </div>
          </div>
        </div>

        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/istockphoto-2153739465-640_adpp_is.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 z-[1]" />

        {/* Main Content */}
        <div className="relative z-10 text-center px-4 py-8 md:py-10 w-full max-w-2xl">
          <div className="mb-3 flex justify-center">
            <div className="rounded-full border-4 border-[#f7d48e] p-1 bg-[#1b1b1b]/80 shadow-[0_0_25px_rgba(247,212,142,0.45)]">
              <img
                src="https://img.magnific.com/vector-gratis/plantilla-logotipo-barbacoa-detallada_23-2149005964.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Logo parrilla"
                className="w-44 h-44 md:w-56 md:h-56 rounded-full object-cover border-2 border-[#2a1a0f]"
              />
            </div>
          </div>
          
          {/* Content */}
          {chalkItems.map((item, lineIndex) => (
            <p
              key={lineIndex}
              className={`${item.style} text-white mb-4 flex justify-center flex-wrap`}
              style={{
                fontFamily: lineIndex === 0 ? "'Alfa Slab One', serif" : "'Yellowtail', cursive",
              }}
            >
              {item.text.map((letter, letterIndex) => (
                <span
                  key={letterIndex}
                  className="inline-block"
                  style={{
                    fontFamily: lineIndex === 0 
                      ? "'Pacifico', cursive" 
                      : "'Yellowtail', cursive",
                    animation: `${item.anim === 'titleSpin' ? 'titleSpin' : 'letterSlideIn'} 1.5s ease-out forwards, glowPulseBrown 3s ease-in-out ${parseInt(item.delay) + 2000}ms infinite`,
                    animationDelay: `${parseInt(item.delay) + letterIndex * 100}ms`,
                    textShadow: "0 0 20px rgba(250,208,44,0.3), 3px 3px 6px rgba(0,0,0,0.9)",
                    fontSize: lineIndex === 0 ? 'inherit' : 'inherit',
                  }}
                >
                  {letter}
                </span>
              ))}
            </p>
          ))}

          {/* CTA Button - Enter spinning, then stay normal */}
          <div 
            className="mt-6 inline-block"
            style={{
              animation: 'btnSpinEnter 1.5s ease-out 9s forwards',
              opacity: 0,
              transformOrigin: 'center',
            }}
          >
            <Link
              href="/productos"
              className="inline-block px-6 py-2.5 bg-[#FAD02C] text-[#121212] text-base font-bold rounded-lg hover:scale-105 hover:shadow-[0_0_20px_rgba(250,208,44,0.5)] transition-all duration-300"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
              }}
            >
              VER PRODUCTOS →
            </Link>
          </div>
        </div>
      </section>

      <section id="promo-section" className="relative bg-[#151515] border-y border-[#2c2c2c] overflow-hidden">
        <div className="max-w-7xl mx-auto px-0 py-3 md:py-4">
          <div className="px-4 md:px-6 mb-2">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1 sm:gap-3">
              <h2
                className="text-2xl md:text-3xl text-[#f8e4b0] leading-none uppercase tracking-[0.08em]"
                style={{
                  fontFamily: "'Alfa Slab One', serif",
                  textShadow: "0 2px 0 rgba(0,0,0,0.5), 0 0 16px rgba(247,212,142,0.25)",
                }}
              >
                Promociones Especiales de la Semana
              </h2>
              <span
                className="text-[10px] md:text-sm text-[#f0c879] uppercase tracking-[0.16em]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                Ofertas limitadas
              </span>
            </div>
            <p
              className="mt-1 text-[10px] md:text-sm text-[#d8c6a0] tracking-[0.08em] uppercase"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Cortes seleccionados, combos parrilleros y precios unicos para que aproveches ahora
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 rounded-none overflow-hidden">
            {promoImages.map((promo, index) => (
              <div
                key={promo.alt}
                className="relative aspect-[16/9] md:aspect-[5/4] group border border-[#242424] spotlight-hover"
                style={{
                  animation: `promoMedalIn 700ms cubic-bezier(0.2, 0.9, 0.24, 1.18) ${index * 120}ms both`,
                }}
              >
                <img
                  src={promo.src}
                  alt={promo.alt}
                  className="w-full h-full object-cover saturate-110 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                <div
                  className="pointer-events-none absolute -inset-6 opacity-0"
                  style={{
                    animation: `promoShine 850ms ease-out ${index * 240 + 220}ms both`,
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.65), rgba(255,255,255,0.12) 40%, rgba(255,255,255,0) 72%)",
                  }}
                />
                <div className="absolute bottom-2 left-2 bg-[#f7d48e] text-[#2b1c0e] text-[10px] md:text-xs px-2 py-1 font-bold uppercase tracking-wider rounded-sm shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
                  Promo {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid - Redesigned with Parchment Paper and Scroll Animations */}
      <section 
        id="menu-section"
        className="relative py-24 px-4 md:px-8 overflow-hidden min-h-screen flex items-center justify-center"
        style={{ 
          backgroundColor: "#5f3f29",
          backgroundImage: "url('/Assets/Gemini_Generated_Image_y050y1y050y1y050.png')",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        {/* Dark elegant overlay for contrast and depth */}
        <div className="absolute inset-0 bg-black/25 z-0" />

        {/* Restaurant table props */}
        <div className="pointer-events-none absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-[5] hidden md:flex flex-col items-center gap-4 opacity-70">
          <span className="text-4xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">🥄</span>
          <span className="text-4xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">🍴</span>
        </div>
        <div className="pointer-events-none absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-[5] hidden md:flex flex-col items-center gap-4 opacity-70">
          <span className="text-4xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">🍷</span>
          <span className="text-4xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">🍽️</span>
        </div>

        <div 
          className={`relative z-10 w-full max-w-5xl mx-auto transform transition-all duration-700 ease-out ${
            menuVisible 
              ? "translate-y-0 opacity-100 scale-100" 
              : "translate-y-[-40px] opacity-0 scale-[0.99]"
          }`}
        >
          {/* Custom Parchment Paper Container */}
          <div
            className="text-[#2d1d0f] rounded-2xl p-5 md:p-10 shadow-[0_22px_48px_rgba(0,0,0,0.45),_inset_0_0_38px_rgba(139,94,26,0.12)] border-2 border-[#3e2712]/80 relative overflow-hidden"
            style={{
              backgroundImage:
                "url('https://thumbs.dreamstime.com/b/fondo-anaranjado-del-papel-viejo-grunge-amarillo-%C3%A1spero-cru-129479626.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-[#f4e4c3]/72 pointer-events-none" />
            
            {/* Elegant double-inner border */}
            <div className="absolute inset-3 border border-[#3e2712]/15 rounded-2xl pointer-events-none" />
            <div className="absolute inset-4 border-2 border-dashed border-[#3e2712]/10 rounded-2xl pointer-events-none" />

            {/* Premium Metallic Menu Header Band */}
            <div className="relative mb-12 -mx-6 md:-mx-12 z-10">
              <div className="bg-gradient-to-r from-zinc-800 via-zinc-900 to-zinc-800 py-5 px-8 border-y-4 border-[#c5a880] shadow-xl flex items-center justify-center gap-6 relative">
                {/* Silver ornamental lines */}
                <div className="absolute left-6 right-6 top-1 border-t border-zinc-500/20" />
                <div className="absolute left-6 right-6 bottom-1 border-b border-zinc-500/20" />
                
                <span className="text-zinc-500 font-serif text-lg tracking-widest hidden sm:inline">✦ ────────</span>
                <h2 
                  className="text-4xl md:text-5xl font-normal text-[#fcf8f2] tracking-widest text-center uppercase" 
                  style={{ 
                    fontFamily: "'Yellowtail', cursive", 
                    textShadow: "0 2px 4px rgba(0,0,0,0.8)",
                    letterSpacing: "0.15em"
                  }}
                >
                  NUESTRO MENÚ
                </h2>
                <span className="text-zinc-500 font-serif text-lg tracking-widest hidden sm:inline">──────── ✦</span>
              </div>
            </div>

            <div className="text-center mb-10 relative z-10">
              <h3 className="text-2xl md:text-3xl font-extrabold text-[#3e2712] tracking-wide mb-1" style={{ fontFamily: "'Alfa Slab One', serif" }}>
                NUESTRO MENÚ
              </h3>
              <p className="text-lg text-[#634832] font-semibold" style={{ fontFamily: "'Yellowtail', cursive" }}>
                Las especialidades de la casa a tu mesa
              </p>
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#3e2712]/30 to-transparent mx-auto mt-3" />
            </div>

            {/* E-commerce Style Product Grid Inside Parchment */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
              {products.map((product, index) => {
                const delay = 120 + index * 45;
                return (
                  <div 
                    key={index} 
                    className={`bg-gradient-to-r from-[#f6ecd6] via-[#efe0be] to-[#e5d0a6] rounded-xl overflow-hidden shadow-[0_6px_16px_rgba(52,28,10,0.2)] border border-[#7a542f]/25 group transition-all duration-400 transform hover:-translate-y-0.5 flex flex-row items-stretch spotlight-hover ${
                      menuVisible 
                        ? "opacity-100 translate-y-0" 
                        : "opacity-0 translate-y-8"
                    }`}
                    style={{ 
                      transitionDelay: menuVisible ? `${delay}ms` : "0ms"
                    }}
                  >
                    {/* Product Image */}
                    <div className="w-[34%] min-w-[120px] relative overflow-hidden bg-[#3e2712]/10 border-r border-[#7a542f]/25">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 bg-[#3e2712]/90 text-[#faf6ee] text-[9px] px-2 py-0.5 rounded-sm font-bold tracking-wider">
                        {product.category}
                      </span>
                    </div>

                    {/* Product Content */}
                    <div className="p-4 flex-grow flex flex-col justify-between relative">
                      <div className="absolute left-0 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#8b5e34]/10 via-[#8b5e34]/35 to-[#8b5e34]/10" />
                      <div>
                        <h4 
                          className="font-bold text-[#2d1d0f] text-base md:text-lg leading-tight pr-2" 
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          {product.name}
                        </h4>
                        <p 
                          className="mt-2 text-[#633b15] font-extrabold text-lg"
                          style={{ fontFamily: "'Alfa Slab One', serif" }}
                        >
                          ${product.price.toLocaleString("es-AR")}
                        </p>
                      </div>

                      {/* Buy Button */}
                      <a
                        href={`https://wa.me/${whatsAppNumber}?text=Hola!%20Quiero%20comprar:%20${encodeURIComponent(product.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 w-full bg-[#3e2712] hover:bg-[#5c3e21] text-[#faf6ee] py-2 rounded-md font-bold text-[11px] text-center transition-colors shadow-sm flex items-center justify-center gap-1.5 tracking-wider"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.104 1.016-1.104 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                        </svg>
                        COMPRAR
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="reserve-section"
        className="relative py-8 md:py-10 px-4 overflow-hidden"
        style={{
          backgroundImage: "url('/Assets/hombre-asado.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/40 to-black/25" />
        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-3 gap-8 items-start">
          <div className={`text-white transition-all duration-700 w-full lg:col-span-2 lg:max-w-4xl text-left ${reserveVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h2 className="text-2xl md:text-3xl font-bold leading-tight text-left" style={{ fontFamily: "'Alfa Slab One', serif" }}>
              RESERVA TU ASADO PERSONALIZADO
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#f2dfbe] text-left" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
              Elegi experiencia, estilo y cantidad. Nosotros te preparamos una propuesta pensada para tu mesa.
            </p>
            <a
              href={`https://wa.me/${whatsAppNumber}?text=Hola!%20Quiero%20reservar%20un%20asado%20personalizado`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block bg-[#f7d48e] hover:bg-[#ffd98a] text-[#1d1309] px-5 py-2 rounded-lg font-bold text-base transition spotlight-hover"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              QUIERO MI RESERVA
            </a>

            <div className="mt-4 relative h-[170px] sm:h-[190px] md:h-[220px] w-full sm:w-[92%] md:w-[82%] lg:w-[74%] rounded-lg overflow-hidden border border-[#f7d48e]/30 shadow-[0_8px_26px_rgba(0,0,0,0.4)] spotlight-hover">
              <img
                key={activeReserveCard}
                src={reserveCards[activeReserveCard].image}
                alt={reserveCards[activeReserveCard].title}
                className="w-full h-full object-cover animate-[promoMedalIn_700ms_ease-out]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-2 left-2 right-2 text-left">
                <h3 className="text-[#f8e4b0] text-lg md:text-xl text-left" style={{ fontFamily: "'Alfa Slab One', serif" }}>
                  {reserveCards[activeReserveCard].title}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-3 w-full sm:w-[92%] md:w-[82%] lg:w-[74%]">
              {reserveCards.map((card, index) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setActiveReserveCard(index)}
                   className={`text-left rounded-lg border p-2.5 min-h-[92px] transition spotlight-hover ${
                    activeReserveCard === index
                      ? "bg-[#f7d48e] text-[#2b1c0e] border-[#f7d48e] shadow-[0_6px_20px_rgba(247,212,142,0.3)]"
                      : "bg-black/45 text-[#f0e2c7] border-[#f7d48e]/30 hover:bg-black/55"
                  }`}
                >
                  <p className="text-base leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>{card.title}</p>
                  <p className="mt-1 text-[11px] leading-snug">{card.text}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="hidden lg:block" />
        </div>
      </section>

      <section id="redes-section" className="py-12 md:py-14 px-4 bg-gradient-to-b from-[#130d09] via-[#1a120d] to-[#110c08] border-y border-[#3b2a1b]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-7 md:mb-8">
            <h2 className="text-2xl md:text-4xl text-[#f7d48e]" style={{ fontFamily: "'Alfa Slab One', serif" }}>
              SEGUINOS EN REDES
            </h2>
            <p className="mt-2 text-[#e8d3af] text-sm md:text-lg" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.06em" }}>
              Recetas, fuegos, asado real y novedades de la casa
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-5 items-start">
            <div className="lg:col-span-2 space-y-4">
              <div className="max-w-[420px] mx-auto rounded-xl overflow-hidden border border-[#f7d48e]/30 shadow-[0_12px_28px_rgba(0,0,0,0.45)] bg-black">
                <div className="aspect-video w-full">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/x9cxH1AJIzA"
                    title="Asado video 1"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden border border-[#f7d48e]/30 shadow-[0_12px_28px_rgba(0,0,0,0.45)] bg-black">
                  <div className="aspect-video w-full">
                    <iframe
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/8MyC8gXhUlc"
                      title="Asado video 2"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden border border-[#f7d48e]/30 shadow-[0_12px_28px_rgba(0,0,0,0.45)] bg-black">
                  <div className="aspect-video w-full">
                    <iframe
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/ejZVqp7U83g"
                      title="Asado video 3"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#f7d48e]/30 bg-gradient-to-b from-[#21150d] to-[#1a120c] p-4 md:p-5 shadow-[0_12px_30px_rgba(0,0,0,0.4)] flex flex-col justify-between">
              <div>
                <h3 className="text-xl text-[#f7d48e]" style={{ fontFamily: "'Alfa Slab One', serif" }}>
                  Nuestras cuentas
                </h3>
                <p className="mt-2 text-[#d9c5a2]" style={{ fontFamily: "'Yellowtail', cursive" }}>
                  Mira contenido diario y promos especiales.
                </p>
                <img
                  src="/Assets/market.jpg"
                  alt="Instagram Cortada"
                  className="mt-3 w-full h-36 object-cover rounded-lg border border-[#f7d48e]/25"
                />
              </div>

              <div className="mt-4 space-y-2.5 text-sm">
                <a
                  href="https://www.instagram.com/cortada.asados"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between rounded-lg border border-[#f7d48e]/30 bg-[#2a1b10] hover:bg-[#332114] px-4 py-3 text-[#f8e6c4] transition"
                >
                  <span className="font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}>INSTAGRAM</span>
                  <span>@cortada.asados</span>
                </a>
                <a
                  href="https://www.tiktok.com/@cortada.asados"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between rounded-lg border border-[#f7d48e]/30 bg-[#2a1b10] hover:bg-[#332114] px-4 py-3 text-[#f8e6c4] transition"
                >
                  <span className="font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}>TIKTOK</span>
                  <span>@cortada.asados</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chalkboard Schedule + Reviews */}
      <section
        id="horarios-section"
        className="relative py-14 px-4"
        style={{
          backgroundImage: "url('https://unimate.com.ar/wp-content/uploads/2024/12/DSCF2908-495x400.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto space-y-8">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="rounded-2xl p-3 bg-gradient-to-br from-[#6b4729] via-[#8a5a31] to-[#5d3d23] shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
              <div className="rounded-xl p-6 md:p-8 border border-[#c89b63]/40 bg-[#102218]/88">
                <h3 className="text-[#efe7d5] text-3xl md:text-4xl text-center" style={{ fontFamily: "'Indie Flower', cursive", textShadow: "0 2px 5px rgba(0,0,0,0.6)" }}>
                  Horarios
                </h3>
                <div className="w-40 h-[2px] bg-[#efe7d5]/50 mx-auto my-4" />

                <div className="text-[#f5f0e3]" style={{ fontFamily: "'Indie Flower', cursive" }}>
                  <div className="space-y-1.5 text-xl md:text-2xl">
                    <p>Lunes: 9:00 - 20:00</p>
                    <p>Martes: 9:00 - 20:00</p>
                    <p>Miercoles: 9:00 - 20:00</p>
                    <p>Jueves: 9:00 - 20:00</p>
                    <p>Viernes: 9:00 - 21:00</p>
                    <p>Sabado: 9:00 - 18:00</p>
                    <p>Domingo: Cerrado</p>
                  </div>
                  <p className="mt-3 text-[#f8d48e] text-xl">No trabajamos los domingos.</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-[#c9a36e]/35 bg-black/45 p-6 md:p-7 shadow-[0_12px_36px_rgba(0,0,0,0.35)] text-[#f5f0e3]">
              <h3 className="text-3xl mb-4" style={{ fontFamily: "'Indie Flower', cursive" }}>Ubicacion</h3>
              <div className="space-y-2 text-lg md:text-xl" style={{ fontFamily: "'Yellowtail', cursive" }}>
                <p>Buenos Aires, Argentina</p>
                <p>Av. del Asador 2451</p>
                <p>Palermo</p>
                <p>011 1234-5678</p>
                <p>info@cortada.com.ar</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 opacity-80">
            <div className="bg-black/35 rounded-xl border border-[#c9a36e]/25 p-4">
              <p className="text-[#f2e4c5]" style={{ fontFamily: "'Yellowtail', cursive", fontSize: "1.1rem" }}>
                "Increible calidad, todo llego fresco."
              </p>
            </div>
            <div className="bg-black/35 rounded-xl border border-[#c9a36e]/25 p-4">
              <p className="text-[#f2e4c5]" style={{ fontFamily: "'Yellowtail', cursive", fontSize: "1.1rem" }}>
                "Atencion rapida y cortes premium."
              </p>
            </div>
            <div className="bg-black/35 rounded-xl border border-[#c9a36e]/25 p-4">
              <p className="text-[#f2e4c5]" style={{ fontFamily: "'Yellowtail', cursive", fontSize: "1.1rem" }}>
                "Volvemos siempre para el asado del finde."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] text-white py-12 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-4 text-[#FAD02C]" style={{ fontFamily: "'Alfa Slab One', serif" }}>CORTADA</h3>
            <p className="text-gray-400" style={{ fontFamily: "'Yellowtail', cursive" }}>Productos argentinos del campo a tu mesa. Desde 1995.</p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-4 text-white" style={{ fontFamily: "'Alfa Slab One', serif" }}>CONTACTO</h3>
            <p className="text-gray-400" style={{ fontFamily: "'Yellowtail', cursive" }}>📞 Tel: 011 1234-5678</p>
            <p className="text-gray-400" style={{ fontFamily: "'Yellowtail', cursive" }}>📱 WhatsApp: +54 9 11 {whatsAppNumber.slice(2, 5)} {whatsAppNumber.slice(5)}</p>
            <p className="text-gray-400" style={{ fontFamily: "'Yellowtail', cursive" }}>📧 info@cortada.com.ar</p>
            <p className="text-gray-400" style={{ fontFamily: "'Yellowtail', cursive" }}>📍 Buenos Aires, Argentina</p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-4 text-white" style={{ fontFamily: "'Alfa Slab One', serif" }}>HORARIOS</h3>
            <p className="text-gray-400" style={{ fontFamily: "'Yellowtail', cursive" }}>Lunes a Viernes: 9:00 - 20:00</p>
            <p className="text-gray-400" style={{ fontFamily: "'Yellowtail', cursive" }}>Sábados: 9:00 - 18:00</p>
            <p className="text-gray-400" style={{ fontFamily: "'Yellowtail', cursive" }}>Domingos: 10:00 - 14:00</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-gray-500" style={{ fontFamily: "'Yellowtail', cursive" }}>
          <p>© 2025 Cortada - Todos los derechos reservados</p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${whatsAppNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 bg-green-500 hover:bg-green-600 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-lg transition transform hover:scale-110 z-50"
      >
        <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.104 1.016-1.104 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
