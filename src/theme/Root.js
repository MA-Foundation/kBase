import React, {useEffect, useState} from 'react';
import SnowfallOverlay from '../components/SnowfallOverlay';
import SnowToggleButton from '../components/SnowToggleButton';
import {isHolidaySeason} from '../utils/holidayMode';

const SNOW_STORAGE_KEY = 'kb_snow_enabled';

export default function Root({children}) {
  const [holidayActive, setHolidayActive] = useState(false);
  const [snowEnabled, setSnowEnabled] = useState(true);

  useEffect(() => {
    const active = isHolidaySeason(new Date());
    setHolidayActive(active);

    try {
      const saved = window.localStorage.getItem(SNOW_STORAGE_KEY);
      if (saved === 'false') {
        setSnowEnabled(false);
      }
    } catch {
      // Игнорируем, если localStorage недоступен в приватном режиме
    }
  }, []);

  const handleToggleSnow = () => {
    setSnowEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SNOW_STORAGE_KEY, String(next));
      } catch {
        // Игнорируем ошибку записи
      }
      return next;
    });
  };

  return (
    <div
      className={holidayActive ? 'kb-holiday' : undefined}
      style={{display: 'contents'}}
    >
      {children}
      {holidayActive && snowEnabled && <SnowfallOverlay />}
      {holidayActive && (
        <SnowToggleButton enabled={snowEnabled} onToggle={handleToggleSnow} />
      )}
    </div>
  );
}