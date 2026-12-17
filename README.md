# CV Web — Juan Gabriel Chavez Lopez

Página web de currículum vitae construida con [Astro](https://astro.build) (salida estática, sin framework de UI) y CSS moderno. Publicada en GitHub Pages desde la rama `main`, carpeta raíz.

- URL pública: `https://gabrielc086-jpg.github.io/cv-web/`
- Repositorio: `https://github.com/gabrielc086-jpg/cv-web`
- Correo: `gabrielc086@gmail.com`
- GitHub: [gabrielc086-jpg](https://github.com/gabrielc086-jpg)
- PDF descargable: `Curriculum_Vitae_Dos_Hojas-v3.pdf` (2 páginas, sin los proyectos de GABO_SSH3 ni el laboratorio virtual/ACS).

## Desarrollo local

Requisitos: Node.js 20 o superior y npm.

```bash
npm install
npm run dev
```

La web local queda en:

```text
http://localhost:4321/cv-web/
```

Otros comandos:

```bash
npm run build         # genera la carpeta dist/
npm run preview       # sirve la versión compilada
npm run build:pages   # compila y copia el sitio a la raíz para GitHub Pages
```

> `npm run build:pages` actualiza `index.html`, `_astro/`, `foto.jpg`, el PDF y `.nojekyll` en la raíz del repositorio. Esos archivos son los que sirve GitHub Pages.

## Editar el contenido

Todo el texto del CV está centralizado en `src/data/cv.ts`.

- Para reemplazar el PDF, coloca el nuevo archivo en `public/`, actualiza `pdfFile` en `src/data/cv.ts` y en `scripts/sync-root.mjs`, y ejecuta `npm run build:pages`.
- La foto de portada está en `public/foto.jpg`.

## Publicar cambios

```bash
npm run build:pages
git add .
git commit -m "Actualizar CV web"
git push
```

## Estructura

```text
cv-web/
├── index.html                  # sitio compilado (raíz, lo sirve GitHub Pages)
├── _astro/                     # CSS compilado (raíz)
├── foto.jpg                    # copia compilada (raíz)
├── Curriculum_Vitae_Dos_Hojas-v3.pdf
├── .nojekyll
├── astro.config.mjs
├── package.json
├── public/
│   ├── foto.jpg
│   ├── Curriculum_Vitae_Dos_Hojas-v3.pdf
│   └── .nojekyll
├── scripts/sync-root.mjs
├── src/
│   ├── components/
│   ├── data/cv.ts
│   ├── layouts/Layout.astro
│   ├── pages/index.astro
│   └── styles/global.css
└── _respaldo/                  # copias originales locales (ignorado por git)
```

## Notas

- `Curriculum_Vitae_Dos_Hojas-v2.pdf` está en `.gitignore` y no se sube al repositorio.
- `_respaldo/` contiene el `index.html` original, el PDF anterior y el `.docx` editado que generó el PDF nuevo. No se publica en GitHub porque está en `.gitignore`.
- El botón **Imprimir** usa los estilos de impresión del navegador y oculta la navegación.
- El botón **Descargar CV** apunta al PDF de 2 páginas.
