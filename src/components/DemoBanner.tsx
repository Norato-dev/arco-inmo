export function DemoBanner() {
  return (
    <div className="w-full bg-terracota px-6 py-2.5 flex items-center justify-center gap-3 z-[60] relative">
      <div className="flex items-center gap-2">
        <span className="text-[11px] tracking-[0.15em] uppercase text-white/80 font-medium">
          Proyecto demo
        </span>
        <span className="text-white/40">·</span>
        <span className="text-[12px] text-white font-medium">
          Este sitio fue construido por{" "}
          <a
            href="https://klyroweb.co"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline underline-offset-2 hover:text-white/80 transition-colors"
          >
            Klyro Web Studio
          </a>{" "}
          como muestra de capacidades
        </span>
        <span className="text-white/40">·</span>
        <span className="text-[11px] tracking-[0.15em] uppercase text-white/80 font-medium">
          Los datos son ficticios
        </span>
      </div>
    </div>
  );
}