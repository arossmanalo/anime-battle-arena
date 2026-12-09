---
version: 1
slug: "src-ui"
primary_target: "src/ui"
related_targets: ["src/game/hud"]
---

# Surface brief: the whole game UI (site + battle HUD)

Scope: every React screen in src/ui (home, play, duel, team, training, roster, fighter detail, how to play, battle host, results, 404), the versus splash, and the Phaser battle HUD (src/game/hud, src/game/theme.ts). Mode: Experience for home and the splash; Operate for select screens, team builder, roster, results and the HUD.

Audience and job: the owner and friends, casual desktop sessions; get to a fight fast, compare fighters, argue over results.

## Direction contract

THESIS: Every screen is a page of this week's issue of a weekly shonen anthology. Refuses the dark esports select-screen and the retro pixel menu.

OWN-WORLD: Newsprint ground (#ece4d2), black ink (#161412), masthead red, coloured section paper (pink, yellow) for whole regions. Manga panels: 3px ink borders, paper gutters, square corners, no shadows. Screentone dots in each fighter's colour for their stage; speed lines for focus. Dela Gothic One for mastheads and headings, Archivo for text and numbers. Speech balloons carry voice lines.

STORY: The visitor sees this week's cover fighter, reads the contents (Duel, Team battle, Training, Roster) and starts a fight in one click; select screens read as panel pages, results as the reader poll that ranks who carried the fight.

FIRST VIEWPORT: Home: a red Dela masthead "Battle Arena" across the top with the issue line; left two-thirds a yellow screentone cover panel with speed lines and the week's cover fighter large, their intro line in a speech balloon; right third a pink contents column listing the four modes with a primary "Start a duel" action at the top.

FORM: Weekly Shonen Issue, position 1 on the ordered list (IMPECCABLE'S PICK, chosen by the user over the rolled direction). seed:82c35191b21c4d2c

Signature interaction: the cover fighter changes with the week; hovering a contents chapter swaps the cover panel's fighter to that mode's cast. Motion grammar: the versus splash is a two-panel page that slams together; everything else is still print.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
