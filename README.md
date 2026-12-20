# Shaurya Pathania — Mechanical Engineering & CAD Portfolio

Zero-dependency static portfolio built with plain HTML, CSS, and vanilla JavaScript. Designed for direct local viewing (`file://`) and GitHub Pages deployment.

## 1. Local Preview

Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari). No build step, Node.js, or local server is required.

## 2. Replacing Placeholder SVGs with Real Renders

1. Export renders from Autodesk Fusion 360, CATIA, Altair Inspire, or ANSYS Workbench at **1600–2000 px wide** (16:10 aspect ratio, e.g., `1600x1000` PNG or WebP).
2. Save the files inside `assets/<slug>/` using strictly **lowercase filenames with hyphens** (e.g., `assets/chakra/cover.png`).
3. Update `coverImage` and `gallery` in `data/projects.js` to point to the new filenames.

## 3. Adding Optional Interactive 3D Models (`.glb`)

1. Export your CAD assembly from Autodesk Fusion / CATIA / NX as **OBJ** or **FBX**.
2. Convert to `.glb` (for example in Blender) scaled **0.001 (mm to m)** with **+Y Up**.
3. Save as `assets/<slug>/model.glb` and set `glbSrc: "assets/<slug>/model.glb"` in `data/projects.js`.
4. Leave `glbSrc: ""` when no 3D model is attached—the page will only load `@google/model-viewer` when a non-empty `glbSrc` is present.

## 4. Updating Projects & Metrics

Edit `window.PROFILE` and `window.PROJECTS` in `data/projects.js`. Empty `resultsMetrics` arrays are cleanly omitted by the UI.

## 5. GitHub Pages Deployment (`https://infurnus19.github.io/`)

1. Create a public GitHub repository named **exactly** `infurnus19.github.io`.
2. Push the `main` branch of this folder to that repository.
3. In GitHub: **Settings -> Pages -> Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`**, Folder: **`/ (root)`**
4. Wait 1–2 minutes and visit `https://infurnus19.github.io/`.
