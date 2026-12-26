# Minimalist Interactive 3D 360° — Design System (`NGUYỄN HOÀNG DINH`)

Designed with `ui-ux-pro-max` (`styles.csv` #5/#7/#47/#55/#64 & `stacks/threejs.csv` pinned to `three@0.185.1`).

## Architecture
- **GitHub Profile (`README.md`)**: Exaggerated minimalism — renders only the seamless 144-frame (`24fps`, `900×420`, infinite loop) PBR-baked 3D 360° centerpiece (`assets/name-3d-360.webp`), clickable to launch the live interactive 360° WebGL studio.
- **Interactive 3D 360° Studio (`index.html`)**: Full-bleed OLED Dark (`#030508`) Three.js `v0.185.1` WebGL experience with `OrbitControls` (full 360° spherical drag + smooth damping + scroll/pinch zoom), pointer-tracking specular rim light, 4 PBR material finishes (*Obsidian Chrome*, *Solar Gold*, *Cyber Cyan*, *Liquid Glass*), `THREE.Timer`, `ResizeObserver`, `prefers-reduced-motion`, and explicit GPU resource disposal.
- **Vietnamese 3D Typography (`assets/fonts/name-vn.typeface.json`)**: Subsetted `Be Vietnam Pro ExtraBold` (6.7 KB) with complete Bézier glyph geometry for `NGUYỄN HOÀNG DINH` (including `Ễ` and `À`).
