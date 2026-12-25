import React from 'react';

export default function SnowToggleButton({enabled, onToggle}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Выключить снег' : 'Включить снег'}
      title={enabled ? 'Выключить снег' : 'Включить снег'}
      className={`fixed bottom-4 left-4 z-50 inline-flex h-11 cursor-pointer items-center gap-2 border px-3 font-mono text-xs shadow-lg transition-all duration-150 sm:bottom-8 sm:left-8 ${
        enabled
          ? 'border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] text-[var(--kb-text)] hover:border-[var(--kb-accent)] hover:text-[var(--kb-accent)]'
          : 'border-[var(--kb-grid)] bg-[var(--kb-surface)]/85 text-[var(--kb-muted)] hover:border-[var(--kb-grid-strong)] hover:text-[var(--kb-text)]'
      }`}
    >
      {/* Монохромная SVG-снежинка */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`h-4 w-4 shrink-0 transition-opacity ${
          enabled ? 'opacity-100' : 'opacity-45'
        }`}
      >
        <path
          d="M12 2v20M4.93 7l14.14 10M19.07 7 4.93 17M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5M4.5 10l3.2.5-.8-3.1M19.5 14l-3.2-.5.8 3.1M19.5 10l-3.2.5.8-3.1M4.5 14l3.2-.5-.8 3.1"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="square"
        />
      </svg>

      <span className="hidden sm:inline">
        {enabled ? 'Снег: вкл' : 'Снег: выкл'}
      </span>
    </button>
  );
}