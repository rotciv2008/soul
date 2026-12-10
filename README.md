# Soul Experience — sitio web

Sitio estático one-page creado siguiendo el skill `agency-static-web-builder`.

## Estructura

- `index.html`: contenido, secciones, metadatos SEO y datos estructurados.
- `css/styles.css`: diseño adaptable, paleta y tipografía.
- `js/main.js`: configuración central de WhatsApp y menú móvil.
- `assets/`: fotografías y favicon.

## Añadir las fotografías

Copia tus cuatro fotos dentro de `assets/` con estos nombres exactos:

- `foto1.jpeg` — portada / hero.
- `foto2.jpeg` — sección Nuestra experiencia.
- `foto3.jpeg` — fotografía junto a la carta.
- `foto4.jpeg` — experiencias y comunidad.

No cambies los nombres ni las extensiones. Si tus imágenes tienen otra extensión, conviértelas a JPEG o actualiza las rutas en `index.html` y `css/styles.css`.

## Ediciones frecuentes

- **Precios y productos:** busca ` [6] CARTA / MENÚ ` en `index.html`.
- **WhatsApp:** cambia `whatsapp` en el objeto `CONFIG` de `js/main.js`.
- **Dirección y horarios:** actualiza el texto visible en `index.html` y los datos estructurados JSON-LD del `<head>`.
- **Colores:** cambia las variables de `:root` al inicio de `css/styles.css`.
- **Dominio:** al publicar en un dominio definitivo, actualiza `canonical`, `og:url`, `og:image`, `twitter:image`, `url` e `image` del JSON-LD, además de `sitemap.xml`.

## Publicación

Es un sitio estático: puedes desplegar la carpeta en Vercel, Netlify o GitHub Pages. No requiere instalación de dependencias ni proceso de compilación.

## Nota de contenido

La carta incluye los 19 productos y precios suministrados para Bebidas calientes. Las demás categorías se muestran como parte de la oferta del café, sin inventar productos o precios no entregados.
