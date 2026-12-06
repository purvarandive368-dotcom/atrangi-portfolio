import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteContent';

export interface LiveClockData {
  timeString: string;
  isOpen: boolean;
  statusText: string;
}

function computeClock(): LiveClockData {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    weekday: 'short',
  });

  const parts = formatter.formatToParts(now);
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '09';
  const minStr = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(hourStr);
  const isWeekend = weekday === 'Sat' || weekday === 'Sun';
  const isOpen =
    !isWeekend &&
    hour >= siteConfig.officeHours.openHour &&
    hour < siteConfig.officeHours.closeHour;

  return {
    timeString: `${hourStr}:${minStr} IST`,
    isOpen,
    statusText: isOpen
      ? siteConfig.officeHours.openText
      : siteConfig.officeHours.closedText,
  };
}

export function useLiveClock(): LiveClockData {
  const [clock, setClock] = useState<LiveClockData>(computeClock);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(computeClock());
    }, 10000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}
