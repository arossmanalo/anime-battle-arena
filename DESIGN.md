---
name: Anime Battle Arena
description: Every screen is a page of this week's issue of a weekly shonen anthology.
colors:
  paper: "#ece4d2"
  paper-hi: "#f5efe2"
  paper-2: "#e0d6c0"
  paper-3: "#cfc3a8"
  ink: "#161412"
  ink-2: "#4b453c"
  ink-3: "#7a7264"
  red: "#c81e16"
  pink: "#f2b8c6"
  yellow: "#f4e04d"
  blue: "#1d4fb8"
  green: "#1d7a4a"
  hp: "#2f8f3e"
  hp-mid: "#c99a00"
  gold-text: "#8a5f00"
  arena-floor: "#221f1b"
  arena-tone: "#34302a"
  arena-team-you: "#5aa9ff"
  arena-team-foe: "#ff5a5a"
  arena-role-tank: "#6ea8ff"
  arena-role-damage: "#ff6a5a"
  arena-role-support: "#6dff9d"
  arena-ult: "#ffc23d"
  arena-energy: "#39a0ff"
  arena-danger: "#ff4d4d"
typography:
  display:
    fontFamily: "'Dela Gothic One', 'Archivo', sans-serif"
    fontSize: "clamp(48px, 7.6vw, 120px)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Dela Gothic One', 'Archivo', sans-serif"
    fontSize: "clamp(44px, 6.4vw, 84px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "'Dela Gothic One', 'Archivo', sans-serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "'Dela Gothic One', 'Archivo', sans-serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  lede:
    fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.5
  action:
    fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 800
    lineHeight: 1.1
  ui:
    fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.1
  label:
    fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 800
    lineHeight: 1.3
rounded:
  square: "0px"
  balloon: "50%"
  balloon-long: "40px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "64px"
  gutter: "14px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper-hi}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "12px 22px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-hi}"
  button-plain:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "12px 22px"
  button-plain-hover:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
  button-danger:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.red}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "12px 22px"
  button-danger-hover:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper-hi}"
  button-disabled:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink-2}"
  input:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "10px 12px"
  seg-button:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    padding: "9px 14px"
  seg-button-hover:
    backgroundColor: "{colors.yellow}"
  seg-button-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    padding: "6px 12px"
  nav-link-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  tag:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "3px 7px"
  panel:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "24px"
  tile:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "10px 6px 8px"
  tile-hover:
    backgroundColor: "{colors.paper-2}"
  tile-selected:
    backgroundColor: "{colors.yellow}"
  tile-rival:
    backgroundColor: "{colors.pink}"
  balloon:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.balloon}"
    padding: "18px 26px"
  skill-key:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    size: "56px"
  skill-key-ult:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper-hi}"
---

# Design System: Anime Battle Arena

## Overview

**Creative North Star: "Weekly Shonen Issue"**

Every screen is a page of this week's issue of a weekly shonen anthology. The ground is newsprint, everything is drawn in black ink, and content sits in manga panels: ink borders, paper gutters between them, square corners, no shadows. Whole regions are printed on coloured section paper (yellow, pink) the way an anthology marks its sections, and masthead red is the issue's own voice. A fighter's stage is screentone dots in that fighter's colour, and speed lines (focus lines) mark the panel the eye should land on first.

The world is still print. Pages do not lift, glow or fade on hover; a panel changes the paper it is printed on (paper to yellow, paper to ink). The one piece of real motion is the versus splash, where two panels slam together and the VS mark lands with a shake. Fighters are the content: sprites and kits lead, the page frames them.

There is one theme, light paper (`color-scheme: light`). The earlier dark theme was removed with the redesign. The issue changes every week: `issueNumber()` in `src/ui/info.ts` prints the calendar week as "No.N" in the masthead, and `coverFighter()` rotates the cover fighter through the roster once per seven-day epoch week. The two are computed separately and need not turn over on the same day. Hovering or focusing a chapter in the home contents puts that mode's fighter on the cover.

**Key Characteristics:**
- Newsprint paper ground, black ink text and borders, masthead red.
- Manga panels: 3px ink rule, 14px paper gutter, square corners, no box shadows.
- Section paper fills whole regions: yellow for selection and winners, pink for the rival side and the contents column.
- Screentone dots in each fighter's own colour on their stage; focus lines behind the hero panel.
- Dela Gothic One for mastheads and headings, Archivo for everything else, tabular figures throughout.
- Speech balloons carry fighters' voice lines.
- Fonts self-hosted from `public/fonts` (WOFF2, latin and latin-ext subsets); no font CDN.

## Colors

Warm newsprint neutrals and near-black ink, with five flat print inks used as whole fills rather than a single sparing accent.

### Primary
- **Masthead Red** (red): the issue's voice. The masthead and brand name, the primary button, the VS mark, the 404 numeral, links in hints and crumbs, the "this week's cover" flag, the ultimate key. Also the foe side (`--foe`), the damage role, low HP and the KO state.

### Secondary
- **Section Yellow** (yellow): printed regions that mean "this one". The cover panel ground, selected tiles, the active preview and team, the MVP award, the winning team, the ultimate skill card, hover fill for plain buttons, segments, accordion heads and mini buttons, and text selection.
- **Section Pink** (pink): the contents column on the home cover, the rival's tile on select screens, and the Duel mode row.

### Tertiary
- **Cobalt Ink** (blue): the player's side (`--you`), the tank role, the energy bar in the battle HUD, and the keyboard focus outline.
- **Forest Ink** (green): the support role, "alive" state and ally skill lines.
- **Health Green** (hp), **Ochre** (hp-mid): HP bar at over half and at a quarter to half; below a quarter it turns Masthead Red.
- **Dark Gold** (gold-text): text-safe gold for the "Second life" tag.

### Neutral
- **Newsprint** (paper): the page ground, the nav bar, the battle page, and text on ink fills.
- **Bright Paper** (paper-hi): the inside of panels, cards, tiles, inputs, balloons and HUD plates.
- **Aged Paper** (paper-2): wells, disabled buttons, tile hover, the Training mode row.
- **Kraft** (paper-3): 1px hairlines between table and stat rows only.
- **Ink** (ink): all text, every border and rule, active nav and segment fills, skill keys.
- **Ink 2** (ink-2): secondary text (series names, hints, meta lines, placeholders).
- **Ink 3** (ink-3): dashed borders of empty slots and disabled controls.

### Arena colors
The battle canvas (`src/game/theme.ts`) reuses the web palette for everything on paper: `COLORS` maps the HUD plates to paper-hi, plate borders and the arena frame to ink, wells to paper-2, HP to hp / hp-mid / red, the recent-damage chunk to yellow, energy to blue and the ultimate to red. The arena itself is a solid dark-ink panel (arena-floor) printed with a 12px offset screentone dot grid (arena-tone), framed by a 6px ink rule, with paper centre marks at low opacity; it stays dark so glow effects read. Marks drawn over the arena floor and effects, where ink would disappear, use `ARENA_COLORS`: lighter, saturated versions of the same meanings (arena-team-you, arena-team-foe, the three arena-role colours, arena-ult, arena-energy, arena-danger) plus paper for neutral marks.

### Named Rules
**The Section Paper Rule.** Colour fills a whole region, never a sliver. Selection, winners and the active side change the paper the panel is printed on; they do not add a coloured border, glow or badge to an otherwise plain panel.

**The Same Meaning Rule.** Blue is always the player, red always the foe; tank blue, damage red, support green. On the arena floor the meaning keeps its hue and moves to the ARENA_COLORS variant.

## Typography

**Display Font:** Dela Gothic One (with Archivo, sans-serif)
**Body Font:** Archivo, variable 100 to 900 (with Helvetica Neue, Arial, sans-serif)

**Character:** A heavy, squared Japanese-poster gothic for anything a manga would letter as a title, against a sturdy grotesque that does the reading and all the numbers. Dela is only ever weight 400; hierarchy in Archivo comes from weight (500 to 800), not colour.

### Hierarchy
- **Display**: the home masthead "Battle Arena" in red. Larger one-offs in the same voice: the fighter page name (clamp 56 to 104px, 0.92), the results title (clamp 76 to 180px, 0.88), the 404 numeral and the VS mark.
- **Headline**: page titles (`.page-header h1`).
- **Title**: section heads (contents, lineup, kit, team heads, fighter card names at 30px).
- **Title small**: card and skill heads, accordion heads, team counts, HUD-adjacent numbers.
- **Body**: running text, at 17px with 1.5 line height; long text capped at 62 to 68ch.
- **Lede**: page intros and mode-row copy in ink-2.
- **Action**: buttons and speech balloons, Archivo 800.
- **UI**: nav links, segments, tile and slab names, meta lines.
- **Label**: the smallest UI text (13px) for facts, role names, award values and badges.

### Named Rules
**The Lettering Rule.** Dela Gothic One sets titles, names and big numbers only (masthead, headings, fighter names, skill keys, scores, VS). It never sets a sentence, a button label in a normal button, or a table.

**The Tabular Rule.** The body carries `font-variant-numeric: tabular-nums`; headings switch it off. Stats, timers and scores line up.

## Layout

Pages sit in a centred column (max 1240px; narrow 860px; wide and the home cover 1440px) with side padding `clamp(16px, 4vw, 40px)`. Panels are separated by a 14px paper gutter (`--gutter`), like the white space between manga panels. Spacing follows a 4px-based scale (s1 to s8). Every page head ends in a 3px ink rule; the home masthead and the lineup end in an 8px ink rule, the heaviest line in the system.

The home cover is a 1.55fr / 1fr split: the cover panel left, the pink contents column right, collapsing to one column at 1100px. The duel select screen is three columns (player preview, roster grid, rival preview) and becomes previews-over-grid at 1100px. The lineup is a row of slabs whose height follows each fighter's HP, so the tankiest stand tallest. Below 980px all two-column splits stack; at 720px the nav wraps and its links scroll horizontally, and sprites scale down with `zoom`.

The battle page is full height: a paper bar with a 3px rule, then the canvas centred on newsprint.

## Elevation & Depth

Flat. There are no box shadows anywhere in the stylesheet. Depth is drawn the way a printed page draws it: ink rules around panels, a change of paper colour for state, and overlap (the cover name plate and flag sit on the cover art; tile badges hang over the tile edge). The pressed state of a button is a 2px downward shift, not a shadow. The keyboard key style (`kbd`) gets its depth from a 4px bottom border.

Ink strokes on type exist for legibility only, not elevation: the VS mark, the arena `impactStyle` text and the skill-bar cooldown numerals carry an ink stroke so they read over art and shading.

### Named Rules
**The Printed Page Rule.** Nothing floats. A panel is distinguished by its border and its paper, never by a shadow, blur or glow.

## Shapes

Square corners on every panel, button, input, tile, tag, segment and HUD plate (radius 0). The only curves are the ones manga itself draws: the speech balloon (an ellipse, `rounded.balloon`; long lines use `rounded.balloon-long` so text stays readable) with an inked tail, the fighter placeholder disc, and the loading spinner.

Borders come in a fixed set:
- **Rule** (3px solid ink): panels, cards, buttons, balloons, the nav and page heads.
- **Thin rule** (2px solid ink): inputs, segments, tiles, tags, bars and inner divisions.
- **Masthead rule** (8px solid ink): under the masthead and the lineup.
- **Hairline** (1px paper-3): between rows in tables and stat lists.
- **Dashed** (2px ink-3 or ink): empty slots, empty states, disabled buttons and tiles.

The versus splash cuts the screen with a diagonal `clip-path`, the one non-rectangular panel shape.

## Components

### Buttons
Heavy, inked and print-flat.
- **Shape:** square (0px), 3px ink rule.
- **Primary:** Masthead Red fill, bright paper text, Archivo 800 at 19px, 12px by 22px padding. Hover inks it black.
- **Plain:** bright paper fill, ink text; hover prints it yellow.
- **Danger:** bright paper with red text and a red rule; hover fills red.
- **Pressed:** moves down 2px. **Disabled:** aged paper, ink-2 text, dashed ink-3 border.
- **Transition:** background and colour only, 150ms ease-out.
- **Fight button:** the select screen's full-width primary button switches to Dela Gothic One at 36px (28px on phones).

### Segmented control
A row of buttons inside one 2px ink frame, divided by 2px ink rules. Hover yellow; the chosen segment is solid ink with paper text. A small variant shrinks padding and type.

### Tags
Archivo 800 at 12px, uppercase, 0.04em tracking, bright paper with a 2px border and text in the tag's own colour (`--tag`, defaults to ink). Used for skill kinds and fighter traits.

### Panels / cards
- **Corner Style:** square.
- **Background:** bright paper; yellow when it is the selected, active or winning one.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 3px ink rule.
- **Internal Padding:** 24px for cards; 16px for skills, teams and awards.

### Inputs / Fields
Bright paper, 2px ink rule, square, 10px by 12px padding, Archivo 500 at 17px, ink-2 placeholder, red caret. Focus uses the global focus ring.

### Focus
Every focusable element gets a 3px Cobalt Ink outline offset 3px (`:focus-visible`). The home chapters and lineup slabs show their hover fill on focus too.

### Navigation
A sticky running header on newsprint with a 3px rule underneath. The brand name in Dela at 24px in red with the issue line in ink-2 beside it. Links are Archivo 700 at 15px: hover draws a 2px ink box, the current page is solid ink with paper text.

### Fighter tiles
The roster picker cell: bright paper, 2px rule, portrait, name and role. Hover prints aged paper; selected prints yellow with a 3px rule; the rival's pick prints pink; unavailable is dashed with a greyed portrait. YOU and CPU badges (blue and red) hang over the corner.

### Fighter stage (signature)
A fighter's sprite always stands on screentone in their own colour: a 7px dot grid of the fighter's colour mixed 82% with ink, over bright paper. The fighter's colour is passed inline as `--c` (or `--accent`). Used by previews, roster cards, team slots, lineup slabs, the win panel and the versus splash. The fighter detail stage and the versus splash add focus lines on top, and the detail stage stands the sprite on a paper ground strip. The home cover panel is the exception: ink dots at 8px on yellow under focus lines, the same for every cover fighter.

### Speech balloon (signature)
A voice line is set in a balloon: bright paper, 3px ink rule, an elliptical outline, Archivo 800 at 19px centred, with a skewed square tail drawn by the same rule. Longer lines (fighter page quote, win line) use the 40px-radius long balloon, left-aligned, with the tail moved toward the speaker.

### Battle HUD
Paper plates on the canvas: bright paper rectangles with a 3px ink stroke. HP bars are an ink frame around an aged-paper well with a yellow trailing chunk and the HP colour on top; energy pips are blue, the ultimate meter red. The match timer is paper numerals in Dela on a solid ink box, turning yellow in the last 10 seconds. Text on plates uses ink with no outline; text over the arena uses Dela with an ink stroke.

### Versus splash
Two fighter panels on screentone and focus lines slide in from each side (260ms) and meet at a diagonal ink gutter; the red, ink-stroked VS mark slams down (220ms) and shakes three steps. Click skips it.

## Do's and Don'ts

### Do:
- **Do** draw every panel with the 3px ink rule and separate panels with the 14px paper gutter.
- **Do** show state by changing the panel's paper: yellow for selected, active and winning; pink for the rival; ink for the current nav item or segment.
- **Do** stand every fighter on screentone in their own colour, passed in as `--c` or `--accent`.
- **Do** set voice lines in a speech balloon.
- **Do** keep blue for the player and red for the foe everywhere, and switch to ARENA_COLORS for marks over the arena floor.
- **Do** limit transitions to background and colour at 150ms ease-out; keep big motion to the versus splash; honour `prefers-reduced-motion` (all animation and transition off).
- **Do** load fonts from `public/fonts`.

### Don't:
- **Don't** add box shadows, blur or glow to anything; the page is flat print.
- **Don't** round corners on panels, buttons, inputs, tiles or plates; only balloons, the placeholder disc and the spinner are round.
- **Don't** add a dark theme; the issue is printed on paper.
- **Don't** set sentences or table text in Dela Gothic One.
- **Don't** use ink on the arena floor or effects, where it disappears; use the ARENA_COLORS variant.
