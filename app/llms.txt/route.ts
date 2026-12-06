import { business, hoursSummary } from '@/content/facts';
import { absUrl, IS_LIVE } from '@/lib/site';

// Live mode only. Plain Markdown: who, where, when, how to reach Dawn, and the four pages.
export function GET() {
  if (!IS_LIVE) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  const body = `# ${business.name}

> ${business.name} is a women's boutique inside ${business.market} (${business.marketShort}) at ${business.addressLine}. ${business.historyLine} Her aim: "${business.aim}" She will hold a piece for you if you text her first.

## Visit

- Address: ${business.addressLine}, inside ${business.market}
- Hours: ${hoursSummary}
- Phone and text: ${business.phoneDisplay}
- Email: ${business.email}
- Facebook: ${business.facebook}
- Instagram: ${business.instagram}

## Pages

- [Home](${absUrl('/')}): Dawn's looks, Stiffany the mannequin, what shoppers say and common questions
- [New in](${absUrl('/new')}): the latest pieces Dawn has posted, with a way to ask her to hold one
- [Meet Dawn](${absUrl('/meet-dawn')}): the owner and how she helps you put a whole look together
- [Visit](${absUrl('/visit')}): address, hours, directions, call, text and email
`;
  return new Response(body, { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
}
