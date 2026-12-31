'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Tool } from '@/lib/playground';

/** The picture for a tool: a still, a silent loop, or the real thing on request. */
export default function ToolStage({ tool, priority }: { tool: Tool; priority?: boolean }) {
  const [live, setLive] = useState(false);
  const coverRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touched = useRef(false);

  // The button that was pressed unmounts, so hand focus to its opposite.
  useEffect(() => {
    if (touched.current) (live ? closeRef : coverRef).current?.focus({ preventScroll: true });
  }, [live]);

  const toggle = (next: boolean) => {
    touched.current = true;
    setLive(next);
  };

  if (tool.embed && live) {
    return (
      <div className="tool-stage is-live">
        <iframe src={tool.embed} title={`${tool.name}, live`} allow="autoplay" />
        <button ref={closeRef} type="button" className="tool-chip" onClick={() => toggle(false)}>
          Close
        </button>
      </div>
    );
  }

  const still = (
    <Image
      src={tool.image}
      alt={tool.imageAlt}
      width={1920}
      height={1080}
      priority={priority}
      sizes="(max-width: 1560px) 100vw, 1456px"
    />
  );

  if (tool.embed) {
    return (
      <div className="tool-stage">
        {still}
        <button
          ref={coverRef}
          type="button"
          className="tool-cover"
          onClick={() => toggle(true)}
          aria-label={`Try ${tool.name} here`}
          data-cursor="Try it"
        >
          <span className="tool-chip" aria-hidden="true">
            Try it here
          </span>
        </button>
      </div>
    );
  }

  return <div className="tool-stage">{tool.video ? <Loop tool={tool} /> : still}</div>;
}

/** Plays only while on screen. Under reduced motion it waits to be asked. */
function Loop({ tool }: { tool: Tool }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const wanted = useRef(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    wanted.current = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wanted.current) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    wanted.current = el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={tool.video}
        poster={tool.image}
        aria-label={tool.imageAlt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="tool-chip"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} the ${tool.name} clip`}
      >
        {playing ? 'Pause' : 'Play'}
      </button>
    </>
  );
}
