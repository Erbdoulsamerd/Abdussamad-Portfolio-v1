'use client';

import { useRef, useState } from 'react';
import type { Film as FilmData } from '@/lib/projects';

/** A film with sound. Nothing downloads but the still until someone asks for it. */
export default function Film({ film }: { film: FilmData }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // play() has to be called inside the click, or iOS refuses to start with sound.
  const start = () => {
    const el = ref.current;
    if (!el) return;
    setStarted(true);
    el.play().catch(() => {});
    el.focus({ preventScroll: true });
  };

  return (
    <figure className="film">
      <div className="tool-stage">
        <video
          ref={ref}
          src={film.src}
          poster={film.poster}
          aria-label={film.alt}
          controls={started}
          tabIndex={started ? 0 : -1}
          playsInline
          preload="none"
          // SoundToggle listens for this, so two soundtracks never overlap.
          onPlay={() => window.dispatchEvent(new Event('film:play'))}
        />
        {!started ? (
          <button
            type="button"
            className="tool-cover"
            onClick={start}
            aria-label={`Play the film. ${film.alt}`}
            data-cursor="Play"
          >
            <span className="tool-chip" aria-hidden="true">
              Play the film
            </span>
          </button>
        ) : null}
      </div>
      <figcaption className="mono">{film.caption}</figcaption>
    </figure>
  );
}
