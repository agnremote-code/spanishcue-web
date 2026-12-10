# Social preview cards (og:image)

Art: ChatGPT image gen (2026-12-10), never provisional. Cards are 1200×630 JPEG in `public/social/`, wired in `app/social-preview.ts`.

```
PW=$(npm root -g)/playwright/index.mjs
PLAYWRIGHT_MODULE=$PW node scripts/social-preview/render.mjs /tmp/home.png art/home.webp "Para profesores de español" "Clases de español<br><em>listas para dar</em>" "Interactivas, del A1 al C2. Abres, compartes pantalla y enseñas." "Sin preparar|A1–C2|+380 clases" 54
PLAYWRIGHT_MODULE=$PW node scripts/social-preview/render.mjs /tmp/material.png art/material-ele.webp "Material ELE para profesores" "Material ELE<br><em>listo para clase</em>" "Fichas, ejercicios y clases interactivas del A1 al C2, con soluciones." "Fichas gratis|A1–C2|PDF" 56 "auto 100%"
PLAYWRIGHT_MODULE=$PW node scripts/social-preview/render.mjs /tmp/fichas.png art/material-ele.webp "Material ELE gratis" "Fichas ELE completas<br><em>con soluciones</em>" "Teoría, ejercicios y soluciones explicadas, del A1 al C2. En PDF, sin registro." "100 % gratis|PDF|A1–C2" 46 "auto 100%"
```
Art paths are relative to this folder. A changed card always gets a NEW filename (`-v4`…) so ChatGPT/WhatsApp/LinkedIn caches refresh.
