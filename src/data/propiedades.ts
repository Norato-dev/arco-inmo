export type Propiedad = {
  id: string;
  tipo: "Apartamento" | "Casa" | "Oficina" | "Local";
  titulo: string;
  zona: string;
  direccion: string;
  precio: number;
  area: number; // m²
  habitaciones?: number;
  banos?: number;
  parqueaderos?: number;
  imagen: string;
  galeria: string[];
  descripcion: string;
  caracteristicas: string[];
  coordenadas: [number, number]; // [lng, lat]
  destacada?: boolean;
};

export const propiedades: Propiedad[] = [
  {
    id: "apt-chapinero",
    tipo: "Apartamento",
    titulo: "Apartamento moderno en Chapinero Alto",
    zona: "Chapinero Alto",
    direccion: "Carrera 5 #67-30",
    precio: 380_000_000,
    area: 92,
    habitaciones: 2,
    banos: 2,
    parqueaderos: 1,
    imagen: "/propiedades/apt-chapinero-1.jpg",
    galeria: [
      "/propiedades/apt-chapinero-1.jpg",
      "/propiedades/apt-chapinero-2.jpg",
    ],
    descripcion:
      "Apartamento moderno con acabados premium, vista a los cerros y excelente ubicación a pocos pasos de la Zona G.",
    caracteristicas: ["Vista a los cerros", "Edificio con gimnasio", "Cocina integral", "Piso 8"],
    coordenadas: [-74.0537, 4.6486],
    destacada: true,
  },
  {
    id: "casa-usaquen",
    tipo: "Casa",
    titulo: "Casa familiar en Usaquén",
    zona: "Usaquén",
    direccion: "Calle 119 #6A-45",
    precio: 950_000_000,
    area: 280,
    habitaciones: 4,
    banos: 4,
    parqueaderos: 3,
    imagen: "/propiedades/casa-usaquen-1.jpg",
    galeria: ["/propiedades/casa-usaquen-1.jpg"],
    descripcion:
      "Casa de tres pisos con jardín privado, en uno de los sectores más exclusivos del norte de Bogotá.",
    caracteristicas: ["Jardín privado", "BBQ y zona social", "Cuarto de servicio", "Tres pisos"],
    coordenadas: [-74.0309, 4.6951],
  },
  {
    id: "ofi-santabarbara",
    tipo: "Oficina",
    titulo: "Oficina corporativa en Santa Bárbara",
    zona: "Santa Bárbara",
    direccion: "Avenida 19 #114-20",
    precio: 290_000_000,
    area: 75,
    parqueaderos: 2,
    imagen: "/propiedades/ofi-santabarbara-1.jpg",
    galeria: ["/propiedades/ofi-santabarbara-1.jpg"],
    descripcion:
      "Oficina amueblada en torre empresarial con recepción 24/7, ideal para empresas en crecimiento.",
    caracteristicas: ["Recepción 24/7", "Sala de juntas", "Aire acondicionado", "Piso 12"],
    coordenadas: [-74.0428, 4.6938],
  },
  {
    id: "apt-chico",
    tipo: "Apartamento",
    titulo: "Apartamento de lujo en Chicó Navarra",
    zona: "Chicó Navarra",
    direccion: "Carrera 11 #93-50",
    precio: 520_000_000,
    area: 115,
    habitaciones: 3,
    banos: 3,
    parqueaderos: 2,
    imagen: "/propiedades/apt-chico-1.jpg",
    galeria: ["/propiedades/apt-chico-1.jpg"],
    descripcion:
      "Amplio apartamento con balcón, en el corazón financiero del norte de Bogotá.",
    caracteristicas: ["Balcón privado", "Closet vestidor", "Cocina abierta", "Piso 14"],
    coordenadas: [-74.0497, 4.6764],
    destacada: true,
  },
  {
    id: "local-zonarosa",
    tipo: "Local",
    titulo: "Local comercial en Zona Rosa",
    zona: "Zona Rosa",
    direccion: "Calle 82 #12-15",
    precio: 180_000_000,
    area: 48,
    banos: 1,
    imagen: "/propiedades/local-zonarosa-1.jpg",
    galeria: ["/propiedades/local-zonarosa-1.jpg"],
    descripcion:
      "Local comercial en plena Zona Rosa, alto flujo peatonal y vitrinas a la calle.",
    caracteristicas: ["Vitrinas a la calle", "Alto flujo peatonal", "Bodega interna"],
    coordenadas: [-74.0566, 4.6680],
  },
  {
    id: "casa-cabrera",
    tipo: "Casa",
    titulo: "Casa de lujo en La Cabrera",
    zona: "La Cabrera",
    direccion: "Carrera 7 #88-30",
    precio: 1_400_000_000,
    area: 420,
    habitaciones: 5,
    banos: 5,
    parqueaderos: 4,
    imagen: "/propiedades/casa-cabrera-1.jpg",
    galeria: ["/propiedades/casa-cabrera-1.jpg"],
    descripcion:
      "Casa exclusiva con acabados de lujo, piscina y vista panorámica en La Cabrera.",
    caracteristicas: ["Piscina", "Vista panorámica", "Estudio", "Cuarto de cine"],
    coordenadas: [-74.0533, 4.6692],
    destacada: true,
  },
  {
    id: "apt-nogal",
    tipo: "Apartamento",
    titulo: "Apartamento en El Nogal",
    zona: "El Nogal",
    direccion: "Calle 76 #11-20",
    precio: 445_000_000,
    area: 105,
    habitaciones: 3,
    banos: 2,
    parqueaderos: 2,
    imagen: "/propiedades/apt-nogal-1.jpg",
    galeria: ["/propiedades/apt-nogal-1.jpg"],
    descripcion:
      "Apartamento luminoso con dos balcones en uno de los barrios más tranquilos del norte.",
    caracteristicas: ["Dos balcones", "Excelente luz natural", "Cocina remodelada"],
    coordenadas: [-74.0521, 4.6634],
  },
];

// Helpers
export const formatearPrecio = (precio: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(precio);

export const tipos = ["Todos", "Apartamento", "Casa", "Oficina", "Local"] as const;

export const zonas = Array.from(
  new Set(propiedades.map((p) => p.zona))
).sort();
