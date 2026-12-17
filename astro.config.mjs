import { defineConfig } from 'astro/config';

// El sitio se publica en GitHub Pages desde la rama main, carpeta raíz:
// https://gabrielc086-jpg.github.io/cv-web/
export default defineConfig({
  site: 'https://gabrielc086-jpg.github.io',
  base: '/cv-web',
  output: 'static',
  trailingSlash: 'ignore',
});
