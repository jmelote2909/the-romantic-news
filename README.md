# THE ROMANTIC NEWS — Edición Digital Interactiva

Versión web móvil (PWA) en blanco y negro del periódico de aniversario **THE ROMANTIC NEWS** para Helena y Jesús, conectada mediante código QR con el periódico impreso.

---

## Enlaces y Código QR

- **Web pública (GitHub Pages):** https://jmelote2909.github.io/the-romantic-news/
- **Repositorio en GitHub:** https://github.com/jmelote2909/the-romantic-news
- **Archivos del QR (listos para imprimir):**
  - `qr-romantic-news.png` (`1000×1000 px`, para pegar directo en documentos o Canva)
  - `qr-romantic-news.svg` (formato vectorial sin pérdida de calidad)

> **Importante:** El código QR es estático y apunta siempre a `https://jmelote2909.github.io/the-romantic-news/`. **No caduca nunca y es 100% gratis.** Puedes actualizar la web cuantas veces quieras (añadir el Año 3, fotos, PDFs nuevos) y **el mismo QR impreso seguirá funcionando**.

---

## Estructura del proyecto

- `index.html` — Estructura principal de la aplicación móvil y cabecera del periódico.
- `styles.css` — Diseño en blanco y negro estilo prensa (compatible con Safari en iPhone).
- `data.js` — Contenido de todas las ediciones (Año 1, Año 2, noticias, crucigrama, clasificados, cartas y rutas a PDFs/fotos).
- `app.js` — Lógica interactiva (selector de edición, contador en vivo desde el 14/12/2024, lector modal, crucigrama, noticia editable por Helena, clasificados y confeti en blanco y negro).
- `manifest.json` — Configuración PWA para poder instalarla como app en el móvil.
- `assets/` — Carpeta para los PDFs y fotos:
  - `assets/aniversario 1.pdf`
  - `assets/aniversario 2.pdf`

---

## Cómo actualizar la web en el futuro (sin cambiar el QR)

### 1. Editar noticias o añadir un nuevo capítulo (Año 3, Año 4…)
1. Abre `data.js`.
2. Copia la estructura de la edición `2` dentro de `editions` y crea la clave `3` (con su `year`, `dateLabel`, `motto`, `pdfPath`, `articles`, `letter`, etc.).
3. En `index.html`, añade un nuevo botón en `.edition-switcher` con `data-year="3"` (por ejemplo: `Año 3 · 2027`).
4. Si quieres añadir un nuevo PDF, guárdalo en `assets/` y pon su ruta en `pdfPath` dentro de `data.js`.

### 2. Añadir fotos reales a las noticias
1. Guarda la imagen dentro de `assets/` (por ejemplo `assets/asturias.jpg`).
2. En `data.js`, cambia `photo: null` por `photo: './assets/asturias.jpg'` en la noticia correspondiente.
3. La web aplicará automáticamente el filtro en blanco y negro para mantener la estética del periódico.

### 3. Subir los cambios a GitHub Pages
Cada vez que modifiques algo, abre una terminal en esta carpeta y ejecuta:

```powershell
git add . ; git commit -m "Actualización del periódico" ; git push
```

En ~1 minuto GitHub Pages actualizará la web pública automáticamente y el QR seguirá abriendo la nueva versión.

---

## Cómo probar en local (antes de subir cambios)

1. Arranca un servidor local en la carpeta del proyecto:
   ```powershell
   npx --yes serve -l 5173
   ```
2. En tu PC abre `http://localhost:5173`.
3. En tu móvil (iPhone o Android, conectado al mismo Wi-Fi), abre `http://TU_IP_LOCAL:5173` (puedes ver tu IP con `ipconfig` en PowerShell).

---

## Uso en iPhone (iOS Safari)

- Funciona directamente al escanear el QR con la cámara del iPhone.
- Si en Safari se pulsa **Compartir → "Añadir a pantalla de inicio"**, la web se guarda como una aplicación más en el teléfono.
- El botón de descargar PDF abre/descarga el archivo de la edición seleccionada.
