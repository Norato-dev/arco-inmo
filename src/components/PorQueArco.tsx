const razones = [
  {
    numero: "01",
    titulo: "Propiedades verificadas",
    descripcion:
      "Cada inmueble pasa por una visita física antes de publicarse. Si está en Arco, es porque vale la pena.",
    color: "bg-terracota",
  },
  {
    numero: "02",
    titulo: "Sin presión de venta",
    descripcion:
      "Nuestros asesores no trabajan a comisión agresiva. Su único objetivo es que encuentres lo que necesitas.",
    color: "bg-verde",
  },
  {
    numero: "03",
    titulo: "Acompañamiento legal",
    descripcion:
      "Te guiamos en cada paso del proceso legal y financiero, desde la oferta hasta la escritura.",
    color: "bg-terracota",
  },
  {
    numero: "04",
    titulo: "Conocemos Bogotá",
    descripcion:
      "12 años operando en la ciudad nos dan una lectura del mercado que ningún algoritmo puede replicar.",
    color: "bg-verde",
  },
];

export function PorQueArco() {
  return (
    <section id="nosotros" className="py-24 px-6 md:px-10 bg-crema">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <span className="w-10 h-[1px] bg-terracota" />
          <span className="text-[11px] tracking-[0.2em] uppercase text-teja-dark font-semibold">
            Nosotros
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <h2 className="font-display text-[42px] md:text-[56px] leading-[1.05] tracking-[-0.02em] text-cafe-dark">
            No somos la inmobiliaria{" "}
            <span className="italic text-terracota">más grande.</span>
            <br />
            Somos la{" "}
            <span className="italic text-verde">más cuidadosa.</span>
          </h2>
          <p className="text-[16px] text-teja-dark/80 leading-[1.8]">
            Fundada en Bogotá en 2013, Arco nació de la frustración de ver cómo
            las personas tomaban una de las decisiones más importantes de su vida
            sin el acompañamiento que merecían. Hoy somos un equipo pequeño,
            intencional y completamente enfocado en hacer bien una sola cosa:
            conectar personas con el lugar correcto.
          </p>
        </div>

        {/* Grid de razones */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {razones.map((r) => (
            <div
              key={r.numero}
              className="bg-white rounded-2xl border border-arena p-7 hover:border-arena-dark hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-10 h-10 ${r.color} rounded-xl flex items-center justify-center mb-6`}
              >
                <span className="font-display font-bold text-[13px] text-white">
                  {r.numero}
                </span>
              </div>
              <h3 className="font-display font-bold text-[19px] text-cafe-dark mb-3 leading-tight">
                {r.titulo}
              </h3>
              <p className="text-[13px] text-teja-dark/75 leading-[1.7]">
                {r.descripcion}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}