# Deep OLED Obsidian Spatial 3D — Design System Tokens

Generated and refined using `ui-ux-pro-max` Design Intelligence (`styles.csv`, `ui-reasoning.csv`, `colors.csv`, `typography.csv`, `ux-guidelines.csv`, `pro-rules.md`).

## Style Synthesis
- **Product Profile**: Portfolio / Personal (`#11`) + Developer Tool / IDE (`#81`)
- **Active Style Composition**:
  - **Dark Mode OLED (`#7`)**: Ultra-deep obsidian surfaces (`#030508` / `#06080F`) and pure `#000000` 3D depth ledges
  - **Dimensional Layering (`#46`)**: 4-tier Z-elevation, isometric 3D architecture stack, synced floating ground shadows
  - **Spatial UI / VisionOS (`#55`) + Glassmorphism (`#3`)**: 1px top specular highlights, sweeping diagonal frosted-glass glare beams
  - **Bento Box Grid (`#39`)**: Asymmetric modular cards (`16px–22px` corner radius), calibrated to GitHub's `832px` profile README column
  - **3D & Hyperrealism (`#5`) + Aurora UI (`#10`)**: Isometric 3D contribution towers and seamlessly looping 3D aurora horizon waves

## Color Tokens (Deep OLED Obsidian)
| Token | Hex | Usage | Contrast on `#05070C` |
|---|---|---|---|
| `--bg-oled` | `#030508` | Deep spatial stage & terminal canvas | Base |
| `--surface-card` | `#06080F` | Stats cards, section capsules, Bento base | Elevation Z1 |
| `--surface-elevated` | `#0A0E17` | Primary card gradient top & 3D deck backdrop | Elevation Z2 |
| `--surface-keycap` | `#141A27` | 3D beveled keycap & interactive pill top face | Elevation Z3 |
| `--shadow-ledge` | `#000000` | Pure black 3D extruded bottom bevel | Max depth |
| `--border-subtle` | `#182030` | Telemetry card & Bento rim border | Non-text frame |
| `--accent-primary` | `#FF6B00` | Signature brand orange (CTAs, 3D core cube) | 7.3:1 |
| `--accent-primary-bright` | `#FF7A1A` | Telemetry titles, glowing beams, dark typing text | 8.2:1 |
| `--accent-primary-lightmode` | `#C2410C` | Adaptive typing telemetry on GitHub Light `#FFFFFF` | 5.1:1 (AA+) |
| `--accent-secondary` | `#38BDF8` | Electric cyan (Backend / API / Telemetry icons) | 10.1:1 |
| `--accent-tertiary` | `#8B5CF6` | Spatial violet (Databases / Tools / Depth glow) | 6.1:1 |
| `--status-live` | `#34D399` | Live Open-to-Work radar ring & status KPI | 11.4:1 |
| `--text-primary` | `#F8FAFC` | Headings, card titles, primary labels | 19.6:1 (AAA) |
| `--text-secondary` | `#CBD5E1` | Body descriptions & telemetry values | 13.5:1 (AAA) |
| `--text-muted` | `#94A3B8` | Eyebrows, captions, metadata labels | 7.1:1 (AAA) |

## Typography (Cross-Platform Crisp Rendering inside GitHub `<img>` SVGs)
- **Display & UI**: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` (`text-rendering="geometricPrecision"`)
- **Code Terminal (`engineer.config.ts`)**: `'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace`
- **Layout Calibration**: `900px` native SVG viewBox; multi-column rows calibrated for GitHub's `832px` desktop profile column (`3 × 32.4%` Projects, `5 × 19.2%` Social Dock, zero inner anchor whitespace to prevent blue link-underline dots).

## 60 FPS Motion & Accessibility Discipline
- GPU-composited `transform` (`translateY`, `translateX`, `scale`) and `opacity` CSS keyframes + hardware-accelerated SVG SMIL `<animate>` / `<animateMotion>`.
- Every animated SVG respects `@media (prefers-reduced-motion: reduce)`.
- Zero GIFs, zero emoji structural icons, zero broken external links, meaningful `<title>` + `<desc>` + `alt` on every visual asset.
