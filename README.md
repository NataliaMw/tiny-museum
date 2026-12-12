# Tiny Museum

A dimly lit 3D gallery in your browser that hangs your own pictures.

![A dark gallery room with four framed pictures on the wall, each under its own warm spotlight](./docs/screenshot.png)

Live: https://nataliamw.github.io/tiny-museum/

Drop in images and they are framed and hung on the walls, each with its own spotlight. Drag to look around, scroll to move closer. Your gallery is saved in your browser, so it is still there when you come back.

## Use it

- Click the gallery icon in the top-right corner, then drop images on the panel or click to browse.
- Drag entries in the list to change where they hang.
- Up to 14 pieces: 4 on the back wall, 4 on the front, 3 on each side wall.
- Large photos are shrunk to 1024 px on the long edge before they are saved, so a full camera roll does not fill the browser storage.
- Nothing is uploaded anywhere. Pictures stay in `localStorage` on your machine.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Other scripts: `npm test`, `npm run lint`, `npm run build` (static export into `out/`).

Built with Next.js, React Three Fiber, drei and Three.js. The wall layout lives in `src/lib/layout.ts` and has tests.

The screenshot uses generated placeholder pictures, not art.

## What I would do next

Walk with the keyboard instead of orbiting from one spot, and give each frame a small caption you can edit.

Built by Natalia Mawyin in Guayaquil.

## License

MIT
