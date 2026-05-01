"use client";

import { useState, useMemo } from "react";
import { propiedades, tipos, zonas } from "@/data/propiedades";
import { PropiedadCard } from "./PropiedadCard";

export function Catalogo() {
  const [tipoActivo, setTipoActivo] = useState<string>("Todos");
  const [zonaActiva, setZonaActiva] = useState<string>("Todas");

  const filtradas = useMemo(() => {
    return propiedades.filter((p) => {
      const tipoMatch = tipoActivo === "Todos" || p.tipo === tipoActivo;
      const zonaMatch = zonaActiva === "Todas" || p.zona === zonaActiva;
      return tipoMatch && zonaMatch;
    });
  }, [tipoActivo, zonaActiva]);

  return (
    <section id="propiedades" className="py-24 px-6 md:px-10 bg-arena">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[1px] bg-terracota" />
              <span className="text-[11px] tracking-[0.2em] uppercase text-teja-dark font-semibold">
                Catálogo
              </span>
            </div>
            <h2 className="font-display text-[42px] md:text-[52px] leading-[1.05] tracking-[-0.02em] text-cafe-dark">
              Propiedades <span className="italic text-terracota">disponibles</span>
            </h2>
          </div>
          <p className="text-[15px] text-teja-dark/80 max-w-[400px] leading-[1.7]">
            Cada propiedad pasa por una visita personal antes de publicarla.
            Si está aquí, vale la pena verla.
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-col lg:flex-row gap-6 mb-10 pb-8 border-b border-arena">
          {/* Filtro por tipo */}
          <div>
            <div className="text-[10px] tracking-[0.15em] uppercase text-teja-dark/60 font-semibold mb-3">
              Tipo de propiedad
            </div>
            <div className="flex flex-wrap gap-2">
              {tipos.map((tipo) => (
                <button
                  key={tipo}
                  onClick={() => setTipoActivo(tipo)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all ${
                    tipoActivo === tipo
                      ? "bg-cafe-dark text-crema border border-cafe-dark"
                      : "bg-white text-teja-dark border border-arena-dark/40 hover:border-cafe-dark/40"
                  }`}
                >
                  {tipo}
                </button>
              ))}
            </div>
          </div>

          {/* Filtro por zona */}
          <div className="lg:ml-auto">
            <div className="text-[10px] tracking-[0.15em] uppercase text-teja-dark/60 font-semibold mb-3">
              Zona
            </div>
            <select
              value={zonaActiva}
              onChange={(e) => setZonaActiva(e.target.value)}
              className="px-4 py-2 rounded-full text-[13px] font-medium bg-white text-cafe-dark border border-arena-dark/40 hover:border-cafe-dark/40 cursor-pointer transition-colors min-w-[200px]"
            >
              <option value="Todas">Todas las zonas</option>
              {zonas.map((z) => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Resultados */}
        <div className="mb-6 text-[13px] text-teja-dark/70">
          Mostrando <span className="font-semibold text-cafe-dark">{filtradas.length}</span> propiedade{filtradas.length === 1 ? "" : "s"}
        </div>

        {/* Grid */}
        {filtradas.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtradas.map((p) => (
              <PropiedadCard key={p.id} propiedad={p} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-[16px] text-teja-dark/70 mb-4">
              No encontramos propiedades con esos filtros.
            </p>
            <button
              onClick={() => { setTipoActivo("Todos"); setZonaActiva("Todas"); }}
              className="text-[13px] font-semibold text-terracota hover:text-terracota-light transition-colors"
            >
              Limpiar filtros →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}