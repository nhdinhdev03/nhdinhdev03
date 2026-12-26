# Minimalist Interactive 3D 360° Spatial Showcase (v2) — `NGUYỄN HOÀNG DINH`

Designed with `ui-ux-pro-max` (`styles.csv` #5/#7/#47/#55/#64 & `stacks/threejs.csv` pinned to `three@0.185.1`).

## Two-Tier Architecture
- **GitHub Profile (`README.md`)**: Minimalist single centerpiece — displays `assets/name-3d-360.webp` (144 frames @ 24fps, `900×420`, infinite loop) baked directly from Three.js PBR. Clickable to launch the full interactive WebGL 3D studio.
- **Interactive 3D Spatial Studio (`index.html`)**:
  - **Clean 100% landing state**: Only the extruded 3D name `NGUYỄN HOÀNG DINH`, 2 tilted orbital rings, 4 orbiting polyhedral artifacts (*Octahedron* `ABOUT`, *Icosahedron* `STACK`, *TorusKnot* `WORKS`, *Dodecahedron* `CONNECT`), and a compact dual-cluster Micro-HUD.
  - **Raycasting + Zero Accidental Clicks**: Single shared `THREE.Raycaster`, invisible `1.7×` hitboxes for easy mobile tapping, strict `< 6px / < 300ms` Drag-vs-Click threshold, raycasting paused while dragging.
  - **Hover & Floating Label**: GPU-projected (`translate3d`) floating label pill, cursor switch, smooth scale/emissive lerp, and per-node orbit freeze on hover.
  - **Camera Fly-To & OLED Spatial HUD**: Frame-rate independent `THREE.MathUtils.damp()` diagonal fly-to with desktop right-drawer (`328–384px`) and mobile `< 768px` Bottom Sheet (`48vh`), instant drag interrupt, `Esc` / backdrop dismiss, arrow-key navigation, 1-tap Email Copy + Toast, and 4 PBR material finishes (*Obsidian Chrome*, *Solar Gold*, *Cyber Cyan*, *Liquid Glass*).
- **Decoupled Data (`data/profile.json`)**: Structured JSON for instant content edits without touching Three.js code (mirrored inline for `file://` local opens).
- **Vietnamese 3D Typography (`assets/fonts/name-vn.typeface.json`)**: Subsetted `Be Vietnam Pro ExtraBold` (6.7 KB) supporting `Ễ` and `À` with sharp beveled extrusion.
