import React, {useEffect, useState} from 'react';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';

const THEME_MODES = ['system', 'light', 'dark'];

const THEME_LABELS = {
  system: 'Системный режим',
  light: 'Светлая тема',
  dark: 'Тёмная тема',
};

function getSystemTheme() {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function applyThemeChoice(choice) {
  if (typeof document === 'undefined') return;
  const resolved = choice === 'system' ? getSystemTheme() : choice;
  document.documentElement.setAttribute('data-theme', resolved);
  document.documentElement.setAttribute('data-theme-choice', choice);

  try {
    if (choice === 'system') {
      window.localStorage.removeItem('theme');
    } else {
      window.localStorage.setItem('theme', choice);
    }
  } catch {
    // Игнорируем ошибку доступа к localStorage
  }
}

function ThemeIcon({choice}) {
  if (choice === 'light') {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    );
  }

  if (choice === 'dark') {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="0" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

export default function MaintenancePage() {
  const logoLight = useBaseUrl('/img/Logo_Light.svg');
  const logoDark = useBaseUrl('/img/Logo_Dark.svg');

  const [mounted, setMounted] = useState(false);
  const [themeChoice, setThemeChoice] = useState('system');
  const [showUnlock, setShowUnlock] = useState(false);
  const [accessKey, setAccessKey] = useState('');

  useEffect(() => {
    setMounted(true);
    try {
      const saved = window.localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') {
        setThemeChoice(saved);
        applyThemeChoice(saved);
      } else {
        setThemeChoice('system');
        applyThemeChoice('system');
      }
    } catch {
      setThemeChoice('system');
    }
  }, []);

  useEffect(() => {
    if (!mounted || themeChoice !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyThemeChoice('system');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [mounted, themeChoice]);

  const cycleTheme = () => {
    const nextIndex = (THEME_MODES.indexOf(themeChoice) + 1) % THEME_MODES.length;
    const nextChoice = THEME_MODES[nextIndex];
    setThemeChoice(nextChoice);
    applyThemeChoice(nextChoice);
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    const token = accessKey.trim();
    if (!token) return;
    window.location.href = `/?access=${encodeURIComponent(token)}`;
  };

  const currentLabel = THEME_LABELS[themeChoice] || 'Сменить тему';

  return (
    <>
      <Head>
        <title>Техническое обслуживание — MAF™ kBase</title>
        <meta
          name="description"
          content="В базе знаний MAF™ kBase проводятся плановые технические работы."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <main className="kb-home kb-hero-grid flex min-h-screen w-full flex-col justify-between bg-[var(--kb-bg)] px-4 py-10 sm:px-8 lg:px-12">
        {/* Верхняя техническая панель */}
        <header className="mx-auto flex w-full max-w-[1500px] items-center justify-between gap-3 border-b border-[var(--kb-grid)] pb-5">
          <div className="flex items-center gap-3">
            <img
              src={logoLight}
              alt="MAF™ kBase"
              className="h-7 w-7 object-contain dark:hidden"
            />
            <img
              src={logoDark}
              alt="MAF™ kBase"
              className="hidden h-7 w-7 object-contain dark:block"
            />
            <span className="font-serif text-lg font-medium tracking-tight text-[var(--kb-text)]">
              MAF™ kBase
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 items-center gap-2 border border-[#15803D]/40 bg-[#15803D]/10 px-2.5 font-mono text-[11px] uppercase tracking-wider text-[#15803D] dark:border-[#4ADE80]/40 dark:bg-[#4ADE80]/10 dark:text-[#4ADE80]">
              <span className="h-1.5 w-1.5 animate-pulse bg-current" />
              STATUS: MAINTENANCE
            </span>

            <button
              type="button"
              onClick={cycleTheme}
              title={mounted ? currentLabel : 'Сменить тему'}
              aria-label={mounted ? currentLabel : 'Сменить тему'}
              className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] text-[var(--kb-text)] transition hover:border-[var(--kb-accent)] hover:text-[var(--kb-accent)]"
            >
              <ThemeIcon choice={mounted ? themeChoice : 'system'} />
            </button>
          </div>
        </header>

        {/* Центральный блок */}
        <section className="mx-auto my-12 w-full max-w-2xl border border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] p-6 sm:p-10">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--kb-accent)]">
            // Плановые работы · HTTP 503
          </p>

          <h1 className="m-0 font-serif text-3xl font-medium leading-tight tracking-tight text-[var(--kb-text)] sm:text-4xl">
            Техническое обслуживание базы
          </h1>

          <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--kb-muted)] sm:text-base">
            Сейчас мы обновляем структуру разделов, проверяем материалы и готовим новую версию{' '}
            <span className="font-medium text-[var(--kb-text)]">MAF™ kBase</span>.
            База вернётся в строй сразу после завершения проверки.
          </p>

          {/* Статус-блоки */}
          <div className="mt-6 grid grid-cols-1 gap-3 border-y border-[var(--kb-grid)] py-5 sm:grid-cols-3">
            <div className="border border-[var(--kb-grid)] bg-[var(--kb-bg)] p-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--kb-muted)]">
                Режим
              </div>
              <div className="mt-1 font-mono text-xs font-semibold text-[var(--kb-text)]">
                Обновление контента
              </div>
            </div>

            <div className="border border-[var(--kb-grid)] bg-[var(--kb-bg)] p-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--kb-muted)]">
                Доступ
              </div>
              <div className="mt-1 font-mono text-xs font-semibold text-[var(--kb-accent)]">
                Только команда
              </div>
            </div>

            <div className="border border-[var(--kb-grid)] bg-[var(--kb-bg)] p-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--kb-muted)]">
                Данные
              </div>
              <div className="mt-1 font-mono text-xs font-semibold text-[var(--kb-text)]">
                В безопасности
              </div>
            </div>
          </div>

          {/* Кнопки одинакового размера */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href="https://github.com/MA-Foundation/kBase"
              target="_blank"
              rel="noopener noreferrer"
              className="kb-btn-primary box-border flex min-h-[46px] w-full items-center justify-center gap-2 !px-5 !py-3 text-center"
            >
              <span>Репозиторий GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={() => setShowUnlock((prev) => !prev)}
              className="kb-btn-secondary box-border flex min-h-[46px] w-full cursor-pointer items-center justify-center !px-5 !py-3 text-center"
            >
              <span>{showUnlock ? 'Скрыть вход' : 'Доступ для авторов'}</span>
            </button>
          </div>

          {/* Секретный вход для команды */}
          {showUnlock && (
            <form
              onSubmit={handleUnlock}
              className="mt-5 flex flex-col gap-2 border border-dashed border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] p-4 sm:flex-row"
            >
              <input
                type="password"
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                placeholder="Введи секретный ключ доступа..."
                autoFocus
                className="flex-1 border border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] px-3 py-2 font-mono text-xs text-[var(--kb-text)] outline-none focus:border-[var(--kb-accent)]"
              />
              <button
                type="submit"
                className="kb-btn-primary cursor-pointer py-2 text-xs"
              >
                Войти →
              </button>
            </form>
          )}
        </section>

        {/* Нижняя строка */}
        <footer className="mx-auto flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-3 border-t border-[var(--kb-grid)] pt-5 font-mono text-xs text-[var(--kb-muted)]">
          <span>MAF™ kBase · MA™ Foundation</span>
          <span>[ MAINTENANCE_GATE ]</span>
        </footer>
      </main>
    </>
  );
}