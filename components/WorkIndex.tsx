'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/lib/projects';

type View = 'columns' | 'list' | 'grid';
const VIEWS: View[] = ['columns', 'list', 'grid'];

type Sort = 'default' | 'name' | 'date';
const SORTS: { id: Sort; label: string }[] = [
  { id: 'default', label: 'Original order' },
  { id: 'name', label: 'Name, A to Z' },
  { id: 'date', label: 'Date, newest first' },
];

/** Sorting is stable, so projects from the same year keep their original order. */
function sortProjects(projects: Project[], sort: Sort) {
  if (sort === 'name') return [...projects].sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'date') return [...projects].sort((a, b) => Number(b.year) - Number(a.year));
  return projects;
}

function SortMenu({ sort, onSort }: { sort: Sort; onSort: (s: Sort) => void }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      btnRef.current?.focus();
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('focusin', away);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('focusin', away);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  const current = SORTS.find((s) => s.id === sort)!.label;

  return (
    <div className="sort" ref={boxRef}>
      <button
        ref={btnRef}
        type="button"
        className={`sort-btn${sort !== 'default' ? ' on' : ''}`}
        aria-expanded={open}
        aria-controls="work-sort"
        aria-label={`Sort work. Now: ${current}`}
        onClick={() => setOpen((o) => !o)}
      >
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
        >
          <path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4" />
        </svg>
      </button>
      {open ? (
        <div className="sort-menu" id="work-sort" role="group" aria-label="Sort work by">
          {SORTS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={sort === s.id}
              onClick={() => {
                onSort(s.id);
                setOpen(false);
                btnRef.current?.focus();
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function WorkIndex({ projects }: { projects: Project[] }) {
  // Columns every visit. The toggle still switches views for the session, but
  // the choice is deliberately not remembered — the index always opens the same
  // way, for everyone.
  const [view, setView] = useState<View>('columns');
  const [sort, setSort] = useState<Sort>('default');
  const sorted = useMemo(() => sortProjects(projects, sort), [projects, sort]);
  const [preview, setPreview] = useState<string | null>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  /* floating hover preview, list view only */
  useEffect(() => {
    const el = floatRef.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let fx = 0, fy = 0, tx = 0, ty = 0, raf = 0;
    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      fx += (tx - fx) * 0.13;
      fy += (ty - fy) * 0.13;
      el.style.transform = `translate(${fx}px,${fy}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener('mousemove', move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', move);
    };
  }, []);

  return (
    <>
      <div className="idx-bar">
        <h2 className="lg" style={{ margin: 0 }}>
          Work<span className="accent">.</span>
        </h2>
        <div className="idx-tools">
          <SortMenu sort={sort} onSort={setSort} />
          <div className="seg" role="tablist" aria-label="Work view">
            {VIEWS.map((v) => (
              <button
                key={v}
                role="tab"
                aria-selected={view === v}
                onClick={() => setView(v)}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="idx" data-view={view}>
        {sorted.map((p) => (
          <Link
            key={p.slug}
            className="idx-item"
            href={`/work/${p.slug}`}
            data-cursor="Open case study"
            onMouseEnter={() => setPreview(p.cover)}
            onMouseLeave={() => setPreview(null)}
          >
            <span className="idx-thumb">
              <Image
                src={p.cover}
                alt={p.coverAlt}
                width={900}
                height={675}
                sizes="(max-width: 760px) 100vw, 33vw"
              />
            </span>
            <span>
              <span className="idx-ttl">{p.title}</span>
              <span className="idx-meta" style={{ marginTop: 10 }}>
                {p.tags.map((t) => (
                  <em key={t}>{t}</em>
                ))}
                <em className="accent" style={{ borderColor: 'var(--accent)' }}>
                  Case study
                </em>
              </span>
            </span>
            <span className="idx-yr">
              {p.year} · {p.place}
            </span>
          </Link>
        ))}
      </div>

      <div ref={floatRef} className={`idx-float${preview && view === 'list' ? ' on' : ''}`} aria-hidden="true">
        {preview && view === 'list' ? (
          <Image src={preview} alt="" width={600} height={450} sizes="300px" />
        ) : null}
      </div>
    </>
  );
}
