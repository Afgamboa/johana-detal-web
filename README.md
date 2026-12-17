# Laboratorio Dental Johana Meneses

Sitio web profesional para un laboratorio dental en Cali, Colombia: presentación, servicios,
portafolio de trabajos en foto y video, y contacto directo por WhatsApp.

**Stack:** Angular 21 · PrimeNG 21 (tema Nepal sobre Aura) · TypeScript · CSS puro · sitio 100 % estático.

## Características

- **Inicio** con hero, presentación de Johana y portafolio.
- **Mis trabajos** en formato cinta: bucle continuo de fotos y videos (silenciados y en reproducción solo
  cuando son visibles), con pausa al pasar el cursor.
- **Servicios** en carrusel automático con flechas, indicadores, teclado y gestos táctiles.
- **Contacto** con WhatsApp, teléfono, correo, Instagram, dirección y horario.
- Botón flotante de WhatsApp con mensaje prellenado por servicio.
- Diseño elegante en tonos Nepal (gris azulado) y dorado, tipografías Cormorant Garamond y Jost.
- Animaciones suaves al hacer scroll y respeto de `prefers-reduced-motion`.
- Imágenes optimizadas (WebP, sin metadatos EXIF) y videos MP4 livianos sin audio.
- SEO básico (metas, Open Graph, `robots.txt`) y cabeceras de seguridad listas para el hosting.

## Requisitos

- Node.js 20.19 o superior (recomendado: LTS actual)
- npm 11

## Comandos

```bash
npm install      # instala dependencias
npm start        # desarrollo en http://localhost:4200
npm run build    # producción en dist/johana-detal-web/browser
npm test         # pruebas unitarias (Vitest)
```

## Estructura

```
public/                  Archivos estáticos que se copian tal cual al sitio
  images/                Fondo, logo y galería (WebP)
  videos/                Videos MP4 sin audio y sus posters (WebP)
  _headers               Cabeceras de seguridad y caché (Cloudflare Pages / Netlify)
  robots.txt
src/
  index.html             Metas, fuentes y favicon
  styles.css             Variables, tipografía, botones, animaciones y fondo
  app/
    data/site-info.ts    Textos, contacto, servicios y galería (único lugar a editar)
    pages/               home, services, contact
    layout/              header y footer
    shared/              botón de WhatsApp y directivas (reveal, autoplay-in-view)
    app.config.ts        Rutas, tema PrimeNG y scroll
```

## Editar el contenido

Casi todo se cambia en `src/app/data/site-info.ts`:

- **Contacto:** WhatsApp (con código de país, sin símbolos), teléfono, correo, Instagram, dirección y horario.
- **Servicios:** `title`, `description`, `image`, `imageAlt`, `imagePosition` y el mensaje de WhatsApp.
- **Galería:** lista de fotos y videos de "Mis trabajos".
- **Presentación:** texto y foto de la sección "Presentación".

### Agregar fotos y videos

1. Guarda los archivos en `public/images/gallery` o `public/videos`.
2. Fotos en **WebP**, de unos 1400 px de ancho como máximo y **sin metadatos** (GPS, fecha, dispositivo).
3. Videos en **MP4 H.264, sin audio**, de unos 720p y 2–3 MB como máximo. Agrega un poster en WebP.
4. Regístralos en `site-info.ts`.

> Antes de publicar fotos o videos de pacientes, confirma que tienes su autorización.

## Publicar

El resultado de `npm run build` (`dist/johana-detal-web/browser`) es un sitio estático. Requiere
redirigir cualquier ruta a `index.html`.

### Recomendado: Cloudflare Pages (o Netlify)

1. Sube el repositorio a GitHub.
2. Crea un proyecto desde ese repositorio con:
   - Comando de build: `npm run build`
   - Carpeta de salida: `dist/johana-detal-web/browser`
3. Activa la redirección SPA (`/* /index.html 200`) si el servicio no la aplica por defecto.
4. Conecta tu dominio. Las cabeceras de `public/_headers` se aplican automáticamente.

### GitHub Pages

No admite `_headers` ni redirección SPA. Compila con la ruta base del repositorio y copia
`index.html` como `404.html`:

```bash
npx ng build --base-href /nombre-del-repo/
```

## Seguridad

- Sitio estático: sin base de datos, formularios ni claves.
- `_headers` define política de contenido (CSP), HTTPS forzado, anti-clickjacking, `nosniff`,
  `Referrer-Policy` y `Permissions-Policy`.
- Las fuentes se cargan desde Google Fonts, ya permitido en la CSP. Si agregas otros servicios
  externos, actualiza la CSP en `_headers`.
- Ejecuta `npm audit` y actualiza dependencias de forma periódica.
- Activa la verificación en dos pasos en GitHub, el hosting y el registro del dominio.

## Antes de publicar

- [ ] Revisar datos de contacto en `site-info.ts`.
- [ ] Confirmar autorización de pacientes que aparezcan en fotos o videos.
- [ ] Agregar imagen de vista previa para redes (Open Graph, 1200×630) y `sitemap.xml` con el dominio final.
- [ ] Verificar las cabeceras en [securityheaders.com](https://securityheaders.com) una vez desplegado.

## Licencia

Contenido, imágenes y videos © Laboratorio Dental Johana Meneses. Todos los derechos reservados.
