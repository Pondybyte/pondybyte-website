# PondyByte

PondyByte's responsive digital studio website, built with React, Vite, Three.js,
React Three Fiber, Drei and GSAP.

## Development

```sh
npm install
npm run dev
```

Create and preview a production build with `npm run build` and `npm run preview`.

## Structure

- `src/components/` contains the reusable page sections and the lazy-loaded 3D hero.
- `src/data/projects.js` contains the reusable portfolio project list.
- `src/styles/global.css` contains the responsive design system and motion fallbacks.
- `public/assets/` contains the original PondyByte logo assets.

The hero uses a procedural 3D sculpture on capable desktop devices and a CSS
fallback on small, lower-powered, or reduced-motion devices. Pricing and contact
details are carried over from the original PondyByte website.

The visual system uses a light ivory palette with restrained blue glass surfaces.
Starter and Business display the current launch offers, while renewal prices,
package inclusions and project-scope conditions remain listed in the pricing section.
