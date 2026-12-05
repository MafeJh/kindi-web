# Kindi Web

Sitio oficial de **Kindi** (accesorios intencionados + servicios de armonización energética), construido con Astro y desplegado en Netlify.

Consulta también [MARCA.md](./MARCA.md) para la guía viva de colores, tipografía, envíos y ritmo de Instagram (`@soplo_de_kindi`).

## Estructura

```
public/
  favicon.svg
  images/productos/       ← fotos de productos (proporción 4:5, JPG optimizado)
src/
  data/
    site.ts               ← configuración central (WhatsApp, pagos, envíos, intenciones)
    productos.json        ← catálogo de productos
    servicios.json        ← servicios de armonización energética y precios
  components/
    Header.astro
    Footer.astro
    PaymentMethods.astro  ← medios de pago con botón de copiar
    ConsultationBar.astro ← lista flotante de consulta múltiple por WhatsApp
  layouts/
    Layout.astro          ← SEO, Open Graph y estructura base
  pages/
    index.astro           (Inicio con hero visual, intenciones y destacados)
    productos.astro       (Catálogo con filtro por categoría, intención y orden)
    productos/[slug].astro (Página individual compartible para cada pieza)
    servicios.astro       (Servicios de armonización energética)
    como-comprar.astro    (Paso a paso, envíos, pagos y cuidados)
    404.astro             (Página de error personalizada)
  styles/
    global.css            ← paleta oficial, tipografía y estilos responsivos
```

## Cómo actualizar productos o servicios

Edita `src/data/productos.json` o `src/data/servicios.json`:

```json
{
  "nombre": "Pulsera corazón cuarzo",
  "categoria": "manillas",
  "descripcion": "Pulsera dorada ajustable con dije de cuarzo en forma de corazón.",
  "precio": "$15.000",
  "intencion": "proteccion",
  "imagen": "/images/productos/pulsera_cuarzo_en_corazon.jpg",
  "tags": ["cuarzos"],
  "galeria": []
}
```

- **Categorías válidas**: `cadenas`, `aretas`, `manillas`, `anillos`, `sets`, `dijes`.
- **Tags opcionales**: `["cuarzos"]` (hace visible la pieza también en el filtro *Cuarzos*).
- **Intenciones válidas** (o `null`): `proteccion`, `claridad`, `calma`, `vitalidad`, `abundancia`, `amor`.
- Cada producto con `imagen` genera automáticamente su propia URL en `/productos/<slug>` con vista previa (Open Graph) lista para compartir en Instagram y WhatsApp.

## Comandos locales

```bash
npm install
npm run dev       # servidor local en localhost:4321
npm run build     # genera el sitio estático en /dist
npm run preview   # previsualiza la build generada
```
