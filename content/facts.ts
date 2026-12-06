// Every fact on the site lives here, with its source beside it. Invent nothing.
// This file has no imports, so the unit tests can load it directly with Node.
//
// Sources
//   Brief   Hunter's confirmed facts in BUILD-SPEC.md section 0 (December 2026)
//   GBP     Google Business Profile
//   FB      Dawn's Facebook page (facebook.com/shopstylebydawn): page info, posts, recommendations
//   IG      Instagram bio (@style_by_dawn)
//   BayNet  The BayNet article, March 2026
//   Sign    The shop sign in photo 01
//   Map     Hunter's photo map (docs/previous-build-spec.md, section 0): what each photo shows

export const business = {
  name: 'Style by Dawn', // Brief, Sign, FB page name
  owner: 'Dawn', // Brief. (BayNet gives her surname; the site only ever says "Dawn".)

  address: {
    street: '22725 Duke Street', // Brief, GBP
    city: 'Leonardtown', // Brief, GBP
    region: 'MD', // Brief, GBP
    postalCode: '20650', // Brief, GBP
    country: 'US',
  },
  addressLine: '22725 Duke Street, Leonardtown, MD 20650', // Brief, GBP
  market: "Shepherd's Old Field Market", // Brief, GBP "Located in: Shepherd's Old Field Market"
  marketShort: 'SOF Market', // Brief; Dawn's own shorthand (BayNet quote)
  nearby: 'a block off the square', // FB posts: "just about a block off the square"
  county: "St. Mary's County", // BayNet: she grew up in St. Mary's County; Leonardtown is its county seat
  state: 'Maryland',

  phoneDisplay: '(301) 461-3147', // Brief (confirmed), FB "mobile" listing
  phoneE164: '+13014613147',
  phoneHref: 'tel:+13014613147',
  smsHref: 'sms:+13014613147',
  email: 'mystylebydawn@gmail.com', // Brief, FB contact info

  facebook: 'https://www.facebook.com/shopstylebydawn', // Brief, FB
  facebookReviews: 'https://www.facebook.com/shopstylebydawn/reviews', // FB recommendations tab
  instagram: 'https://www.instagram.com/style_by_dawn/', // IG @style_by_dawn
  instagramHandle: '@style_by_dawn', // IG
  googleReviews: null as string | null, // Not known yet: ask Dawn (see drafts)

  sinceYear: 2016, // Brief; BayNet quote: "since SOF opened in 2016"
  historyLine: "Dawn has run boutiques at Shepherd's Old Field Market in Leonardtown since it opened in 2016.", // Brief

  // Her own lines, word for word
  tagline: 'Be your best you.', // Brief. The sign (photo 01) reads "Be your best you!"
  signLine: 'Be your best you!', // Sign
  aim: "Women's fashion at affordable prices to help you feel fabulous every day!", // Brief, FB bio
  mannequin: 'Stiffany', // Brief, FB posts
} as const;

// Hours: Brief, GBP and her Facebook post, Nov 2026. Index 0 = Sunday (matches Date.getDay()).
export type DayHours = { day: string; short: string; open: string | null; close: string | null; label: string };
export const hours: DayHours[] = [
  { day: 'Sunday', short: 'Sun', open: '11:00', close: '17:00', label: '11 AM to 5 PM' },
  { day: 'Monday', short: 'Mon', open: null, close: null, label: 'Closed' },
  { day: 'Tuesday', short: 'Tue', open: '10:00', close: '19:00', label: '10 AM to 7 PM' },
  { day: 'Wednesday', short: 'Wed', open: '10:00', close: '19:00', label: '10 AM to 7 PM' },
  { day: 'Thursday', short: 'Thu', open: '10:00', close: '19:00', label: '10 AM to 7 PM' },
  { day: 'Friday', short: 'Fri', open: '10:00', close: '19:00', label: '10 AM to 7 PM' },
  { day: 'Saturday', short: 'Sat', open: '10:00', close: '19:00', label: '10 AM to 7 PM' },
];
export const hoursSummary = 'Tuesday to Saturday 10 AM to 7 PM, Sunday 11 AM to 5 PM, Monday closed.'; // Brief
export const hoursShort = 'Tue to Sat 10 AM to 7 PM, Sun 11 AM to 5 PM'; // Brief
export const timeZone = 'America/New_York';

// Dawn's captions, word for word from her Facebook posts. Quote exactly, never rewrite.
export const captions = {
  boots: 'Just add your favorite boots for an effortlessly polished outfit, perfect for dinner out or a day in town!', // FB
  cropCardi: 'Super soft and perfect for Fall, this super soft cropped cardi pairs perfectly with your favorite jeans or skirt!', // FB
  // DRAFT: captionBasics. Confirm this caption belongs to photo 08 (it is hidden in live mode until then)
  basics:
    'Gear up for Fall with the basics! Check out this wool blend cardi, perfect in this neutral taupe color! Jeans by Artemis Vintage, and leather Myra bag to finish off the look!', // FB
  snapbacks: 'These newly added snapbacks are giving your favorite jeans and sweatshirt a little Christmas cheer!', // FB
  stiffany: 'Stiffany is ready to head out in style!', // FB post in Stiffany's voice
} as const;

// Reviews: Facebook recommendations, the only reviews that exist. Plain attributed text only.
// Never aggregateRating or review markup.
export const reviews = {
  jessica: {
    name: 'Jessica R.', // FB
    date: 'April 2019', // FB
    excerpt:
      'Dawn actually helped me so much! She helped me pick out some amazing outfits, and showed me different ways to wear the items.', // FB, the end of her first paragraph (it opens "I met the owner Dawn, and she was wonderful!")
    second: 'The clothes are all superb, amazing, boutique quality, but affordable prices!', // FB, her second paragraph
  },
  delores: { name: "De'Lores R.", date: 'November 2018', quote: 'Great clothes and affordable check her out!' }, // FB
  annmarie: { name: 'AnnMarie A.', date: null, quote: 'Beautiful Apparel! Friendly Customer Service!' }, // FB, no date shown
} as const;

// DRAFT: secondShop. Confirm she wants Style House on this site and what it is (hidden in live mode until then)
export const secondShop = {
  name: 'Style House on Park Avenue', // Brief, BayNet
  inside: 'The Inn at Leonardtown', // BayNet, March 2026 ribbon cutting
  address: '41655 Park Avenue, Leonardtown', // BayNet
};

// What Dawn still has to confirm before launch. Each marker comment in the code names one of these ids.
// In live mode each one is hidden (or, for the logo, the font-set wordmark stays), and `npm run build` refuses a live build while this list is
// not empty (ALLOW_DRAFT_IN_LIVE=1 lets a local QA build through; never deploy that build).
export const drafts = [
  { id: 'captionBasics', what: 'Her "Gear up for Fall with the basics!" caption is shown with photo 08. Confirm it belongs to that photo.' },
  { id: 'secondShop', what: 'Style House on Park Avenue: what it is, whether it is open, whether she wants it on this site.' },
  { id: 'logo', what: 'The wordmark is set in two fonts from her sign. Ask for her real logo file (SVG, AI, EPS, PDF or a large transparent PNG).' },
  { id: 'dawnPhoto', what: 'A portrait photo of Dawn in the shop, and her OK to use it (reserved slot on /meet-dawn).' },
  { id: 'googleReviews', what: 'Her Google review link, if a Google Business Profile exists (reserved slot in "What shoppers say").' },
] as const;
export type DraftId = (typeof drafts)[number]['id'];

export const mapsDirectionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`${business.market}, ${business.addressLine}`);
export const mapsPlaceUrl =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${business.name}, ${business.addressLine}`);
export const appleMapsUrl =
  'https://maps.apple.com/?q=' + encodeURIComponent(business.name) + '&address=' + encodeURIComponent(business.addressLine);
export const mapsEmbedUrl = 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent(business.addressLine);
