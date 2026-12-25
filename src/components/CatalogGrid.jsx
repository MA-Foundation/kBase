import React from 'react';
import Link from '@docusaurus/Link';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';

const COLS = 5;

function chunkRows(items, size) {
  const rows = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

function countArticles(allDocs, item) {
  if (typeof item.articlesCount === 'number') {
    return item.articlesCount;
  }

  const prefix = (item.docPrefix || item.id || '').replace(/^\/+|\/+$/g, '');
  if (!prefix) return 0;

  return allDocs.filter(
    (doc) => doc.id === prefix || doc.id.startsWith(`${prefix}/`)
  ).length;
}

function formatArticlesCount(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return `${count} статья`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} статьи`;
  }
  return `${count} статей`;
}

export default function CatalogGrid({
  eyebrow,
  title,
  countLabel,
  emptyMessage,
  items = [],
}) {
  const latestVersion = useLatestVersion();
  const allDocs = latestVersion?.docs || [];
  const rows = chunkRows(items, COLS);

  return (
    <section className="relative flex-1 bg-[var(--kb-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      {/* Заголовок страницы */}
      <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[var(--kb-grid)] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:pb-6">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--kb-accent)]">
            {eyebrow}
          </p>
          <div className="mt-2">
            <h1 className="kb-section-title">{title}</h1>
          </div>
        </div>

        <span className="font-mono text-xs text-[var(--kb-muted)]">
          [ {countLabel}: {items.length} ]
        </span>
      </div>

      {/* Сетка 5 x n или заглушка, если разделов пока нет */}
      {items.length === 0 ? (
        <div className="border border-dashed border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] px-6 py-14 text-center font-mono text-xs text-[var(--kb-muted)]">
          {emptyMessage}
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:gap-4">
          {rows.map((row, rowIndex) => {
            const emptyCount = COLS - row.length;

            return (
              <div
                key={rowIndex}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
              >
                {row.map((item) => {
                  const articlesCount = countArticles(allDocs, item);

                  return (
                    <Link
                      key={item.id}
                      to={item.href}
                      className="kb-card-link group relative flex h-40 flex-col items-center justify-center gap-3 border border-[var(--kb-grid)] bg-[var(--kb-surface)] p-4 transition duration-150 hover:border-[var(--kb-accent)] sm:h-44 sm:gap-3.5 sm:p-6 lg:h-48"
                    >
                      <span className="pointer-events-none absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-transparent transition group-hover:border-[var(--kb-accent)]" />
                      <span className="pointer-events-none absolute right-0 bottom-0 h-2 w-2 border-r-2 border-b-2 border-transparent transition group-hover:border-[var(--kb-accent)]" />

                      <img
                        src={item.logoUrl}
                        alt={item.name}
                        loading="lazy"
                        className={`h-11 w-11 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-14 sm:w-14 ${
                          item.invertInDark ? 'dark:invert' : ''
                        }`}
                      />

                      <div className="flex flex-col items-center gap-1 text-center">
                        <span className="font-mono text-sm font-medium tracking-tight text-[var(--kb-text)] transition group-hover:text-[var(--kb-accent)] sm:text-base">
                          {item.name}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--kb-muted)]">
                          {formatArticlesCount(articlesCount)}
                        </span>
                      </div>
                    </Link>
                  );
                })}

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
                      className="pointer-events-none hidden h-48 select-none flex-col items-center justify-center gap-3.5 border border-dashed border-[var(--kb-grid-strong)] bg-[var(--kb-surface)]/50 p-6 lg:flex"
                    >
                      <div className="h-14 w-14 border border-dashed border-[var(--kb-grid)] bg-[var(--kb-surface-muted)]/60" />
                      <div className="flex flex-col items-center gap-1.5">
                        <div className="h-3.5 w-20 bg-[var(--kb-surface-muted)]" />
                        <div className="h-2.5 w-14 bg-[var(--kb-surface-muted)]/70" />
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}