# Lumen

Interactive cell-biology lessons: work through stations on cell structure
and the membrane, with figures, sequence tasks and a check at the end of
each lesson.

## Run it

```sh
npm ci
npm run dev   # Vite dev server, port 5173 by default
```

## Layout

- `src/components/` — cell art and plates, membrane plate, lesson figures and checks
- `src/routes/lesson.$id.tsx` — one route per lesson

Exported from a Grok App Builder project.
