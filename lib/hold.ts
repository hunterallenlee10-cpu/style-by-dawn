// What a hold request is about, and the exact message the visitor sends Dawn themselves.
// The site sends nothing: the visitor texts, copies or emails the message.
import { business, hours, timeZone } from '@/content/facts';
import { occasions, type Occasion } from '@/content/looks';
import { photos, type PhotoId } from '@/content/photos';

export type HoldItem = {
  id: string;
  label: string; // shown on the chip or under the small print
  action: string; // "hold the pink plaid shacket", "pull a few pieces for dinner out"
  photo?: PhotoId;
  sized: boolean;
};

export const SIZES = ['S', 'M', 'L', 'XL', 'Not sure'] as const; // Brief 4.11: these five only
export type Size = (typeof SIZES)[number];

export const pieceItem = (id: PhotoId): HoldItem => ({
  id: `piece-${id}`,
  label: photos[id].caption,
  action: `hold the ${photos[id].phrase}`,
  photo: id,
  sized: photos[id].sized,
});

export const lookItem = (o: Occasion): HoldItem => ({
  id: `look-${o.id}`,
  label: `${o.label}: ${photos[o.look.photo].caption}`,
  action: `hold the ${o.label} look (${photos[o.look.photo].phrase})`,
  photo: o.look.photo,
  sized: true,
});

export const stiffanyItem: HoldItem = {
  id: 'stiffany',
  label: "Stiffany's look: black ribbed midi, leopard belt, cream coat",
  action: "hold Stiffany's look (black ribbed midi dress, leopard belt and cream coat)",
  photo: '03',
  sized: true,
};

export const giftItem: HoldItem = { id: 'gift', label: 'A gift', action: 'hold a gift', sized: false };

// Step 1 chips, in the order of BUILD-SPEC 4.11
export const pickerItems: HoldItem[] = [
  ...occasions.map((o) => ({ id: `occasion-${o.id}`, label: o.label, action: `pull a few pieces for ${o.label.toLowerCase()}`, sized: true })),
  { id: 'facebook', label: 'Something I saw on Facebook', action: 'hold a piece I saw on your Facebook page', sized: true },
  giftItem,
  { id: 'help', label: 'Not sure yet, help me pick', action: 'help me pick something', sized: true },
];

export type Day = { key: string; label: string; sub: string; phrase: string; closed: boolean };

// The next seven days in America/New_York. Closed days, and today once closing time has passed, are disabled.
export function nextSevenDays(now = new Date()): Day[] {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const base = Date.UTC(get('year'), get('month') - 1, get('day'));
  const minutesNow = get('hour') * 60 + get('minute');
  const days: Day[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(base + i * 86400000);
    const h = hours[d.getUTCDay()];
    let closed = !h.close;
    if (i === 0 && h.close) {
      const [ch, cm] = h.close.split(':').map(Number);
      if (minutesNow >= ch * 60 + cm) closed = true;
    }
    const date = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : h.day;
    days.push({
      key: d.toISOString().slice(0, 10),
      label,
      sub: closed ? 'Closed' : `${h.short}, ${date}`,
      phrase: i === 0 ? 'today' : i === 1 ? 'tomorrow' : `on ${h.day}, ${d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })}`,
      closed,
    });
  }
  return days;
}

export type Answers = { item: HoldItem | null; size: Size | null; day: Day | 'unsure' | null; name: string };

// "Hi Dawn, could you hold the [look or piece] for me in [size]? I can stop in [day]. [Name]"
export function buildMessage({ item, size, day, name }: Answers): string {
  const it = item ?? pickerItems[pickerItems.length - 1];
  const sizeBit = it.sized && size && size !== 'Not sure' ? ` in size ${size}` : '';
  const parts = [`Hi Dawn, could you ${it.action} for me${sizeBit}?`];
  if (it.sized && size === 'Not sure') parts.push("I'm not sure of my size.");
  parts.push(day && day !== 'unsure' ? `I can stop in ${day.phrase}.` : "I'm not sure yet when I can stop in.");
  const first = name.trim().split(/\s+/)[0];
  parts.push(first ? `Thanks, ${first}` : 'Thank you!');
  return parts.join(' ');
}

// `sms:+1...?&body=` opens a prefilled text on both iOS and Android
export const smsLink = (body: string) => `${business.smsHref}?&body=${encodeURIComponent(body)}`;
export const mailLink = (body: string) =>
  `mailto:${business.email}?subject=${encodeURIComponent('Hold request from your website')}&body=${encodeURIComponent(body)}`;
export const askLink = (what: string) => smsLink(`Hi Dawn, I saw the ${what} on your website. Is it still in the shop?`);
