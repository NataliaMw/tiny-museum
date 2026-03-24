# Tiny Museum

A personal 3D art gallery that lives in your browser. Upload your images and watch them appear as framed artwork on the walls of an atmospheric, dimly-lit gallery room.

## Features

- **3D Gallery Room** — Walk through a moody, museum-like space with textured walls and wooden floors
- **Dynamic Art Placement** — Uploaded images are automatically arranged across four walls with proper spacing
- **Spotlight Lighting** — Each artwork gets its own warm spotlight, creating dramatic gallery lighting
- **Drag & Drop Upload** — Add images by dragging them onto the upload panel or clicking to browse
- **Reorderable Collection** — Drag artworks in the side panel to rearrange their wall positions
- **Persistent Storage** — Your gallery is saved to localStorage and restored on reload
- **Orbit Controls** — Navigate the 3D space by clicking and dragging to rotate, scrolling to zoom

## Tech Stack

- [Next.js](https://nextjs.org) with App Router
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) — React renderer for Three.js
- [Drei](https://github.com/pmndrs/drei) — Useful helpers for R3F
- [Three.js](https://threejs.org) — 3D graphics engine
- [Tailwind CSS](https://tailwindcss.com) — Utility-first styling

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and click the gallery icon in the top-right corner to start adding artwork.

## Gallery Capacity

The gallery supports up to 14 artworks distributed across four walls:
- Front wall: up to 4 pieces
- Back wall: up to 4 pieces
- Left wall: up to 3 pieces
- Right wall: up to 3 pieces

## License

MIT
