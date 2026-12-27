import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import changelogData from '@site/static/data/changelog.json';
import Link from '@docusaurus/Link';

const CHANGE_TYPE_META = {
  added: {
    label: 'Добавлено',
    badgeClass:
      'border-[#15803D] bg-[#15803D]/10 text-[#15803D] dark:border-[#4ADE80] dark:bg-[#4ADE80]/10 dark:text-[#4ADE80]',
  },
  improved: {
    label: 'Улучшено',
    badgeClass:
      'border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] text-[var(--kb-text)]',
  },
  fixed: {
    label: 'Исправлено',
    badgeClass:
      'border-dashed border-[var(--kb-grid-strong)] bg-transparent text-[var(--kb-muted)]',
  },
};

function formatDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function compareVersionsDesc(a, b) {
  const pa = String(a?.version || '0.0.0')
    .split('.')
    .map((n) => parseInt(n, 10) || 0);
  const pb = String(b?.version || '0.0.0')
    .split('.')
    .map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const diff = (pb[i] || 0) - (pa[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

const TOKEN_RE =
  /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([\s\S]+?)\*\*|~~([\s\S]+?)~~|<u>([\s\S]+?)<\/u>|\+\+([\s\S]+?)\+\+|\*([^*]+?)\*/;

function renderFormattedText(text, keyPrefix = 'fmt', depth = 0) {
  if (!text || depth > 8) return text || null;

  const nodes = [];
  let rest = String(text);
  let i = 0;

  while (rest.length > 0) {
    const m = TOKEN_RE.exec(rest);
    if (!m) {
      nodes.push(rest);
      break;
    }
    if (m.index > 0) nodes.push(rest.slice(0, m.index));

    const k = `${keyPrefix}-${depth}-${i++}`;

    if (m[1] !== undefined) {
      nodes.push(
        <code key={k} className="border border-[var(--kb-grid)] bg-[var(--kb-bg)] px-1.5 py-0.5 font-mono text-[0.85em]">
          {m[1]}
        </code>
      );
    } else if (m[2] !== undefined && m[3] !== undefined) {
      const ext = /^https?:\/\//i.test(m[3]);
      nodes.push(
        ext ? (
          <a key={k} href={m[3]} target="_blank" rel="noopener noreferrer" className="text-[var(--kb-accent)] underline underline-offset-4">
            {renderFormattedText(m[2], k, depth + 1)}
          </a>
        ) : (
          <Link key={k} to={m[3]} className="text-[var(--kb-accent)] underline underline-offset-4">
            {renderFormattedText(m[2], k, depth + 1)}
          </Link>
        )
      );
    } else if (m[4] !== undefined) {
      nodes.push(<strong key={k} className="font-semibold text-[var(--kb-text)]">{renderFormattedText(m[4], k, depth + 1)}</strong>);
    } else if (m[5] !== undefined) {
      nodes.push(<del key={k} className="line-through opacity-75">{renderFormattedText(m[5], k, depth + 1)}</del>);
    } else if (m[6] !== undefined || m[7] !== undefined) {
      nodes.push(<u key={k} className="underline underline-offset-4">{renderFormattedText(m[6] || m[7], k, depth + 1)}</u>);
    } else if (m[8] !== undefined) {
      nodes.push(<em key={k} className="italic">{renderFormattedText(m[8], k, depth + 1)}</em>);
    }

    rest = rest.slice(m.index + m[0].length);
  }

  return nodes;
}

export default function ChangelogPage() {
  const releases = useMemo(() => {
    const raw = Array.isArray(changelogData.releases)
      ? changelogData.releases
      : [];
    return [...raw].sort(compareVersionsDesc);
  }, []);

  const brokenLinks = useBrokenLinks();
  releases.forEach((rel) => brokenLinks.collectAnchor(`v${rel.version}`));

  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'added' | 'improved' | 'fixed'
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReleases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return releases
      .map((release) => {
        const filteredChanges = (release.changes || []).filter((item) => {
          if (typeFilter !== 'all' && item.type !== typeFilter) {
            return false;
          }
          if (!q) return true;
          return (
            item.text.toLowerCase().includes(q) ||
            release.version.toLowerCase().includes(q) ||
            release.title.toLowerCase().includes(q)
          );
        });

        return {
          ...release,
          changes: filteredChanges,
        };
      })
      .filter((release) => release.changes.length > 0);
  }, [releases, typeFilter, searchQuery]);

  return (
    <Layout
      title="История обновлений — MAF™ kBase"
      description="Хронологический список релизов, новых разделов и исправлений в базе знаний MAF™ kBase"
    >
      <main className="kb-home flex w-full flex-1 flex-col">
        <section className="relative flex-1 bg-[var(--kb-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          {/* Шапка */}
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[var(--kb-grid)] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:pb-6">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--kb-accent)]">
                // Changelog
              </p>
              <div className="mt-2">
                <h1 className="kb-section-title">История обновлений</h1>
              </div>
              <p className="max-w-2xl pt-3.5 font-sans text-sm leading-relaxed text-[var(--kb-muted)]">
                Хронология релизов платформы, новых разделов документации и улучшений интерфейса.
              </p>
            </div>

            <span className="font-mono text-xs text-[var(--kb-muted)]">
              [ РЕЛИЗОВ: {releases.length} ]
            </span>
          </div>

          {/* Панель фильтров и поиска */}
          <div className="mb-8 flex flex-col gap-3 border border-[var(--kb-grid)] bg-[var(--kb-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по изменениям и версиям..."
              className="w-full border border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] px-3 py-1.5 font-sans text-sm text-[var(--kb-text)] outline-none focus:border-[var(--kb-accent)] sm:max-w-xs"
            />

            <div className="flex flex-wrap items-center gap-2">
              {[
                {key: 'all', label: 'Все'},
                {key: 'added', label: 'Добавлено'},
                {key: 'improved', label: 'Улучшено'},
                {key: 'fixed', label: 'Исправлено'},
              ].map((tab) => {
                const active = typeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setTypeFilter(tab.key)}
                    className={`cursor-pointer border px-3 py-1 font-mono text-[11px] transition ${
                      active
                        ? 'border-[var(--kb-accent)] bg-[var(--kb-accent)] text-white dark:text-[#090A0C]'
                        : 'border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] text-[var(--kb-muted)] hover:text-[var(--kb-text)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Дерево релизов */}
          {filteredReleases.length === 0 ? (
            <div className="border border-dashed border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] px-6 py-14 text-center font-mono text-xs text-[var(--kb-muted)]">
              По текущему фильтру изменений не найдено.
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {filteredReleases.map((release) => (
                <article
                  key={release.version}
                  id={`v${release.version}`}
                  className="scroll-mt-24 grid grid-cols-1 gap-6 border border-[var(--kb-grid)] bg-[var(--kb-surface)] p-5 sm:p-7 lg:grid-cols-[240px_1fr] lg:gap-8"
                >
                  {/* Левая колонка: версия и дата */}
                  <div className="flex flex-col gap-2 border-b border-[var(--kb-grid)] pb-4 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
                    <span className="inline-block w-fit border border-[var(--kb-accent)] bg-[var(--kb-accent)]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[var(--kb-accent)]">
                      v{release.version}
                    </span>
                    <time
                      dateTime={release.date}
                      className="font-mono text-xs text-[var(--kb-muted)]"
                    >
                      {formatDate(release.date)}
                    </time>
                  </div>

                  {/* Правая колонка: заголовок и ветка изменений */}
                  <div className="flex flex-col gap-4">
                    <div>
                      <h2 className="m-0 font-serif text-xl font-medium text-[var(--kb-text)]">
                        {release.title}
                      </h2>
                      {release.summary && (
                        <p className="mt-2 mb-0 font-sans text-sm leading-relaxed text-[var(--kb-muted)]">
                          {renderFormattedText(release.summary, `sum-${release.version}`)}
                        </p>
                      )}
                    </div>

                    <ul className="m-0 flex list-none flex-col gap-2.5 border-l border-[var(--kb-grid-strong)] pl-4">
                      {release.changes.map((change, idx) => {
                        const meta = CHANGE_TYPE_META[change.type] || {
                          label: change.type,
                          badgeClass:
                            'border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] text-[var(--kb-muted)]',
                        };

                        return (
                          <li
                            key={idx}
                            className="flex flex-col items-start gap-2 sm:flex-row sm:items-baseline sm:gap-3"
                          >
                            <span
                              className={`shrink-0 border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${meta.badgeClass}`}
                            >
                              {meta.label}
                            </span>
                            <span className="font-sans text-sm leading-relaxed text-[var(--kb-text)]">
                              {renderFormattedText(change.text, `chg-${release.version}-${idx}`)}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </Layout>
  );
}