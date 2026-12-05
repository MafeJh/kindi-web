import todosLosProductos from './productos.json';

export interface Producto {
  nombre: string;
  categoria: string;
  descripcion: string;
  precio: string;
  intencion: string | null;
  imagen: string | null;
  tags?: string[];
  galeria?: string[];
}

export interface ProductoConSlug extends Producto {
  slug: string;
  imagen: string;
  precioNum: number;
}

export const SITE = {
  name: 'Kindi',
  tagline: 'Accesorios intencionados',
  motto: 'Hechos para brillar en equilibrio',
  description:
    'Accesorios intencionados con cuarzos terapéuticos y servicios de armonización energética. Entregas en Sabaneta y Medellín, y envíos a toda Colombia.',
  url: 'https://kindi-web.netlify.app',
  defaultOgImage: '/images/productos/pulsera_cuarzo_en_corazon.jpg',
  whatsappNumber: '573197079603',
  whatsappDisplay: '319 707 9603',
  instagramHandle: '@soplo_de_kindi',
  instagramUrl: 'https://www.instagram.com/soplo_de_kindi/',
  ubicacion: 'Sabaneta y Medellín, Antioquia',
  envios: {
    local: 'Entregas en Sabaneta y Medellín por Uber o DiDi.',
    nacional: 'Envíos al resto de Colombia por Interrapidísimo y mensajería aliada.',
    politica: 'El envío corre por cuenta del cliente. En compras superiores a $150.000, el envío es gratis.',
  },
  mediosDePago: [
    {
      id: 'nequi',
      label: 'Nequi',
      value: '319 707 9603',
      copyValue: '3197079603',
      icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
    },
    {
      id: 'bancolombia',
      label: 'Ahorros Bancolombia',
      value: '511-248-55105',
      copyValue: '51124855105',
      icon: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    },
    {
      id: 'llave',
      label: 'Llave',
      value: '@MJH729',
      copyValue: '@MJH729',
      icon: '<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    },
  ],
} as const;

export const INTENCIONES: Record<
  string,
  { key: string; label: string; subtitle: string; icon: string }
> = {
  proteccion: {
    key: 'proteccion',
    label: 'Protección',
    subtitle: 'Resguardo energético, arraigo y escudo suave para tu día.',
    icon: '<path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6z"/>',
  },
  claridad: {
    key: 'claridad',
    label: 'Claridad',
    subtitle: 'Mente serena, enfoque intuitivo y limpieza energética.',
    icon: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',
  },
  calma: {
    key: 'calma',
    label: 'Calma',
    subtitle: 'Paz interior, descanso emocional y armonía cotidiana.',
    icon: '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>',
  },
  vitalidad: {
    key: 'vitalidad',
    label: 'Vitalidad',
    subtitle: 'Energía renovada, equilibrio de chakras y bienestar.',
    icon: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  },
  abundancia: {
    key: 'abundancia',
    label: 'Abundancia',
    subtitle: 'Prosperidad, apertura de caminos y magnetismo.',
    icon: '<path d="M12 2L4 9l8 13 8-13-8-7z"/><path d="M4 9h16"/>',
  },
  amor: {
    key: 'amor',
    label: 'Amor',
    subtitle: 'Amor propio, ternura y apertura del corazón.',
    icon: '<path d="M12 20s-8-5-8-11a5 5 0 019-3 5 5 0 019 3c0 6-8 11-8 11z"/>',
  },
};

export const CAT_LABELS: Record<string, string> = {
  cadenas: 'Cadenas',
  aretas: 'Aretas',
  manillas: 'Manillas',
  anillos: 'Anillos',
  sets: 'Sets',
  dijes: 'Dijes y piedras',
};

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function parsePrice(precio: string): number {
  const digits = precio.replace(/[^\d]/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

export function getIntentLabel(intent: string | null): string | null {
  if (!intent) return null;
  return INTENCIONES[intent]?.label ?? intent;
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getVisibleProducts(): ProductoConSlug[] {
  const usedSlugs = new Set<string>();
  return (todosLosProductos as Producto[])
    .filter((p): p is Producto & { imagen: string } => Boolean(p.imagen))
    .map((p) => {
      let slug = slugify(p.nombre);
      let i = 2;
      while (usedSlugs.has(slug)) {
        slug = `${slugify(p.nombre)}-${i++}`;
      }
      usedSlugs.add(slug);
      return {
        ...p,
        slug,
        precioNum: parsePrice(p.precio),
      };
    });
}
