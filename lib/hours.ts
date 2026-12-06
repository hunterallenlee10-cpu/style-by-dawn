// One shared open/closed function for the hero, the dialog, the closing band, the menu and /visit.
// Pure: no imports at runtime, so `npm run test:hours` can load it with plain Node.
import type { DayHours } from '../content/facts';

export type ShopStatus = {
  open: boolean; // open right now
  text: string; // "Open now until 7 PM" | "Opens today at 11 AM" | "Closed now. Opens Tuesday at 10 AM"
  today: number; // 0 = Sunday, in the shop's time zone
  todayOver: boolean; // today's hours are finished (or the shop is closed all day)
};

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

// "19:00" -> "7 PM", "10:30" -> "10:30 AM"
export const clock = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
};

// Day of week and minutes past midnight in the given IANA time zone
export function zonedNow(now: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function shopStatus(hours: DayHours[], now: Date, timeZone: string): ShopStatus {
  const { day, minutes } = zonedNow(now, timeZone);
  const t = hours[day];
  if (t.open && t.close) {
    const open = toMinutes(t.open);
    const close = toMinutes(t.close);
    if (minutes < open) return { open: false, text: `Opens today at ${clock(t.open)}`, today: day, todayOver: false };
    if (minutes < close) return { open: true, text: `Open now until ${clock(t.close)}`, today: day, todayOver: false };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const h = hours[d];
    if (h.open) return { open: false, text: `Closed now. Opens ${h.day} at ${clock(h.open)}`, today: day, todayOver: true };
  }
  return { open: false, text: 'Closed now', today: day, todayOver: true };
}
