import Image from "next/image";
import Link from "next/link";
import { Propiedad, formatearPrecio } from "@/data/propiedades";

const tipoColor: Record<Propiedad["tipo"], string> = {
  Apartamento: "text-terracota",
  Casa: "text-verde",
  Oficina: "text-terracota",
  Local: "text-verde",
};

export function PropiedadCard({ propiedad }: { propiedad: Propiedad }) {
  return (
    <Link
      href={`/propiedad/${propiedad.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-arena hover:border-arena-dark transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(44,24,16,0.12)] cursor-pointer"
    >
      {/* Imagen */}
      <div className="relative aspect-[4/3] overflow-hidden bg-arena">
        <Image
          src={propiedad.imagen}
          alt={propiedad.titulo}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {propiedad.destacada && (
          <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-terracota" />
            <span className="text-[10px] tracking-[0.15em] uppercase text-cafe-dark font-bold">
              Destacada
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-6">
        <div className={`text-[10px] tracking-[0.15em] uppercase font-bold mb-2 ${tipoColor[propiedad.tipo]}`}>
          {propiedad.tipo} · {propiedad.zona}
        </div>
        <h3 className="font-display font-bold text-[20px] text-cafe-dark leading-tight mb-2">
          {propiedad.titulo}
        </h3>
        <p className="text-[13px] text-teja-dark/70 mb-5">{propiedad.direccion}</p>

        {/* Datos clave */}
        <div className="flex items-center gap-4 mb-5 text-[13px] text-teja-dark">
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 21h18M3 7l9-4 9 4M5 21V11M19 21V11M9 21v-6h6v6"/>
            </svg>
            {propiedad.area} m²
          </span>
          {propiedad.habitaciones && (
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 18h20M4 18v-7a3 3 0 013-3h10a3 3 0 013 3v7M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2"/>
              </svg>
              {propiedad.habitaciones}
            </span>
          )}
          {propiedad.banos && (
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12h16M6 12V6a3 3 0 016 0M5 12v6a2 2 0 002 2h10a2 2 0 002-2v-6"/>
              </svg>
              {propiedad.banos}
            </span>
          )}
          {propiedad.parqueaderos && (
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="8" rx="2"/>
                <path d="M5 11V7a4 4 0 014-4h6a4 4 0 014 4v4"/>
              </svg>
              {propiedad.parqueaderos}
            </span>
          )}
        </div>

        {/* Precio + CTA */}
        <div className="flex items-end justify-between pt-5 border-t border-arena">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-teja-dark/60 mb-0.5">
              Desde
            </div>
            <div className="font-display font-bold text-[20px] text-cafe-dark">
              {formatearPrecio(propiedad.precio)}
            </div>
          </div>
          <span className="text-[12px] font-semibold text-terracota group-hover:text-terracota-light transition-colors">
            Ver detalle →
          </span>
        </div>
      </div>
    </Link>
  );
}