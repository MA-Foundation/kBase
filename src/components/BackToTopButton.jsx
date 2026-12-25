import React, {useEffect, useState} from 'react';

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkVisibility = () => {
      const quickAccess = document.getElementById('quick-access');

      if (quickAccess) {
        const rect = quickAccess.getBoundingClientRect();
        setVisible(rect.top <= window.innerHeight * 0.72);
      } else {
        setVisible(window.scrollY > 450);
      }
    };

    checkVisibility();
    window.addEventListener('scroll', checkVisibility, {passive: true});
    window.addEventListener('resize', checkVisibility, {passive: true});

    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Наверх"
      title="Наверх"
      className={`fixed right-4 bottom-4 z-50 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] font-mono text-base text-[var(--kb-text)] shadow-lg transition-all duration-200 hover:border-[var(--kb-accent)] hover:text-[var(--kb-accent)] sm:right-8 sm:bottom-8 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}