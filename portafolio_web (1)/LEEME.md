# Portafolio web · Esperanza Alvarado Núñez

Sitio estático (HTML, CSS y JavaScript). No necesita instalar nada.

## Cómo publicarlo en GitHub Pages (gratis)
1. En GitHub, crea un repositorio **público** (por ejemplo `portafolio`).
2. Sube TODO el contenido de esta carpeta a la raíz del repositorio (`index.html` debe quedar en la raíz).
   - Son 74 archivos, así que desde la web de GitHub (**Add file → Upload files**) puedes arrastrar todo de una vez, incluidas las carpetas. Incluye también el archivo oculto `.nojekyll`; si no te deja arrastrarlo, créalo vacío con **Add file → Create new file**.
3. Ve a **Settings → Pages**, elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
4. En uno o dos minutos tu sitio estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Qué editar
- `js/data.js`: textos de todos los proyectos (español e inglés), tu correo y tu LinkedIn.
  - Pega tu enlace de LinkedIn en `SITE.linkedin`. Mientras esté vacío, no aparece en ningún lado.
- `img/logo.jpg`: la imagen del menú. `img/foto-intervenida.jpg`: la foto de "Quién soy".
- `files/`: tu CV y tu portafolio en PDF (si los actualizas, mantén los mismos nombres).

## Cómo agregar imágenes a un proyecto
Los proyectos sin imágenes muestran bloques de color de relleno. Para poner las tuyas, en `data.js` agrega al proyecto un campo `cover` (la imagen de la galería) y pide ayuda para el resto de las imágenes de la página.

## Cómo agregar un número nuevo de La Lengua
1. Crea una carpeta nueva en `img/lalengua/` (por ejemplo `t6`) con `01.jpg`, `02.jpg`… y una `cover.jpg`.
2. En `data.js`, dentro de `collection` del proyecto La Lengua, agrega una línea como las otras.
