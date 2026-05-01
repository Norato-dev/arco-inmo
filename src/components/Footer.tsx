export function Footer() {
  return (
    <footer className="bg-cafe-dark text-crema">
      {/* Formulario de contacto */}
      <div id="contacto" className="max-w-[1280px] mx-auto px-6 md:px-10 py-24 border-b border-crema/10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Texto */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[1px] bg-terracota" />
              <span className="text-[11px] tracking-[0.2em] uppercase text-crema/40 font-semibold">
                Contacto
              </span>
            </div>
            <h2 className="font-display text-[42px] md:text-[52px] leading-[1.05] tracking-[-0.02em] text-crema mb-6">
              ¿Listo para dar{" "}
              <span className="italic text-terracota">el siguiente paso?</span>
            </h2>
            <p className="text-[15px] text-crema/60 leading-[1.8] mb-10 max-w-[420px]">
              Cuéntanos qué estás buscando y un asesor te contactará en menos
              de 24 horas. Sin compromisos, sin presión.
            </p>
            <div className="space-y-4 text-[14px] text-crema/60">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-crema/5 border border-crema/10 flex items-center justify-center text-[12px]">
                  📍
                </span>
                Carrera 11 #93-50, Bogotá
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-crema/5 border border-crema/10 flex items-center justify-center text-[12px]">
                  📞
                </span>
                +57 1 555 1234
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-crema/5 border border-crema/10 flex items-center justify-center text-[12px]">
                  ✉️
                </span>
                hola@arco.co
              </div>
            </div>
          </div>

          {/* Formulario */}
          <form className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.15em] uppercase text-crema/40 font-semibold mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 bg-white/[0.05] border border-crema/10 rounded-xl text-[14px] text-crema placeholder:text-crema/30 focus:outline-none focus:border-terracota/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.15em] uppercase text-crema/40 font-semibold mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  placeholder="Tu número"
                  className="w-full px-4 py-3 bg-white/[0.05] border border-crema/10 rounded-xl text-[14px] text-crema placeholder:text-crema/30 focus:outline-none focus:border-terracota/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.15em] uppercase text-crema/40 font-semibold mb-2">
                ¿Qué estás buscando?
              </label>
              <select className="w-full px-4 py-3 bg-white/[0.05] border border-crema/10 rounded-xl text-[14px] text-crema/70 focus:outline-none focus:border-terracota/50 transition-colors cursor-pointer">
                <option value="" className="bg-cafe-dark">Selecciona una opción</option>
                <option value="comprar" className="bg-cafe-dark">Comprar apartamento</option>
                <option value="casa" className="bg-cafe-dark">Comprar casa</option>
                <option value="oficina" className="bg-cafe-dark">Oficina o local</option>
                <option value="arrendar" className="bg-cafe-dark">Arrendar</option>
                <option value="vender" className="bg-cafe-dark">Vender mi propiedad</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.15em] uppercase text-crema/40 font-semibold mb-2">
                Mensaje
              </label>
              <textarea
                rows={4}
                placeholder="Cuéntanos qué necesitas..."
                className="w-full px-4 py-3 bg-white/[0.05] border border-crema/10 rounded-xl text-[14px] text-crema placeholder:text-crema/30 focus:outline-none focus:border-terracota/50 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-terracota hover:bg-terracota-light text-white text-[14px] font-semibold rounded-xl transition-colors"
            >
              Enviar mensaje →
            </button>

            <p className="text-[11px] text-crema/25 text-center">
              * Formulario de demostración — no envía datos reales
            </p>
          </form>
        </div>
      </div>

      {/* Footer inferior */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-10">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="font-display font-bold text-[22px] tracking-[0.12em] mb-3">
              ARCO<span className="text-terracota">.</span>
            </div>
            <p className="text-[13px] text-crema/50 leading-[1.7] max-w-[260px]">
              Inmobiliaria especializada en propiedades premium en Bogotá.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-[13px] mb-4 tracking-wide">
              Navegación
            </h4>
            <ul className="space-y-2 text-[13px] text-crema/50">
              {["#propiedades", "#mapa", "#calculadora", "#nosotros", "#contacto"].map((href) => (
                <li key={href}>
                  <a href={href} className="hover:text-terracota-light transition-colors capitalize">
                    {href.replace("#", "")}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold text-[13px] mb-4 tracking-wide">
              Legal
            </h4>
            <ul className="space-y-2 text-[13px] text-crema/50">
              <li>Matrícula inmobiliaria #12345</li>
              <li>Lonja de propiedad raíz</li>
              <li>Bogotá, Colombia</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-crema/10 flex flex-col sm:flex-row justify-between gap-3 text-[12px] text-crema/30">
          <p>© 2026 Arco Inmobiliaria. Todos los derechos reservados.</p>
          <p>
            Hecho por{" "}
            <a
              href="https://klyroweb.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracota-light hover:text-terracota transition-colors"
            >
              Klyro Web Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}