// @ts-check
import { defineConfig } from 'astro/config';

// Поки сайт живе на GitHub Pages: https://oleksandr2024savchenko.github.io/ElenGroup/
// Коли підключимо власний домен — змінити `site` і прибрати `base`.
export default defineConfig({
  site: 'https://oleksandr2024savchenko.github.io',
  base: '/ElenGroup',
  trailingSlash: 'ignore',
});
