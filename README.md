# Arco Inmobiliaria

Landing page demo para una inmobiliaria boutique en Bogotá. Proyecto desarrollado por [Klyro Web Studio](https://klyroweb.co) como plantilla de referencia para clientes del sector inmobiliario.

> **Nota:** Los datos de propiedades son ficticios. Este proyecto es una demo.

---

## Stack

| Tecnología | Versión |
|---|---|
| [Next.js](https://nextjs.org/) | 16 (App Router) |
| [React](https://react.dev/) | 19 |
| [TypeScript](https://www.typescriptlang.org/) | 5 |
| [Tailwind CSS](https://tailwindcss.com/) | 4 |
| [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/) | 3 |

---

## Secciones

- **Hero** — propiedad destacada con buscador por tipo y zona
- **Catálogo** — grid de propiedades con filtros de tipo y zona
- **Mapa interactivo** — pines por propiedad con popup de precio usando Mapbox GL
- **Calculadora de crédito** — simulador de cuota mensual con tasa y plazo configurables
- **¿Por qué Arco?** — sección de propuesta de valor
- **Detalle de propiedad** — página dinámica por `id` con galería, características y botón de WhatsApp

---

## Estructura

```
src/
├── app/
│   ├── page.tsx                  # Home (landing)
│   └── propiedad/[id]/page.tsx   # Detalle de propiedad
├── components/
│   ├── Hero.tsx
│   ├── Catalogo.tsx
│   ├── MapaSection.tsx
│   ├── Calculadora.tsx
│   ├── PorQueArco.tsx
│   ├── PropiedadCard.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── DemoBanner.tsx
└── data/
    └── propiedades.ts            # Datos y tipo Propiedad
```

---

## Configuración

### 1. Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_MAPBOX_TOKEN=pk.xxxxxxxxxxxxxxxxxxxxxxxx
```

Obtén tu token en [account.mapbox.com](https://account.mapbox.com/).

### 2. Instalar dependencias

```bash
npm install
```

### 3. Correr en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### 4. Build de producción

```bash
npm run build
npm start
```

---

## Agregar propiedades

Edita [`src/data/propiedades.ts`](src/data/propiedades.ts). Cada propiedad sigue el tipo `Propiedad`:

```ts
{
  id: string;               // slug único, usado en la URL
  tipo: "Apartamento" | "Casa" | "Oficina" | "Local";
  titulo: string;
  zona: string;
  direccion: string;
  precio: number;           // en pesos colombianos
  area: number;             // m²
  habitaciones?: number;
  banos?: number;
  parqueaderos?: number;
  imagen: string;           // ruta en /public
  galeria: string[];
  descripcion: string;
  caracteristicas: string[];
  coordenadas: [lng, lat];  // para el mapa
  destacada?: boolean;      // aparece en el Hero
}
```

Las imágenes van en `public/propiedades/`.

---

## Licencia

Proyecto privado — © Klyro Web Studio. No redistribuir sin autorización.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
