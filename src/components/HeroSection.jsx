import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {getActiveHoliday} from '../utils/holidayMode';
import changelogData from '@site/static/data/changelog.json';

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

function getCurrentVersion() {
  const releases = Array.isArray(changelogData?.releases)
    ? [...changelogData.releases].sort(compareVersionsDesc)
    : [];
  return releases[0]?.version || '0.1.0';
}

function Crosshair({className}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 hidden select-none font-mono text-sm leading-none text-[var(--kb-grid-strong)] min-[1520px]:block ${className}`}
    >
      +
    </span>
  );
}

function formatDateDisplay(date) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

function findEntryForDate(rawData, date) {
  const map = rawData?.byDate || rawData;
  if (!map || typeof map !== 'object') return null;

  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = String(date.getFullYear());

  const candidateKeys = [
    `${mm}-${dd}`,         // 12-20
    `${dd}.${mm}.${yyyy}`, // 20.12.2026
    `${dd}.${mm}`,         // 20.12
    `${yyyy}-${mm}-${dd}`, // 2026-12-20
    `${dd}-${mm}`,         // 20-12
  ];

  for (const key of candidateKeys) {
    if (map[key]) {
      return typeof map[key] === 'string' ? {text: map[key]} : map[key];
    }
  }

  return null;
}

export default function HeroSection() {
  const currentVersion = getCurrentVersion();
  const historyUrl = useBaseUrl('/data/it-history.json');

  // Хуки обязательно внутри компонента HeroSection!
  const [holiday, setHoliday] = useState(() => getActiveHoliday(new Date()));
  const [historyState, setHistoryState] = useState({
    dateLabel: '',
    year: null,
    text: 'Загрузка события дня...',
  });

  useEffect(() => {
    let active = true;

    fetch(historyUrl, {cache: 'no-store'})
      .then(async (res) => {
        const serverDateHeader = res.headers.get('date');
        const serverDate = serverDateHeader
          ? new Date(serverDateHeader)
          : new Date();

        const validDate = Number.isNaN(serverDate.getTime())
          ? new Date()
          : serverDate;

        // Синхронизируем праздник с датой сервера
        if (active) {
          setHoliday(getActiveHoliday(validDate));
        }

        const dateLabel = formatDateDisplay(validDate);
        const rawText = await res.text();

        if (!res.ok || rawText.trim().startsWith('<')) {
          console.warn(
            `[MAF™ kBase] Файл ${historyUrl} не найден (сервер вернул HTML или ошибку ${res.status})`
          );
          return {
            dateLabel,
            year: null,
            text: 'Сегодня ничего не происходило...',
          };
        }

        const data = JSON.parse(rawText);
        const entry = findEntryForDate(data, validDate);
        const entryText =
          typeof entry?.text === 'object' ? entry.text.ru : entry?.text;

        if (!entry || !entryText) {
          return {
            dateLabel,
            year: null,
            text: 'Сегодня ничего не происходило...',
          };
        }

        return {
          dateLabel,
          year: entry.year || null,
          text: entryText,
        };
      })
      .then((nextState) => {
        if (active && nextState) {
          setHistoryState(nextState);
        }
      })
      .catch((err) => {
        console.warn('[MAF™ kBase] Ошибка загрузки it-history.json:', err);
        if (!active) return;
        setHistoryState({
          dateLabel: formatDateDisplay(new Date()),
          year: null,
          text: 'Сегодня ничего не происходило...',
        });
      });

    return () => {
      active = false;
    };
  }, [historyUrl]);

  const handleScrollDown = (e) => {
    e.preventDefault();
    const target = document.getElementById('quick-access');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section className="relative flex min-h-[calc(100svh-60px)] flex-col justify-between border-b border-[var(--kb-grid)] bg-[var(--kb-surface)]">
      <Crosshair className="-top-[8px] -left-[5px]" />
      <Crosshair className="-top-[8px] -right-[5px]" />
      <Crosshair className="-bottom-[8px] -left-[5px]" />
      <Crosshair className="-bottom-[8px] -right-[5px]" />

      {/* Виджет: Праздничный (бледно-красный) или "Этот день в истории IT" (салатовый) */}
      {holiday ? (
        <div
          style={{
            backgroundColor: 'var(--kb-holiday-banner-bg)',
            color: 'var(--kb-holiday-banner-text)',
            borderColor: 'var(--kb-holiday-banner-border)',
          }}
          className="flex flex-col justify-between gap-2 border-b px-4 py-2.5 sm:flex-row sm:items-center sm:px-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              style={{
                backgroundColor: 'var(--kb-holiday-banner-badge)',
                borderColor: 'var(--kb-holiday-banner-border)',
              }}
              className="inline-flex shrink-0 items-center border px-2.5 py-1 font-mono text-[11px] leading-none font-semibold uppercase tracking-wider"
            >
              {holiday.badge}
            </span>

            <span className="font-sans text-xs leading-snug font-medium sm:text-sm">
              {holiday.text}
            </span>
          </div>

          <Link
            to={holiday.href}
            className="kb-holiday-link shrink-0 font-mono text-xs font-medium"
          >
            Подробнее →
          </Link>
        </div>
      ) : (
        <div
          style={{
            backgroundColor: 'var(--kb-lime-bg)',
            color: 'var(--kb-lime-text)',
            borderColor: 'var(--kb-lime-border)',
          }}
          className="flex flex-col justify-between gap-2 border-b px-4 py-2.5 sm:flex-row sm:items-center sm:px-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              style={{
                backgroundColor: 'var(--kb-lime-badge)',
                borderColor: 'var(--kb-lime-border)',
              }}
              className="inline-flex shrink-0 items-center border px-2.5 py-1 font-mono text-[11px] leading-none font-semibold uppercase tracking-wider"
            >
              Этот день в истории IT
            </span>

            <span className="font-sans text-xs leading-snug font-medium sm:text-sm">
              {historyState.year ? (
                <span className="mr-1.5 font-mono font-semibold">
                  [{historyState.year}]
                </span>
              ) : null}
              {historyState.text}
            </span>
          </div>

          {historyState.dateLabel && (
            <span className="shrink-0 font-mono text-[11px] opacity-80">
              {historyState.dateLabel}
            </span>
          )}
        </div>
      )}

      {/* Основная область Hero с Graph Paper, Playfair Display Italic и IBM Plex Serif */}
      <div className="kb-graph-paper relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-14 text-center sm:px-6 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.86)_0%,rgba(255,255,255,0.3)_58%,transparent_100%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(9,10,12,0.88)_0%,rgba(9,10,12,0.3)_58%,transparent_100%)]"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col items-center">
          <div className="relative z-20 mb-2 inline-flex items-center gap-2 border border-[var(--kb-grid)] bg-[var(--kb-surface)]/95 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--kb-accent)]">
            <span className="h-1.5 w-1.5 bg-[var(--kb-accent)]" />
            <span>Open Tech Knowledge Base</span>
          </div>

          <h1 className="kb-hero-title relative z-10">kBase</h1>

          <div className="relative z-20 mt-2 max-w-xl sm:mt-3">
            <p className="kb-hero-subtitle">
              Твой умный проводник в мир технологий
            </p>
          </div>

          <div className="relative z-20 mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center">
            <Link to="/docs/intro" className="kb-btn-primary">
              <span>Вперёд!</span>
              <span aria-hidden="true">→</span>
            </Link>

            <Link to="/about" className="kb-btn-secondary">
              <span>О сайте</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Нижняя панель с плавной кнопкой скролла вниз */}
      <div className="grid grid-cols-1 border-t border-[var(--kb-grid)] bg-[var(--kb-bg)]/90 lg:grid-cols-12">
        <div className="hidden items-center border-r border-[var(--kb-grid)] px-6 py-3.5 font-mono text-xs text-[var(--kb-muted)] lg:col-span-4 lg:flex">
          [ SYSTEM: KNOWLEDGE_BASE ]
        </div>

        <div className="flex items-center justify-center border-[var(--kb-grid)] px-4 py-3 lg:col-span-4 lg:border-r">
          <button
            type="button"
            onClick={handleScrollDown}
            aria-label="Прокрутить вниз к быстрому доступу"
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 border border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] px-4 py-2 font-mono text-xs text-[var(--kb-text)] transition hover:border-[var(--kb-accent)] hover:text-[var(--kb-accent)] sm:w-auto"
          >
            <span>К разделам</span>
            <span className="inline-block transition-transform duration-200 group-hover:translate-y-0.5">
              ↓
            </span>
          </button>
        </div>

        <div className="hidden items-center justify-end px-6 py-3.5 font-mono text-xs text-[var(--kb-muted)] lg:col-span-4 lg:flex">
          <span className="inline-flex items-center gap-2">
            <span>[ STATUS: </span>
            <span className="relative inline-flex h-2.5 w-2.5 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75"
              />
              <span
                aria-hidden="true"
                className="relative inline-flex h-2 w-2 rounded-full bg-[#16A34A] dark:bg-[#4ADE80]"
              />
            </span>
            <span>ACTIVE // v{currentVersion} ]</span>
          </span>
        </div>
      </div>
    </section>
  );
}