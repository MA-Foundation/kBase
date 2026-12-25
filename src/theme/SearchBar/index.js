import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useLocation} from '@docusaurus/router';
import OriginalSearchBar from '@theme-original/SearchBar';

export default function SearchBar(props) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Закрываем модалку при переходе на страницу
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  // Горячие клавиши Ctrl+K / Cmd+K и Esc
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Автофокус на input внутри модалки и блокировка скролла фона
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      const input = dialogRef.current?.querySelector('input');
      if (input) {
        input.focus();
      }
    }, 30);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  return (
    <>
      {/* Компактная кнопка поиска в шапке (как кнопка смены темы) */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Открыть поиск (Ctrl+K)"
        title="Поиск (Ctrl+K)"
        className="kb-navbar-icon-btn"
      >
        <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
          <path
            d="M8.75 15a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5Zm4.42-1.83L17 17"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="square"
          />
        </svg>
      </button>

      {/* Затемнённый фон и широкая поисковая модалка по центру */}
      {mounted &&
        isOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Поиск по базе знаний"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                setIsOpen(false);
              }
            }}
            className="kb-search-backdrop fixed inset-0 z-[10000] flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-[2px]"
          >
            <div
              ref={dialogRef}
              className="kb-search-dialog w-full max-w-2xl border border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] p-4 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[var(--kb-grid)] pb-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--kb-muted)]">
                <span>Поиск по kBase</span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="cursor-pointer border border-[var(--kb-grid)] bg-[var(--kb-bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--kb-muted)] hover:border-[var(--kb-accent)] hover:text-[var(--kb-text)]"
                >
                  ESC
                </button>
              </div>

              <OriginalSearchBar {...props} />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}