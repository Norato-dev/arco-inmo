"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#propiedades", label: "Propiedades" },
  { href: "#mapa", label: "Mapa" },
  { href: "#calculadora", label: "Calculadora" },
  { href: "#nosotros", label: "Nosotros" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "top-0 bg-crema/90 backdrop-blur-md py-3 border-b border-arena"
          : "top-[40px] bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between">
        <a href="#" className="font-display font-bold text-[22px] tracking-[0.12em] text-cafe-dark">
          ARCO<span className="text-terracota">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] text-cafe-dark/70 hover:text-terracota transition-colors tracking-wide"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contacto"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-terracota hover:bg-terracota-light text-white text-[13px] font-semibold rounded-md transition-colors"
        >
          Agendar visita
        </a>
      </div>
    </nav>
  );
}