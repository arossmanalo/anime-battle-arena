# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The owner and their friends. Casual sessions in a desktop browser: picking favourite
fighters, trying matchups, showing off a new character or awakening, and arguing over the
results screen. Not built for strangers who need a tutorial funnel or store-page polish.

## Product Purpose

A fan-made, non-commercial anime auto-battler. Two fighters (or teams of 2 to 4) fight on
their own in a top-down arena; in a duel the player fires their fighter's skills, ultimate
and transformation live. Success is a match that is fun to watch and a results screen worth
talking about.

## Positioning

Crossover fights between fighters from different series, each with a real kit (skills, a
passive, an ultimate, an awakening form, a role), where the player's only job is timing.
Team mode is a fully AI fight where the player's decisions are the draft and the formation.

## Operating Context

- Modes: Duel (1P vs CPU), Team battle (2v2 to 4v4, free pick or snake draft, front/back
  line), Training (dummy, infinite energy, DPS panel).
- Screens (React, hash routes): home, play, duel select, team builder, training select,
  roster, fighter detail, how to play, battle host, results. A versus splash plays before
  every match.
- The battle itself is a Phaser 3 canvas with its own HUD (HP/energy/ult bars, skill bar,
  announcer, team HUD, training HUD).
- Played with keyboard: 1-4 skills, U ultimate, T transform, A auto, M mute, Esc pause,
  S speed in team mode.

## Capabilities and Constraints

- Stack: React 18 + react-router (hash routes) + framer-motion for the site; Phaser 3 for
  the battle; TypeScript; Vite. Simulation in `src/sim` is UI-free and tested with Vitest.
- Fighters are pixel-art sprite sheets with portraits; any fighter without art falls back to
  a placeholder disc. FX sprites per skill, generic effect otherwise.
- Roster (13): Naruto, Sasuke, Goku, Vegeta, Gojo, Tanjiro, Sukuna, Nezuko, Sakura, Broly,
  Erwin, Lelouch, Naofumi. Roles: tank, damage, support, hybrids allowed.
- One light paper theme. The dark theme was removed in the Weekly Shonen redesign.

## Brand Commitments

- Name: Anime Battle Arena.
- All characters belong to their owners; the project is not affiliated with or endorsed by
  them, and this disclaimer stays visible.
- The current pixel-menu look is not binding and is being replaced.

## Evidence on Hand

- Sprites, portraits and FX under `public/assets/`.
- Fighter kits, quips, intro and win lines in `src/data/fighters/`.
- No player counts, reviews or testimonials exist; none may be invented.

## Product Principles

1. The fighters are the content: their art and kits lead, the interface frames them.
2. Fast to a fight: from opening the page to a match should take a few clicks.
3. The results are the payoff and deserve as much care as the fight.
4. Keyboard first, mouse always works.
