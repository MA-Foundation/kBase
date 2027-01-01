// 'auto' — по текущей дате
// 'catholic-christmas' | 'new-year' | 'orthodox-christmas' — принудительный предпросмотр
// 'off' — полностью выключить праздничное оформление
export const PREVIEW_HOLIDAY = 'auto';

export const HOLIDAY_NEWS_URL = '/news';

const HOLIDAYS = {
  'soon-catholic-christmas': {
    id: 'soon-catholic-christmas',
    badge: 'С наступающим католическим Рождеством!',
    text: 'Пусть код компилируется с первого раза, а в доме всегда будет тепло и уют!',
    href: HOLIDAY_NEWS_URL,
  },
  'catholic-christmas': {
    id: 'catholic-christmas',
    badge: 'С католическим Рождеством!',
    text: 'Пусть код компилируется с первого раза, а в доме всегда будет тепло и уют.',
    href: HOLIDAY_NEWS_URL,
  },
  'soon-new-year': {
    id: 'soon-new-year',
    badge: 'С наступающим Новым 2027 годом!',
    text: 'Спасибо, что изучаете технологии вместе с MAF™ kBase! Впереди много новых разделов и открытий!',
    href: '/news/soon-new-year-2027/',
  },
  'new-year': {
    id: 'new-year',
    badge: 'С Новым 2027 годом!',
    text: 'Спасибо, что изучаете технологии вместе с MAF™ kBase! Впереди много новых разделов и открытий!',
    href: '/news/new-year-2027/',
  },
  'soon-orthodox-christmas': {
    id: 'soon-orthodox-christmas',
    badge: 'С наступающим православным Рождеством!',
    text: 'Светлого праздника, вдохновения на смелые проекты и чистой архитектуры в новом году!',
    href: HOLIDAY_NEWS_URL,
  },
  'orthodox-christmas': {
    id: 'orthodox-christmas',
    badge: 'С православным Рождеством!',
    text: 'Светлого праздника, вдохновения на смелые проекты и чистой архитектуры в новом году!',
    href: HOLIDAY_NEWS_URL,
  },
};

export function getActiveHoliday(date = new Date()) {
  if (PREVIEW_HOLIDAY === 'off') return null;
  if (PREVIEW_HOLIDAY !== 'auto' && HOLIDAYS[PREVIEW_HOLIDAY]) {
    return HOLIDAYS[PREVIEW_HOLIDAY];
  }

  const month = date.getMonth() + 1; // 1..12
  const day = date.getDate();

  // 20–23 декабря: Наступающее католическое Рождество
  if (month === 12 && day >= 20 && day <= 23) {
    return HOLIDAYS['soon-catholic-christmas'];
  }

  // 24–26 декабря: Католическое Рождество
  if (month === 12 && day >= 24 && day <= 26) {
    return HOLIDAYS['catholic-christmas'];
  }

  // 27–29 декабря: Наступающий Новый 2027 год
  if (month === 12 && day >= 27 && day <= 29) {
    return HOLIDAYS['soon-new-year'];
  }

  // 30 декабря – 3 января: Новый 2027 год
  if ((month === 12 && day >= 30) || (month === 1 && day <= 3)) {
    return HOLIDAYS['new-year'];
  }

  // 4 и 5 января: Наступающее православное Рождество
  if (month === 1 && day >= 4 && day <= 5) {
    return HOLIDAYS['soon-orthodox-christmas'];
  }

  // 6–8 января: Православное Рождество
  if (month === 1 && day >= 6 && day <= 8) {
    return HOLIDAYS['orthodox-christmas'];
  }

  return null;
}

// Зимний праздничный период для бледно-красной шапки и снега (21 дек – 8 янв)
export function isHolidaySeason(date = new Date()) {
  if (PREVIEW_HOLIDAY === 'off') return false;
  if (PREVIEW_HOLIDAY !== 'auto') return true;

  const month = date.getMonth() + 1;
  const day = date.getDate();
  return (month === 12 && day >= 21) || (month === 1 && day <= 8);
}