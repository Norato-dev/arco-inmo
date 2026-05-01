"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import { propiedades, formatearPrecio } from "@/data/propiedades";

export function MapaSection() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

    const map = new mapboxgl.Map({
      container: mapRef.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [-74.0521, 4.6709],
      zoom: 12.5,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    const popup = new mapboxgl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 12,
    });

    map.on("load", () => {
      map.addSource("propiedades", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: propiedades.map((p) => ({
            type: "Feature" as const,
            geometry: {
              type: "Point" as const,
              coordinates: p.coordenadas,
            },
            properties: {
              id: p.id,
              tipo: p.tipo,
              titulo: p.titulo,
              zona: p.zona,
              precio: formatearPrecio(p.precio),
              destacada: p.destacada ?? false,
            },
          })),
        },
      });

      map.addLayer({
        id: "pins",
        type: "circle",
        source: "propiedades",
        paint: {
          "circle-radius": [
            "interpolate", ["linear"], ["zoom"],
            10, 6,
            15, 11,
          ],
          "circle-color": [
            "case",
            ["==", ["get", "destacada"], true],
            "#E8603C",
            "#2C1810",
          ],
          "circle-stroke-width": 2.5,
          "circle-stroke-color": "#ffffff",
        },
      });

      map.on("mouseenter", "pins", (e) => {
        map.getCanvas().style.cursor = "pointer";
        const feature = e.features?.[0];
        if (!feature || feature.geometry.type !== "Point") return;

        const coords = feature.geometry.coordinates as [number, number];
        const props = feature.properties!;

        popup
          .setLngLat(coords)
          .setHTML(`
            <div style="font-family: sans-serif; padding: 4px; min-width: 190px;">
              <div style="font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: #E8603C; font-weight: 700; margin-bottom: 4px;">
                ${props.tipo} · ${props.zona}
              </div>
              <div style="font-size: 14px; font-weight: 600; color: #2C1810; margin-bottom: 4px; line-height: 1.3;">
                ${props.titulo}
              </div>
              <div style="font-size: 13px; color: #8B6E5A; font-weight: 600;">
                ${props.precio}
              </div>
            </div>
          `)
          .addTo(map);
      });

      map.on("mouseleave", "pins", () => {
        map.getCanvas().style.cursor = "";
        popup.remove();
      });
    });

    return () => map.remove();
  }, []);

  return (
    <section id="mapa" className="py-24 px-6 md:px-10 bg-crema">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-10 h-[1px] bg-terracota" />
          <span className="text-[11px] tracking-[0.2em] uppercase text-teja-dark font-semibold">
            Ubicaciones
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <h2 className="font-display text-[42px] md:text-[52px] leading-[1.05] tracking-[-0.02em] text-cafe-dark">
            Todas en el{" "}
            <span className="italic text-terracota">mejor norte</span>
          </h2>
          <p className="text-[15px] text-teja-dark/80 max-w-[360px] leading-[1.7]">
            Haz clic en cualquier pin para ver los detalles de la propiedad.
          </p>
        </div>

        <div className="flex items-center gap-6 mb-6 text-[13px] text-teja-dark">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-terracota" />
            Propiedad destacada
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cafe-dark" />
            Disponible
          </div>
        </div>

        <div
          ref={mapRef}
          className="w-full h-[520px] rounded-3xl overflow-hidden border border-arena-dark shadow-[0_8px_40px_rgba(44,24,16,0.1)]"
        />
      </div>
    </section>
  );
}