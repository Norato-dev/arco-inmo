"use client";

import { useState, useMemo } from "react";

function formatCOP(val: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(val);
}

function InputField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  min,
  max,
  step,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  min: number;
  max: number;
  step: number;
}) {
  const formatted = new Intl.NumberFormat("es-CO").format(value);

  return (
    <div className="bg-white rounded-2xl border border-arena p-5 hover:border-arena-dark transition-colors">
      <div className="text-[10px] tracking-[0.18em] uppercase text-teja-dark/60 font-semibold mb-3">
        {label}
      </div>
      <div className="flex items-center gap-2">
        {prefix && (
          <span className="text-[15px] text-teja-dark/50 font-medium">{prefix}</span>
        )}
        {/* Display formateado — solo lectura, visual */}
        <span className="flex-1 text-[22px] font-display font-bold text-cafe-dark">
          {formatted}
        </span>
        {suffix && (
          <span className="text-[15px] text-teja-dark/50 font-medium">{suffix}</span>
        )}
      </div>
      {/* El slider es el único control */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full mt-3 accent-terracota"
      />
    </div>
  );
}

export function Calculadora() {
  const [valorPropiedad, setValorPropiedad] = useState(500_000_000);
  const [porcentajeInicial, setPorcentajeInicial] = useState(30);
  const [plazo, setPlazo] = useState(15);
  const [tasa, setTasa] = useState(12.5);

  const resultado = useMemo(() => {
    const inicial = (valorPropiedad * porcentajeInicial) / 100;
    const prestamo = valorPropiedad - inicial;
    const tasaMensual = tasa / 100 / 12;
    const cuotas = plazo * 12;
    const cuotaMensual =
      (prestamo * tasaMensual * Math.pow(1 + tasaMensual, cuotas)) /
      (Math.pow(1 + tasaMensual, cuotas) - 1);
    const totalPagado = cuotaMensual * cuotas;
    const totalIntereses = totalPagado - prestamo;
    return { inicial, prestamo, cuotaMensual, totalPagado, totalIntereses };
  }, [valorPropiedad, porcentajeInicial, plazo, tasa]);

  return (
    <section id="calculadora" className="py-24 px-6 md:px-10 bg-arena">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <span className="w-10 h-[1px] bg-terracota" />
          <span className="text-[11px] tracking-[0.2em] uppercase text-teja-dark font-semibold">
            Herramienta
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <h2 className="font-display text-[42px] md:text-[52px] leading-[1.05] tracking-[-0.02em] text-cafe-dark">
            ¿Cuánto pagarías{" "}
            <span className="italic text-terracota">al mes?</span>
          </h2>
          <p className="text-[15px] text-teja-dark/80 max-w-[380px] leading-[1.7]">
            Ajusta los valores y calcula tu cuota hipotecaria estimada en segundos.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-start">
          {/* Inputs — grid 2x2 */}
          <div className="grid sm:grid-cols-2 gap-4">
            <InputField
              label="Valor de la propiedad"
              value={valorPropiedad}
              onChange={setValorPropiedad}
              prefix="$"
              min={100_000_000}
              max={3_000_000_000}
              step={10_000_000}
            />
            <InputField
              label="Cuota inicial"
              value={porcentajeInicial}
              onChange={setPorcentajeInicial}
              suffix="%"
              min={10}
              max={50}
              step={1}
            />
            <InputField
              label="Plazo del crédito"
              value={plazo}
              onChange={setPlazo}
              suffix="años"
              min={5}
              max={30}
              step={1}
            />
            <InputField
              label="Tasa de interés anual"
              value={tasa}
              onChange={setTasa}
              suffix="%"
              min={8}
              max={20}
              step={0.5}
            />
          </div>

          {/* Resultado — tarjeta vertical */}
          <div className="bg-cafe-dark rounded-3xl p-8 min-w-[280px] max-w-[320px]">
            {/* Cuota principal */}
            <div className="mb-8">
              <div className="text-[10px] tracking-[0.2em] uppercase text-crema/40 mb-3">
                Cuota mensual estimada
              </div>
              <div className="font-display font-bold text-[42px] text-terracota leading-none">
                {formatCOP(Math.round(resultado.cuotaMensual))}
              </div>
              <div className="text-[12px] text-crema/40 mt-2">
                Por {plazo * 12} cuotas
              </div>
            </div>

            {/* Divisor */}
            <div className="h-px bg-crema/10 mb-6" />

            {/* Desglose */}
            <div className="space-y-4 mb-8">
              {[
                { label: "Cuota inicial", value: formatCOP(Math.round(resultado.inicial)) },
                { label: "Préstamo", value: formatCOP(Math.round(resultado.prestamo)) },
                { label: "Total intereses", value: formatCOP(Math.round(resultado.totalIntereses)) },
                { label: "Total a pagar", value: formatCOP(Math.round(resultado.totalPagado)) },
              ].map((item) => (
                <div key={item.label} className="flex justify-between items-center gap-4">
                  <span className="text-[12px] text-crema/50">{item.label}</span>
                  <span className="text-[13px] font-semibold text-crema text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Disclaimer */}
            <p className="text-[10px] text-crema/30 leading-[1.6] mb-4 break-words">
                ⚠️ Datos ficticios — herramienta ilustrativa. Las tasas y valores no representan ofertas reales. Consulta con un asesor certificado.
            </p>

            <a
              href="#contacto"
              className="block w-full text-center py-3 bg-terracota hover:bg-terracota-light text-white text-[13px] font-semibold rounded-xl transition-colors"
            >
              Hablar con un asesor →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}