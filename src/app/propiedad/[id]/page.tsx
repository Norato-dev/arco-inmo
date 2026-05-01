import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { propiedades, formatearPrecio } from "@/data/propiedades";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const propiedad = propiedades.find((p) => p.id === id);
  if (!propiedad) return {};
  return {
    title: `${propiedad.titulo} — Arco Inmobiliaria`,
    description: propiedad.descripcion,
  };
}

const tipoColor: Record<string, string> = {
  Apartamento: "#E8603C",
  Casa: "#4A7C59",
  Oficina: "#E8603C",
  Local: "#4A7C59",
};

export default async function PropiedadPage({ params }: Props) {
  const { id } = await params;
  const propiedad = propiedades.find((p) => p.id === id);

  if (!propiedad) notFound();

  const WA_NUMBER = "573155551234";
  const WA_MSG = encodeURIComponent(
    `Hola Arco, me interesa la propiedad: ${propiedad.titulo} (${propiedad.direccion}). ¿Podemos agendar una visita?`
  );

  return (
    <main className="min-h-screen bg-crema">
      {/* Banner demo */}
      <div className="w-full bg-terracota px-6 py-2.5 flex items-center justify-center">
        <span className="text-[11px] tracking-[0.15em] uppercase text-white/80 font-medium">
          Proyecto demo · Hecho por{" "}
          <a href="https://klyroweb.co" target="_blank" rel="noopener noreferrer" className="font-bold underline">
            Klyro Web Studio
          </a>{" "}
          · Los datos son ficticios
        </span>
      </div>

      {/* Back */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-8">
        <Link
          href="/#propiedades"
          className="inline-flex items-center gap-2 text-[13px] text-teja-dark/70 hover:text-terracota transition-colors"
        >
          ← Volver al catálogo
        </Link>
      </div>

      {/* Imagen hero */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 mt-6">
        <div className="relative w-full aspect-[16/7] rounded-3xl overflow-hidden bg-arena">
          <Image
            src={propiedad.imagen}
            alt={propiedad.titulo}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Galería miniaturas */}
        {propiedad.galeria.length > 1 && (
          <div className="flex gap-3 mt-3">
            {propiedad.galeria.map((img, i) => (
              <div
                key={i}
                className="relative w-24 h-16 rounded-xl overflow-hidden bg-arena border-2 border-transparent hover:border-terracota transition-colors cursor-pointer"
              >
                <Image src={img} alt={`${propiedad.titulo} ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contenido principal */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 mt-10 pb-24 grid lg:grid-cols-[1fr_360px] gap-12 items-start">

        {/* Columna izquierda */}
        <div>
          {/* Tag + título */}
          <div
            className="text-[10px] tracking-[0.18em] uppercase font-bold mb-3"
            style={{ color: tipoColor[propiedad.tipo] }}
          >
            {propiedad.tipo} · {propiedad.zona}
          </div>
          <h1 className="font-display font-bold text-[40px] md:text-[52px] leading-[1.05] tracking-[-0.02em] text-cafe-dark mb-3">
            {propiedad.titulo}
          </h1>
          <p className="text-[14px] text-teja-dark/70 mb-10">{propiedad.direccion}</p>

          {/* Datos rápidos */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {[
              { label: "Área", value: `${propiedad.area} m²` },
              ...(propiedad.habitaciones ? [{ label: "Habitaciones", value: String(propiedad.habitaciones) }] : []),
              ...(propiedad.banos ? [{ label: "Baños", value: String(propiedad.banos) }] : []),
              ...(propiedad.parqueaderos ? [{ label: "Parqueaderos", value: String(propiedad.parqueaderos) }] : []),
            ].map((d) => (
              <div key={d.label} className="bg-white rounded-2xl border border-arena p-5">
                <div className="text-[10px] tracking-[0.15em] uppercase text-teja-dark/50 font-semibold mb-2">
                  {d.label}
                </div>
                <div className="font-display font-bold text-[24px] text-cafe-dark">
                  {d.value}
                </div>
              </div>
            ))}
          </div>

          {/* Descripción */}
          <div className="mb-12">
            <h2 className="font-display font-bold text-[22px] text-cafe-dark mb-4">
              Descripción
            </h2>
            <p className="text-[15px] text-teja-dark/80 leading-[1.8]">
              {propiedad.descripcion}
            </p>
          </div>

          {/* Características */}
          <div>
            <h2 className="font-display font-bold text-[22px] text-cafe-dark mb-4">
              Características
            </h2>
            <div className="flex flex-wrap gap-2">
              {propiedad.caracteristicas.map((c) => (
                <span
                  key={c}
                  className="px-4 py-2 bg-white border border-arena rounded-full text-[13px] text-teja-dark font-medium"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Columna derecha — tarjeta flotante */}
        <div className="sticky top-[80px]">
          <div className="bg-cafe-dark rounded-3xl p-8">
            {/* Precio */}
            <div className="mb-6 pb-6 border-b border-crema/10">
              <div className="text-[10px] tracking-[0.2em] uppercase text-crema/40 mb-2">
                Precio
              </div>
              <div className="font-display font-bold text-[36px] text-terracota leading-none">
                {formatearPrecio(propiedad.precio)}
              </div>
            </div>

            {/* Resumen */}
            <div className="space-y-3 mb-8 text-[13px]">
              <div className="flex justify-between">
                <span className="text-crema/50">Tipo</span>
                <span className="text-crema font-medium">{propiedad.tipo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-crema/50">Zona</span>
                <span className="text-crema font-medium">{propiedad.zona}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-crema/50">Área</span>
                <span className="text-crema font-medium">{propiedad.area} m²</span>
              </div>
              {propiedad.habitaciones && (
                <div className="flex justify-between">
                  <span className="text-crema/50">Habitaciones</span>
                  <span className="text-crema font-medium">{propiedad.habitaciones}</span>
                </div>
              )}
              {propiedad.banos && (
                <div className="flex justify-between">
                  <span className="text-crema/50">Baños</span>
                  <span className="text-crema font-medium">{propiedad.banos}</span>
                </div>
              )}
              {propiedad.parqueaderos && (
                <div className="flex justify-between">
                  <span className="text-crema/50">Parqueaderos</span>
                  <span className="text-crema font-medium">{propiedad.parqueaderos}</span>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <a
                href="#"
                className="block w-full text-center py-3.5 bg-terracota hover:bg-terracota-light text-white text-[14px] font-semibold rounded-xl transition-colors"
              >
                Agendar visita →
              </a>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3.5 bg-white/[0.05] hover:bg-white/10 border border-crema/10 text-crema text-[14px] font-medium rounded-xl transition-colors"
              >
                WhatsApp directo
              </a>
            </div>

            <p className="text-[10px] text-crema/25 text-center mt-4 leading-[1.6]">
              * Datos ficticios. Proyecto demo de Klyro Web Studio.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}