# Roots design system

Rooted in nature, guided by evidence: forest green, gold as an accent, warm off-white paper, a serif
for headings and a plain sans-serif for everything else. Internal; `_config.yml` keeps this folder
out of the published site.

## Where things live

| What | Where |
| --- | --- |
| Colours, type, spacing, radii, motion | `src/styles/tokens.css` |
| Element defaults, focus ring, reduced motion | `src/styles/base.css` |
| Buttons, cards, stats, notices, tables, lists, disclosures | `src/styles/components.css` |
| Shared React components | `src/components/ui/` |
| Header, navigation, footer | `src/features/site/SiteLayout.css` |
| Home and content page layouts | `src/features/site/Site.css` |
| Diagrams and charts | `src/features/site/clean-air/CleanAir.css` |

Run `yarn dev` and open `/style-showcase/` to see every shared variant. The page exists only in
development.

## Rules

- Use semantic tokens (`--text`, `--accent`, `--border`). Put `data-theme="dark"` on a dark surface
  and buttons, links and focus rings inside it adapt.
- Gold is never body text on paper; use `--color-gold-ink` there. Text on gold is deep forest.
- One primary button per group. Links say what they do and carry no decorative arrows.
- Numbers mark real sequences only. Figures keep their unit, year and source, and
  estimates say "About" or "Nearly" rather than "~".
- The artwork belongs to the home page. Never use it as evidence or on other pages.
- Content must be visible without JavaScript and with reduced motion.

## Extensions to the original style guide

- `--font-size-h2-interior`: content pages have an H2 directly below the H1, so it stays smaller.
- `--font-size-h4`, `--font-size-stat`, `--color-forest-glow`, `--color-scrim`, `--shadow-floating`.
- `--chart-green`, `--chart-blue`, `--chart-amber`: the brand greens and gold alone are too close
  together for colour-blind readers, so charts add a blue. Every value is also printed as text.
- `--color-moss`: small labels (eyebrows) on light surfaces; they stay gold on dark ones.
- Content page intros stack the lead under the headline. From 800px the lead is regular weight and
  muted, where the style guide asks for semi-bold; small screens keep semi-bold.
- Section titles stack above their content at every width, and text fills the page width instead
  of the style guide's 65-75 character measure.
- The home hero runs edge to edge instead of inset with rounded corners. From 800px it shares the
  first screen with the three goals, set large (`--font-size-goal`) on a sage band.
- The full navigation starts at 1050px (it was 1024px).

## Home page artwork

`src/assets/coconut-earth-roots-original.jpeg` is the supplied `IMG_2275.jpeg`, byte for byte
(1086 x 1448, SHA-256 `f385ded104419cdb8d0e5ca6bb0c75764d65835e5dcd569dca9be22ddc01676a`; a test
checks it). Every other version was made from it with ImageMagick, with no retouching:

- `coconut-earth-roots-{480,768,1086}.{avif,webp}`: resized.

The "Everything is connected" band uses a second supplied picture,
`src/assets/coconut-earth-root-network-original.png` (byte for byte), as
`coconut-earth-root-network-{800,1280,1774}.{avif,webp}`: resized, not cropped.

The darkening behind the caption and beside the roots is CSS.
