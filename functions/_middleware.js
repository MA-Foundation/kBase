const COOKIE_NAME = 'kb_preview_token';

async function sha256Hex(value) {
  const data = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function getCookie(request, name) {
  const raw = request.headers.get('Cookie') || '';
  for (const part of raw.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return '';
}

export async function onRequest(context) {
  const {request, env, next} = context;

  // Когда техработы выключены — сайт работает полностью как обычно
  if (env.MAINTENANCE_MODE !== 'false') {
    return next();
  }

  const url = new URL(request.url);
  const pathname = url.pathname;
  const secret = env.MAINTENANCE_SECRET || '';

  // Выход из режима просмотра: /?access=logout
  if (url.searchParams.get('access') === 'logout') {
    return new Response(null, {
      status: 302,
      headers: {
        Location: '/maintenance/',
        'Set-Cookie': `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
      },
    });
  }

  // Вход по ключу: /?access=ВАШ_СЕКРЕТ или через форму на /maintenance/
  const providedKey = url.searchParams.get('access');
  if (secret && providedKey === secret) {
    const token = await sha256Hex(secret);
    url.searchParams.delete('access');

    return new Response(null, {
      status: 302,
      headers: {
        Location: url.pathname + url.search,
        'Set-Cookie': `${COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400`,
      },
    });
  }

  // Проверяем cookie у вас с другом
  if (secret) {
    const expectedToken = await sha256Hex(secret);
    const cookieToken = getCookie(request, COOKIE_NAME);
    if (cookieToken === expectedToken) {
      return next();
    }
  }

  // Пропускаем саму страницу /maintenance и её статику (CSS/JS/шрифты/лого),
  // но не .json-индексы, чтобы нельзя было вытащить статьи через поиск
  const isMaintenancePage =
    pathname === '/maintenance' || pathname === '/maintenance/';
  const isSafeAsset =
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/img/') ||
    /\.(css|js|svg|ico|png|jpe?g|webp|woff2?|ttf)$/i.test(pathname);

  if (isMaintenancePage || isSafeAsset) {
    return next();
  }

  // Всех остальных гостей отправляем на /maintenance/
  return Response.redirect(new URL('/maintenance/', url.origin).toString(), 302);
}