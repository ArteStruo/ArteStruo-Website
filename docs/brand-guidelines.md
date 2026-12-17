# Varietic Solutions — brand guidelines

## Idea

Many services, one solution. The mark is a "V" whose first arm is one solid
stroke and whose second arm splits into three coloured strips. The strips are the
variety (websites, apps, software, AI, automation); the shared base is the single
team that brings them together.

## Logo

| Variant | File | Use |
|---|---|---|
| Mark, colour | `public/brand/varietic-mark.svg` | Light grounds, favicon, app icon |
| Mark, reversed | `public/brand/varietic-mark-reversed.svg` | Dark grounds (the ink arm turns paper) |
| Lockup | mark + "Varietic" (Funnel Display 600) + "Solutions" (400, muted) | Nav, footer, documents |

- Clear space: the width of one arm (about a quarter of the mark's height) on every side.
- Minimum size: mark 16px; lockup 120px wide. Below 380px screens the nav drops "Solutions".
- Never recolour the strips, reorder them, add gradients, shadows or outlines, or stretch the mark.

## Colour

| Role | Name | Hex | Use |
|---|---|---|---|
| Ink | Evergreen ink | `#12201e` | Text, the mark's first arm, the dark band |
| Ground | Paper | `#f5f2ee` | Page background |
| Surface | Warm stone | `#ebe6df` | Alternate section ground |
| Accent | Vermilion | `#c8441d` (UI) / `#d4471f` (mark) | Buttons, links, focus; white text passes 4.5:1 |
| Support | Amber | `#e9a23b` | Mark strip, small highlights only, never text |
| Support | Teal | `#1e7f72` | Mark strip, diagrams, status |
| Muted | Slate | `#545e5b` | Secondary text |

No violet or lavender anywhere in the brand.

## Type

- Headings: Funnel Display, 400–500, tight tracking (-0.04em at hero size).
- Text: Funnel Sans, 400; 500 for buttons and labels.
- Labels and UI data: DM Mono, 400–500.
- Sentence case everywhere.

## Voice

Plain, confident and specific. Say what gets built and what it does for the
business, in short sentences. No hype words, no "solutions-speak": the company
name already says "solutions", so the copy never has to.

## 3D mark

The hero scene (`components/HeroScene.tsx`) extrudes the same four polygons as
the SVG: a lacquered ink arm in front, three satin strips behind it. The pieces fly
in from different directions and lock together, then the strips breathe in turn
while five small shapes, one per service, orbit the mark.
