# Portafolio · Eimy Ruiz (React + Next.js)

Portafolio en tonos vino, rosa y crema, con arcos para la foto, ramas doradas y esferas 3D. Hecho con **Next.js (App Router) y React**,
más **Motion** (animaciones), **Lenis** (scroll suave), **Three.js + React Three Fiber** (esferas de la portada) y **Lucide** (iconos).

## 1. Verlo en tu computador

Necesitas [Node.js](https://nodejs.org) 18.18 o superior (recomendado: la versión LTS).

```bash
npm install
npm run dev
```

Abre **http://localhost:3000**. Cada cambio que guardes se ve al instante.

## 2. Qué editar

| Qué | Dónde |
| --- | --- |
| Correo, GitHub, LinkedIn, WhatsApp, CV, frases del hero, habilidades y proyectos | `src/data/portfolio.js` |
| Tu foto principal | `public/assets/foto.jpg` (aparece sola dentro del arco de la portada) |
| Foto de "Sobre mí" | `public/assets/foto-sobre-mi.jpg` (si no existe, usa `foto.jpg`) |
| Capturas de proyectos | guárdalas en `public/assets/proyectos/` y en `portfolio.js` agrega al proyecto `image: "assets/proyectos/educan.jpg"`; mientras no haya imagen se muestra un dibujo decorativo |
| Tu CV en PDF | `public/assets/CV-Eimy-Ruiz.pdf` y en `portfolio.js` pon `cv: "assets/CV-Eimy-Ruiz.pdf"` |
| Pasos de "Cómo trabajo" | `PROCESS` en `src/data/portfolio.js` |
| Línea de tiempo | `TIMELINE` al final de `src/data/portfolio.js` |
| Colores y tamaños de letra | variables al inicio de `src/app/globals.css` |

**Importante:** cambia `tucorreo@gmail.com` por tu correo real en `portfolio.js`.

## 3. Cómo está organizado

```
src/
  app/            layout (fuentes, metadatos), página y estilos globales
  components/     una pieza por sección (Hero, About, Skills, Projects, Contact...)
  hooks/          hooks propios (scroll, clases del body)
  data/           contenido editable
  lib/            utilidades y efectos del cursor
public/assets/    foto y CV
```

## 4. Publicarlo en GitHub Pages

El proyecto se exporta como sitio estático (`output: "export"`).

1. Crea un repositorio llamado **`eimyruiz.github.io`** y sube todo el proyecto a la rama `main`.
2. En GitHub: *Settings → Pages → Source: GitHub Actions*.
3. Cada `git push` a `main` construye y publica solo (ya está el archivo `.github/workflows/deploy.yml`).

Si el repositorio tiene **otro nombre** (por ejemplo `portafolio`), la página queda en
`https://eimyruiz.github.io/portafolio/`. En ese caso descomenta la línea `NEXT_PUBLIC_BASE_PATH` del workflow
y escribe `/portafolio`. Para probarlo en local: `NEXT_PUBLIC_BASE_PATH=/portafolio npm run build`.

Para revisar el sitio ya construido: `npm run build` y luego `npm start` (sirve la carpeta `out`).

## 5. Detalles de accesibilidad

- Respeta `prefers-reduced-motion` (sin animaciones).
- Menú, pestañas y ventana de proyecto funcionan con teclado (Esc cierra).
