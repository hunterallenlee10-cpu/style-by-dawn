'use client';

import { hours } from '@/content/facts';
import { useShopStatus } from '@/components/ShopStatus';

const ORDER = [2, 3, 4, 5, 6, 0, 1]; // Tuesday first, the way the shop's week runs

// Rows render on the server; the "Today" marker and the status are added in the browser only
export function HoursTable() {
  const s = useShopStatus();
  return (
    <div>
      <h2 className="type-h2">Hours</h2>
      <table className="mt-5 w-full max-w-lg border-t border-line tabular-nums">
        <caption className="sr-only">Opening hours, Eastern time</caption>
        <tbody>
          {ORDER.map((i) => {
            const h = hours[i];
            const today = s?.today === i;
            return (
              <tr key={h.day} className={`border-b border-line ${today ? 'font-semibold' : ''}`} aria-current={today ? 'date' : undefined}>
                <th scope="row" className="py-3 pr-4 text-left font-[inherit]">
                  {h.day}
                  {today ? <span className="type-small ml-2 rounded-pill bg-berry-tint px-2 py-0.5 text-berry-deep">Today</span> : null}
                </th>
                <td className={`py-3 text-right ${h.open ? '' : 'text-ink-soft'}`}>{h.label}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
