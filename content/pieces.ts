// The pieces on /new and the home "New on the racks" sheet. `postedOn` is set only when the real
// Facebook post date is known (YYYY-MM); none are known yet, so no date is shown anywhere.
import { photos, type Category, type PhotoId } from './photos';

export type Piece = { photo: PhotoId; postedOn?: string };

// Every product photo, 03 to 21, newest post first as far as we know
export const pieces: Piece[] = (
  ['12', '15', '16', '03', '04', '10', '06', '07', '08', '05', '11', '14', '17', '18', '21', '19', '20', '09', '13'] as PhotoId[]
).map((photo) => ({ photo }));

// Home sheet: six pieces that appear nowhere else on the home page. No 1776 to 2026 tee in December.
export const homeNewIn: PhotoId[] = ['12', '10', '17', '21', '19', '20'];

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'sweaters', label: 'Sweaters and cardigans' },
  { id: 'jackets', label: 'Jackets and vests' },
  { id: 'dresses', label: 'Dresses' },
  { id: 'denim', label: 'Denim' },
  { id: 'bags', label: 'Bags and hats' },
  { id: 'cozy', label: 'Cozy and gifts' },
  { id: 'tees', label: 'Graphic tees' },
];

export const isCategory = (v: unknown): v is Category =>
  typeof v === 'string' && categories.some((c) => c.id === v && c.id !== 'all');

export const piecesIn = (c: Category | 'all') => (c === 'all' ? pieces : pieces.filter((p) => photos[p.photo].categories.includes(c)));

export const monthYear = (ym?: string) =>
  ym ? new Date(`${ym}-15T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : null;
