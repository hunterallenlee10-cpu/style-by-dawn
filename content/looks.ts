// Looks for the occasion picker and the hero lookbook rail.
// Pieces come from Hunter's photo map. Notes are Dawn's exact captions or nothing.
import { captions } from './facts';
import type { PhotoId } from './photos';

export type Look = {
  photo: PhotoId;
  pieces: string[];
  note?: string; // Dawn's caption, quoted exactly
  draft?: 'captionBasics'; // hidden in live mode until Dawn confirms
};

export type OccasionId = 'dinner' | 'town' | 'weekend' | 'holiday' | 'fun';
export type Occasion = {
  id: OccasionId;
  label: string; // tab and dialog chip
  title: string; // panel title
  phrase: string; // in a sentence: "pull a few pieces for {phrase}"
  lookName: string; // in a sentence: "the {lookName} look"
  look: Look; // the look the home panel shows
  // Where the home page already shows this outfit, the panel links there instead of repeating the photo
  seeAbove?: { href: string; label: string; line: string };
};

export const occasions: Occasion[] = [
  {
    id: 'dinner',
    label: 'Dinner out',
    title: "Stiffany's dinner look",
    phrase: 'dinner out',
    lookName: 'dinner',
    look: { photo: '03', pieces: ['Black ribbed midi dress', 'Leopard belt', 'Long cream coat'], note: captions.boots },
    seeAbove: { href: '#stiffany', label: 'See it on Stiffany, above', line: 'Stiffany has it on.' },
  },
  {
    id: 'town',
    label: 'A day in town',
    title: 'Crisp white for a day in town',
    phrase: 'a day in town',
    lookName: 'day in town',
    look: { photo: '07', pieces: ['White cinched utility jacket', 'Wide-leg jeans', 'Black tiered dress'] },
  },
  {
    id: 'weekend',
    label: 'Weekend easy',
    title: 'Plaid on the barn wall',
    phrase: 'an easy weekend',
    lookName: 'weekend',
    look: { photo: '14', pieces: ['Plaid shacket', 'Rust tank', 'Rust felt hat', 'Jeans'] },
  },
  {
    id: 'holiday',
    label: 'Holiday season',
    title: 'A little Christmas cheer',
    phrase: 'the holidays',
    lookName: 'holiday',
    look: {
      photo: '15',
      pieces: ['Merry & Bright snapback', 'Sherpa quarter zip in grey, berry or buffalo check', 'Muk Luks slipper boots'],
      note: captions.snapbacks,
    },
    seeAbove: { href: '#gifts', label: 'See the gifts, below', line: 'It is all in the gifts.' },
  },
  {
    id: 'fun',
    label: 'Something fun',
    title: 'A little playful',
    phrase: 'something fun',
    lookName: 'fun',
    look: { photo: '18', pieces: ['Pink zebra print tote', 'Black zebra print tote', 'Very wide-leg faded jeans'] },
  },
];

export const occasionById = (id: OccasionId) => occasions.find((o) => o.id === id)!;

// The hero lookbook rail. Every print links to its occasion panel. Tilts come from this list, never random.
export const rail: { photo: PhotoId; name: string; occasion: OccasionId; tilt: number }[] = [
  { photo: '04', name: 'Taupe midi, cream coat', occasion: 'town', tilt: -1.1 },
  { photo: '06', name: 'Pink plaid weather', occasion: 'weekend', tilt: 0.8 },
  { photo: '05', name: 'Fall at the door', occasion: 'weekend', tilt: -0.5 },
  { photo: '08', name: 'Easy taupe', occasion: 'town', tilt: 1.2 },
  { photo: '11', name: 'Aztec maxi, denim jacket', occasion: 'weekend', tilt: -0.8 },
  { photo: '09', name: 'Green button cardigan', occasion: 'weekend', tilt: 0.6 },
];

// Dawn's caption that goes with a rail look, if she wrote one
export const railNotes: Partial<Record<PhotoId, { note: string; draft?: 'captionBasics' }>> = {
  '04': { note: captions.boots },
  '08': { note: captions.basics, draft: 'captionBasics' },
};
