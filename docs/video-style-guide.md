# Video-Inspired Visual Language

Reference: supplied portfolio/reel video, reviewed frame-by-frame before implementation.

## Visual direction

The implementation translates the reference into an original portfolio system rather than copying its layout or assets.

### Palette

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#050505` | Near-black canvas |
| `--surface` | `#0A0A0A` | Elevated surfaces |
| `--text` | `#F5F5F2` | Primary typography |
| `--muted` | `#8F918C` | Secondary copy |
| `--accent` | `#C8FF3D` | Neon green actions, labels and system accents |
| `--orange` | `#FF7900` | Hero emphasis / energetic highlight |
| `--line-soft` | `rgba(255,255,255,.07)` | Hairline separators |
| `--line` | `rgba(255,255,255,.11)` | Interactive borders |

## Typography

- **Primary/display:** Inter, heavy weights 700–900.
- **Reference character:** oversized geometric sans-serif headings with tight tracking and compressed line-height.
- **Body:** Inter 400–600.
- **Optional editorial/serif direction:** DM Serif Display is loaded for later cinematic/editorial moments, but is not forced into every section.
- **Hero:** approximately `56–116px` using responsive `clamp()` sizing.
- **Section headings:** approximately `40–76px`.
- **Body:** approximately `16–21px` for hero/lead copy and `13px` for supporting UI copy.
- **Micro labels:** `9–11px`, uppercase, increased letter spacing.

## Motion language

The reference uses restrained UI motion with a cinematic ambient layer. The portfolio implements:

1. **Hero reveal:** opacity + upward translation using `cubic-bezier(.22,1,.36,1)`.
2. **Ambient drift:** slow green radial movement behind the hero.
3. **Energy sweep:** a broad, blurred green field moving diagonally through the composition.
4. **Glow breathing:** very slow scale/opacity modulation.
5. **Orange title pulse:** subtle, low-amplitude text glow.
6. **Interactive lift:** small hover translation on cards/buttons.
7. **Lab orbit:** restrained circular motion around the AI architecture.
8. **Reduced motion:** all continuous animation is disabled/reduced under `prefers-reduced-motion`.

## Composition

- Near-black full-bleed backgrounds.
- Large whitespace around hero typography.
- Hairline separators rather than heavy borders.
- Compact navigation with translucent blur.
- Rounded UI controls, generally 9–12px radius for cards and pill-shaped CTAs.
- Low-opacity glass/gradient surfaces instead of solid panels.
- Green is the functional/system color; orange is used sparingly for visual emphasis.

## Important implementation rule

The reel is the **visual reference**, not a source to reproduce literally. The portfolio keeps the visual grammar—dark cinematic canvas, oversized typography, neon accents, ambient motion and restrained UI—while using original content, architecture, interactions and layout.
