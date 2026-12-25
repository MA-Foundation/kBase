import React from 'react';
import Link from '@docusaurus/Link';
import {TECHNOLOGIES} from '../data/technologies';

const COLS = 5;
const MAX_ITEMS = 15; // Максимум 3 строки по 5 элементов

function chunkRows(items, size) {
  const rows = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows.length > 0 ? rows : [[]];
}

export default function QuickAccessSection() {
  const visibleTechnologies = TECHNOLOGIES.slice(0, MAX_ITEMS);
  const rows = chunkRows(visibleTechnologies, COLS);

  return (
    <section
      id="quick-access"
      className="relative border-b border-[var(--kb-grid)] bg-[var(--kb-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[var(--kb-grid)] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:pb-6">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--kb-accent)]">
            01 // Навигация по базе
          </p>
          <div className="mt-2">
            <h2 className="kb-section-title">Быстрый доступ</h2>
          </div>
        </div>

        <span className="font-mono text-xs text-[var(--kb-muted)]">
          [ ДОСТУПНО ТЕХНОЛОГИЙ: {TECHNOLOGIES.length} ]
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:gap-4">
        {rows.map((row, rowIndex) => {
          const emptyCount = COLS - row.length;

          return (
            <div
              key={rowIndex}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
            >
              {row.map((tech) => (
                <Link
                  key={tech.id}
                  to={tech.href}
                  className="kb-card-link group relative flex h-36 flex-col items-center justify-center gap-3 border border-[var(--kb-grid)] bg-[var(--kb-surface)] p-4 transition duration-150 hover:border-[var(--kb-accent)] sm:h-40 sm:gap-4 sm:p-6 lg:h-44"
                >
                  <span className="pointer-events-none absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-transparent transition group-hover:border-[var(--kb-accent)]" />
                  <span className="pointer-events-none absolute right-0 bottom-0 h-2 w-2 border-r-2 border-b-2 border-transparent transition group-hover:border-[var(--kb-accent)]" />

                  <img
                    src={tech.logoUrl}
                    alt={tech.name}
                    loading="lazy"
                    className={`h-11 w-11 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-14 sm:w-14 ${
                      tech.invertInDark ? 'dark:invert' : ''
                    }`}
                  />

                  <span className="text-center font-sans text-sm font-medium tracking-tight text-[var(--kb-text)] sm:text-base">
                    {tech.name}
                  </span>
                </Link>
              ))}

              {Array.from({length: emptyCount}).map((_, emptyIdx) => {
                const progress = (emptyIdx + 1) / (emptyCount + 1);
                const cellOpacity = Math.max(0.08, 0.72 * (1 - progress * 0.85));

                return (
                  <div
                    key={`empty-${rowIndex}-${emptyIdx}`}
                    aria-hidden="true"
                    style={{
                      opacity: cellOpacity,
                      maskImage:
                        'linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.28) 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.28) 100%)',
                    }}
                    className="pointer-events-none hidden h-44 select-none flex-col items-center justify-center gap-4 border border-dashed border-[var(--kb-grid-strong)] bg-[var(--kb-surface)]/50 p-6 lg:flex"
                  >
                    <div className="h-14 w-14 border border-dashed border-[var(--kb-grid)] bg-[var(--kb-surface-muted)]/60" />
                    <div className="h-3.5 w-20 bg-[var(--kb-surface-muted)]" />
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Увеличенный отступ ниже карточек */}
      <div className="mt-16 text-center sm:mt-20">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--kb-muted)]">
          ... и это ещё не всё!..
        </p>
      </div>
    </section>
  );
}