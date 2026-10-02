# Lumen — The Living Cell

A visual atlas of cell biology: seven stations, from the size of a cell to the
way it divides. Read a little, then work the model. Knowledge checks stay
marked in the browser.

## Stack

React 19 + TanStack Start/Router, Tailwind CSS v4, Vite. Zero backend — course
content lives in `src/lib/course.ts`, progress in `localStorage` via zustand.

## Develop

```sh
npm install
npm run dev      # start the dev server
```

## Validate

```sh
npm run typecheck
npm run lint
npm test         # scaffold tests + content regression suite (src/lib/course.test.ts)
npm run build
```

## Project layout

- `src/lib/course.ts` — lessons, quiz questions, organelles, scale stops
- `src/lib/membrane.ts` — membrane permeability data
- `src/components/stations/` — one interactive per lesson (scale ruler,
  membrane plate + transport lab, organelle explorer, …)
- `src/routes/lesson.$id.tsx` — lesson page: header, station, knowledge check
