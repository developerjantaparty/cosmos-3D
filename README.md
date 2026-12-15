# COSMOS 3D — Explore the Universe

A responsive React + Vite + Three.js universe exploration experience. It includes an interactive 3D scene, galaxy and solar-system modes, searchable celestial objects, scientific information panels, favorites, random discovery, and responsive layouts.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Deploy to GitHub + Vercel
1. Create a GitHub repository named `cosmos-3d`.
2. Extract this project and run `git init`, `git add .`, `git commit -m "Build COSMOS 3D"`.
3. Add your GitHub repository as `origin` and push the `main` branch.
4. In Vercel, choose **Add New → Project**, import the repository.
5. Vercel detects Vite. Use build command `npm run build` and output directory `dist`.
6. Deploy. No environment variables are required for the core experience.

## Controls
- Drag to orbit the 3D scene.
- Scroll / pinch to zoom.
- Click a rendered celestial object to open its information panel.
- Use the top navigation or destination cards to change sections.
- Search by object name and select a result.
- Save objects with the bookmark icon; favorites are stored in browser local storage.

## Notes on science and visuals
- The 3D scene is an artistic navigation visualization, not a scale model. Planet sizes, distances, galaxy positions and object placements are deliberately enhanced for visibility.
- Values shown in the directory are rounded reference values. Some quantities (such as star ages, galaxy masses, exoplanet-style estimates, and moon counts) are uncertain or catalogue-dependent and are labelled accordingly. Verify values against current NASA/ESA/JPL or peer-reviewed catalogues before using them in formal educational material.
- Sidereal rotation is labelled separately from a solar day where relevant.
- The star field and galaxy particle systems are procedural, so the app does not require large texture downloads.

## Next development steps
- Replace procedural planet meshes with licensed NASA/JPL texture maps.
- Add a dedicated orbital ephemeris layer using JPL Horizons data (with server-side caching and clear timestamp/source labels).
- Add true object-specific camera targeting and cinematic transitions.
- Integrate NASA APOD / image APIs through a server-side proxy; never expose a private API key in client code.
- Add WebGL capability detection and a static fallback for unsupported devices.
