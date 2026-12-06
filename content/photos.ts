// The 21 real photos. Sizes come from content/photo-manifest.json (npm run manifest), never typed by hand.
// What each photo shows comes from Hunter's photo map (docs/previous-build-spec.md, section 0).
import manifest from './photo-manifest.json';

export type PhotoId =
  | '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11'
  | '12' | '13' | '14' | '15' | '16' | '17' | '18' | '19' | '20' | '21';

export type Category = 'sweaters' | 'jackets' | 'dresses' | 'denim' | 'bags' | 'cozy' | 'tees';

export type Photo = {
  id: PhotoId;
  src: string;
  width: number; // natural width, px
  height: number; // natural height, px
  printMax: number; // design cap in CSS px (half the natural width)
  alt: string; // what is shown
  caption: string; // plain caption under the print
  phrase: string; // how a text message to Dawn names it
  categories: Category[];
  sized: boolean; // false for caps, bags and slipper boots: the dialog skips the S to XL step
};

type Entry = { file: string; src: string; width: number; height: number; printMax: number };
const m = manifest.photos as Record<PhotoId, Entry>;

const p = (
  id: PhotoId,
  alt: string,
  caption: string,
  phrase: string,
  categories: Category[],
  sized = true,
): Photo => ({ id, src: m[id].src, width: m[id].width, height: m[id].height, printMax: m[id].printMax, alt, caption, phrase, categories, sized });

export const photos: Record<PhotoId, Photo> = {
  '01': p('01',
    "The Style by Dawn shopfront inside Shepherd's Old Field Market: a sage sign reading Style By Dawn, Be your best you, under string lights and barnwood beams",
    "Inside Shepherd's Old Field Market, a block off the square", 'shopfront', [], false),
  '02': p('02', 'The Style by Dawn shopfront with its sage sign and the door open to the pink interior',
    'Come on in, the door is open', 'shopfront', [], false),
  '03': p('03',
    'Stiffany the shop mannequin in a black ribbed midi dress with a leopard belt, then the same look with a long cream coat',
    'Black ribbed midi, leopard belt, cream coat', 'black ribbed midi dress and cream coat', ['dresses', 'jackets']),
  '04': p('04',
    'Stiffany in a taupe ribbed midi dress with a leopard belt and a long cream coat, a star tote behind her',
    'Taupe ribbed midi, cream coat', 'taupe ribbed midi dress and cream coat', ['dresses', 'jackets']),
  '05': p('05',
    'Three fall looks at the shop door: leopard overalls with a cream hat, an olive long vest over florals, and a sherpa jacket with wide-leg jeans',
    'Leopard overalls, olive vest, sherpa jacket', 'fall look from the shop door photo', ['jackets', 'denim']),
  '06': p('06', 'A pink plaid shacket over a white tee with jeans and a taupe wide-brim hat',
    'Pink plaid shacket, wide-brim hat', 'pink plaid shacket', ['jackets']),
  '07': p('07', 'A white cinched utility jacket with wide-leg jeans beside a black tiered dress and a crossbody bag',
    'White utility jacket, black tiered dress', 'white utility jacket', ['jackets', 'dresses', 'denim']),
  '08': p('08', 'A taupe cropped cardigan with a tan leather crossbody bag and sailor-pocket wide-leg jeans',
    'Taupe cropped cardigan, leather crossbody', 'taupe cropped cardigan', ['sweaters', 'denim', 'bags']),
  '09': p('09', 'A green button cardigan on a dress form wearing a purple velvet witch hat',
    'Green cardigan, velvet witch hat', 'green cardigan', ['sweaters']),
  '10': p('10', 'A cream and caramel cable cardigan with a leather crossbody in the shop window',
    'Cable cardigan in the window', 'cable cardigan from the window', ['sweaters']),
  '11': p('11', 'The shop window: an aztec striped maxi with a denim jacket and rust hat beside a white denim jacket over a plaid dress',
    'Aztec maxi, denim jacket, rust hat', 'aztec maxi and denim jacket', ['dresses', 'jackets', 'denim']),
  '12': p('12',
    'Three holiday snapback caps: Merry and Bright with a red polka dot brim, MERRY with a buffalo plaid brim, and Merry and Bright with a green stripe brim',
    'Merry & Bright snapback caps', 'Merry & Bright snapback', ['bags', 'cozy'], false),
  '13': p('13', 'A 250 Years of Freedom graphic tee on a dress form with a navy star sun hat',
    '250 Years of Freedom tee, star sun hat', '250 Years of Freedom tee', ['tees', 'bags']),
  '14': p('14', 'Two plaid shackets and a rust tank on a barnwood wall with a rust felt hat and jeans below',
    'Plaid shackets, rust felt hat', 'plaid shacket', ['jackets', 'bags', 'denim']),
  '15': p('15', 'Grey, berry and buffalo check sherpa quarter zips hanging over buffalo check sherpa backpacks',
    'Sherpa quarter zips, buffalo check backpacks', 'sherpa quarter zip', ['cozy', 'jackets', 'bags']),
  '16': p('16', 'Fair isle knit slipper boots with sherpa cuffs and Muk Luks tags on a wooden shelf',
    'Muk Luks slipper boots', 'Muk Luks slipper boots', ['cozy'], false),
  '17': p('17', 'Close-up of an olive quilted vest over a dark floral top',
    'Olive quilted vest, floral top', 'olive quilted vest', ['jackets']),
  '18': p('18', 'Pink and black zebra print totes beside very wide-leg faded jeans',
    'Zebra totes, wide-leg jeans', 'zebra tote', ['bags', 'denim']),
  '19': p('19', 'The barnwood and galvanised denim table with graphic tees and caps on the wall behind',
    'Denim table, graphic tees', 'jeans from the denim table', ['denim', 'tees']),
  '20': p('20', 'A close stack of jeans showing back pockets and tags',
    'Jeans, stacked and tagged', 'jeans from the stack', ['denim']),
  '21': p('21', 'A navy canvas bag with a white embroidered pattern and leather straps on barnwood',
    'Navy embroidered crossbody', 'navy embroidered crossbody', ['bags'], false),
};
