import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

const LIGHT_FAVICON = '/img/favicon_light.ico';
const DARK_FAVICON = '/img/favicon_dark.ico';

function applyFavicon(isDark) {
  const href = isDark ? DARK_FAVICON : LIGHT_FAVICON;

  // Убираем статические теги иконки, чтобы Chrome/Edge сразу подхватили смену
  document
    .querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]')
    .forEach((el) => {
      if (el.id !== 'kb-adaptive-favicon') {
        el.remove();
      }
    });

  let link = document.getElementById('kb-adaptive-favicon');
  if (!link) {
    link = document.createElement('link');
    link.id = 'kb-adaptive-favicon';
    link.rel = 'icon';
    link.type = 'image/x-icon';
    document.head.appendChild(link);
  }

  if (link.getAttribute('href') !== href) {
    link.setAttribute('href', href);
  }
}

if (ExecutionEnvironment.canUseDOM) {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  applyFavicon(mediaQuery.matches);
  mediaQuery.addEventListener('change', (e) => applyFavicon(e.matches));
}

export function onRouteDidUpdate() {
  if (ExecutionEnvironment.canUseDOM) {
    applyFavicon(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
}