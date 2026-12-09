import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROSTER, fighterById } from '../../data/fighters';
import type { FighterDef } from '../../sim/types';
import { Button, Sprite } from '../components/kit';
import { coverFighter, hexColor, issueNumber } from '../info';

/** The roster as a lineup: slab height follows health, so the tankiest fighters stand tallest. */
function Lineup() {
  const [hot, setHot] = useState<string | null>(null);
  const hp = ROSTER.map((d) => d.hp);
  const lo = Math.min(...hp);
  const hi = Math.max(...hp);
  return (
    <div className="lineup" role="list">
      {ROSTER.map((d) => {
        const h = 190 + ((d.hp - lo) / Math.max(1, hi - lo)) * 90;
        return (
          <Link
            key={d.id}
            to={`/roster/${d.id}`}
            role="listitem"
            className={`slab ${hot === d.id ? 'hot' : ''}`}
            style={{ ['--c' as string]: hexColor(d.color), ['--h' as string]: `${h}px` }}
            onMouseEnter={() => setHot(d.id)}
            onMouseLeave={() => setHot(null)}
            onFocus={() => setHot(d.id)}
            onBlur={() => setHot(null)}
            aria-label={`${d.name}, ${d.series}`}
          >
            <span className="slab-sprite">
              <Sprite def={d} size={132} anim={hot === d.id ? 'cast' : 'idle'} />
            </span>
            <span className="slab-name">{d.name}</span>
          </Link>
        );
      })}
    </div>
  );
}

interface Chapter {
  to: string;
  title: string;
  body: string;
  fact: string;
  /** Who steps onto the cover while this chapter is under the cursor. */
  star: string;
}

const CHAPTERS: Chapter[] = [
  { to: '/duel', title: 'Duel', body: 'You against one CPU. Every skill, the ultimate and the awakening are on your keys.', fact: '1 vs 1', star: 'sasuke' },
  { to: '/team', title: 'Team battle', body: 'Draft two to four a side, set the front line, then give the orders.', fact: '2v2 to 4v4', star: 'tanjiro' },
  { to: '/training', title: 'Training', body: 'A dummy, infinite energy and a damage meter.', fact: 'No clock', star: 'goku' },
  { to: '/roster', title: 'Roster', body: 'Every kit, passive and awakening, with the numbers.', fact: `${ROSTER.length} fighters`, star: 'gojo' },
];

export function Home() {
  const cover = coverFighter();
  const [chapter, setChapter] = useState<Chapter | undefined>();
  const star: FighterDef = chapter ? fighterById(chapter.star) : cover;
  const line = star.voiceLines.intro[0];

  return (
    <div className="cover-page">
      <header className="masthead">
        <h1 className="mast-title">Battle Arena</h1>
        <div className="mast-issue">
          <b>No.{issueNumber()}</b>
          Weekly anime crossover
          <br />
          {ROSTER.length} fighters in this issue
        </div>
      </header>

      <div className="cover">
        <section className="cover-art" style={{ ['--c' as string]: hexColor(star.color) }} aria-label={`${star.name}, ${star.series}`}>
          <span className="cover-flag">{chapter ? chapter.title : "This week's cover"}</span>
          <Sprite key={star.id} def={star} size={420} anim="idle" />
          {line && <p className="balloon">{line}</p>}
          <div className="cover-name">
            <b>{star.name}</b>
            <span>{star.series}</span>
          </div>
        </section>

        <nav className="contents" aria-label="Modes" onMouseLeave={() => setChapter(undefined)}>
          <h2>In this issue</h2>
          <div className="contents-start">
            <Button to={`/duel?player=${cover.id}`}>Fight as {cover.name}</Button>
            <Button to="/duel" variant="plain">
              Pick a fighter
            </Button>
          </div>
          <ol>
            {CHAPTERS.map((c) => (
              <li key={c.to}>
                <Link to={c.to} className="chapter" onMouseEnter={() => setChapter(c)} onFocus={() => setChapter(c)} onBlur={() => setChapter(undefined)}>
                  <span className="chapter-title">{c.title}</span>
                  <span className="chapter-fact">{c.fact}</span>
                  <span className="chapter-body">{c.body}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="lineup-head">
        <h2>The lineup</h2>
        <Link to="/roster">All {ROSTER.length} kits</Link>
      </div>
      <Lineup />
    </div>
  );
}
