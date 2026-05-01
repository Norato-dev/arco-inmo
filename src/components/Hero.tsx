import Image from "next/image";
import { propiedades, formatearPrecio } from "@/data/propiedades";

export function Hero() {
  // Tomamos la primera propiedad destacada como protagonista del hero
  const destacada = propiedades.find((p) => p.destacada) ?? propiedades[0];

  return (
    <section className="relative min-h-screen bg-crema overflow-hidden pt-40 pb-16">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">

        {/* Columna izquierda — Texto + buscador */}
        <div>
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <span className="w-10 h-[1px] bg-terracota" />
            <span className="text-[11px] tracking-[0.2em] uppercase text-teja-dark font-semibold">
              Inmobiliaria · Bogotá
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-[52px] md:text-[68px] leading-[1.02] tracking-[-0.02em] text-cafe-dark mb-7">
            Encontrar tu hogar<br />
            <span className="italic font-normal text-terracota">no debería ser</span><br />
            <span className="italic font-normal text-terracota">complicado.</span>
          </h1>

          {/* Sub */}
          <p className="text-[16px] text-teja-dark/80 max-w-[480px] leading-[1.7] mb-10">
            Curamos cada propiedad como si fuéramos a vivir en ella.
            Sin filtros confusos, sin agentes presionando.
          </p>

          {/* Mini buscador */}
          <div className="bg-white rounded-2xl border border-arena p-2 flex flex-col sm:flex-row gap-2 mb-10 shadow-[0_4px_24px_rgba(44,24,16,0.06)]">
            <select className="flex-1 px-4 py-3 bg-transparent text-[14px] text-cafe-dark focus:outline-none cursor-pointer">
              <option>Todos los tipos</option>
              <option>Apartamento</option>
              <option>Casa</option>
              <option>Oficina</option>
              <option>Local</option>
            </select>
            <div className="hidden sm:block w-px bg-arena" />
            <select className="flex-1 px-4 py-3 bg-transparent text-[14px] text-cafe-dark focus:outline-none cursor-pointer">
              <option>Todas las zonas</option>
              <option>Chapinero Alto</option>
              <option>Usaquén</option>
              <option>Chicó Navarra</option>
              <option>La Cabrera</option>
              <option>El Nogal</option>
              <option>Zona Rosa</option>
              <option>Santa Bárbara</option>
            </select>
            <button className="px-6 py-3 bg-terracota hover:bg-terracota-light text-white text-[14px] font-semibold rounded-xl transition-colors">
              Buscar →
            </button>
          </div>

          {/* Stats inline */}
          <div className="flex items-center gap-8">
            <div>
              <div className="font-display font-bold text-[28px] text-cafe-dark leading-none">120+</div>
              <div className="text-[11px] text-teja-dark/70 mt-1 tracking-wide">Propiedades</div>
            </div>
            <div className="w-px h-10 bg-arena-dark/50" />
            <div>
              <div className="font-display font-bold text-[28px] text-cafe-dark leading-none">15</div>
              <div className="text-[11px] text-teja-dark/70 mt-1 tracking-wide">Zonas premium</div>
            </div>
            <div className="w-px h-10 bg-arena-dark/50" />
            <div>
              <div className="font-display font-bold text-[28px] text-cafe-dark leading-none">12</div>
              <div className="text-[11px] text-teja-dark/70 mt-1 tracking-wide">Años</div>
            </div>
          </div>
        </div>

        {/* Columna derecha — Imagen de propiedad destacada */}
        <div className="relative">
          {/* Imagen principal */}
          <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-arena">
            <Image
              src={destacada.imagen}
              alt={destacada.titulo}
              fill
              className="object-cover"
              priority
            />
            {/* Overlay sutil arriba */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-cafe-dark/30 to-transparent" />

            {/* Badge "Destacada" arriba */}
            <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-terracota" />
              <span className="text-[10px] tracking-[0.15em] uppercase text-cafe-dark font-bold">
                Destacada
              </span>
            </div>

            {/* Card flotante abajo con info */}
            <div className="absolute bottom-6 left-6 right-6 bg-white rounded-2xl p-5 shadow-[0_8px_32px_rgba(44,24,16,0.18)]">
              <div className="text-[10px] tracking-[0.15em] uppercase text-terracota font-bold mb-1.5">
                {destacada.tipo} · {destacada.zona}
              </div>
              <h3 className="font-display font-bold text-[19px] text-cafe-dark leading-tight mb-3">
                {destacada.titulo}
              </h3>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-teja-dark/60 mb-0.5">
                    Desde
                  </div>
                  <div className="font-display font-bold text-[20px] text-cafe-dark">
                    {formatearPrecio(destacada.precio)}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-[12px] text-teja-dark">
                  <span>{destacada.area} m²</span>
                  {destacada.habitaciones && <><span>·</span><span>{destacada.habitaciones} hab</span></>}
                </div>
              </div>
            </div>
          </div>

          {/* Decoración: bloque verde detrás */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-verde rounded-2xl -z-10 hidden md:block" />
          <div className="absolute -top-4 -left-4 w-20 h-20 bg-terracota rounded-2xl -z-10 hidden md:block" />
        </div>

      </div>
    </section>
  );
}