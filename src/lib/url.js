// Посилання з урахуванням base (GitHub Pages працює з підпапки /ElenGroup/)
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '') => `${base}/${String(path).replace(/^\//, '')}`;
