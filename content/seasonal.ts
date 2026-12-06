// The seasonal gifts module on the home page. It removes itself in the browser after `showUntil`.
import type { PhotoId } from './photos';

export const seasonal = {
  id: 'gifts',
  showUntil: '2027-01-01T05:00:00Z', // midnight New Year's Day in Leonardtown
  heading: "Gifts she'll actually wear.",
  copy: 'Sherpa quarter zips, buffalo check backpacks, slipper boots and Merry & Bright caps, all at the shop now.',
  photos: ['15', '16'] as PhotoId[], // not used in "New on the racks"
};

export const seasonActive = (now: number) => now < Date.parse(seasonal.showUntil);
