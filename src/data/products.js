export const CATEGORY_TILES = [
  {
    id: 'Obsidian',
    title: 'Obsidian',
    subtitle: 'Jet Black & Charcoal Tees',
    image: '/assets/tshirts/tee_01.jpg',
  },
  {
    id: 'Alabaster',
    title: 'Alabaster',
    subtitle: 'Crisp White Editions',
    image: '/assets/tshirts/tee_05.jpg',
  },
  {
    id: 'Sandstone',
    title: 'Sandstone',
    subtitle: 'Warm Cream & Ecru',
    image: '/assets/tshirts/tee_03.jpg',
  },
  {
    id: 'Olive',
    title: 'Olive',
    subtitle: 'Earth-Toned Heavyweight',
    image: '/assets/tshirts/tee_20.jpg',
  },
];

const PLAIN_BACK = {
  'Obsidian Black': '/assets/tshirts/back_obsidian.jpg',
  'Alabaster White': '/assets/tshirts/back_alabaster.jpg',
  Sandstone: '/assets/tshirts/back_sandstone.jpg',
  'Warm Cream': '/assets/tshirts/back_sandstone.jpg',
  Olive: '/assets/tshirts/back_olive.jpg',
  'Charcoal Heather': '/assets/tshirts/back_charcoal.jpg',
};

const STUDIO_VARIANTS = {
  wordmark: [
    {
      name: 'Obsidian Black',
      hex: '#141414',
      front: '/assets/tshirts/tee_15.jpg',
      back: PLAIN_BACK['Obsidian Black'],
    },
    {
      name: 'Alabaster White',
      hex: '#F4F3EF',
      front: '/assets/tshirts/tee_08.jpg',
      back: PLAIN_BACK['Alabaster White'],
    },
    {
      name: 'Sandstone',
      hex: '#DDD0BC',
      front: '/assets/tshirts/tee_03.jpg',
      back: PLAIN_BACK.Sandstone,
    },
    {
      name: 'Olive',
      hex: '#3F4332',
      front: '/assets/tshirts/tee_20.jpg',
      back: PLAIN_BACK.Olive,
    },
  ],
  crest: [
    {
      name: 'Obsidian Black',
      hex: '#141414',
      front: '/assets/tshirts/tee_01.jpg',
      back: PLAIN_BACK['Obsidian Black'],
    },
    {
      name: 'Alabaster White',
      hex: '#F4F3EF',
      front: '/assets/tshirts/tee_05.jpg',
      back: PLAIN_BACK['Alabaster White'],
    },
    {
      name: 'Sandstone',
      hex: '#DDD0BC',
      front: '/assets/tshirts/tee_10.jpg',
      back: PLAIN_BACK.Sandstone,
    },
    {
      name: 'Olive',
      hex: '#3F4332',
      front: '/assets/tshirts/tee_06.jpg',
      back: PLAIN_BACK.Olive,
    },
  ],
  spine: [
    {
      name: 'Obsidian Black',
      hex: '#141414',
      front: '/assets/tshirts/tee_01.jpg',
      back: PLAIN_BACK['Obsidian Black'],
    },
    {
      name: 'Alabaster White',
      hex: '#F4F3EF',
      front: '/assets/tshirts/tee_18.jpg',
      back: PLAIN_BACK['Alabaster White'],
    },
    {
      name: 'Sandstone',
      hex: '#DDD0BC',
      front: '/assets/tshirts/tee_16.jpg',
      back: PLAIN_BACK.Sandstone,
    },
    {
      name: 'Olive',
      hex: '#3F4332',
      front: '/assets/tshirts/tee_20.jpg',
      back: PLAIN_BACK.Olive,
    },
  ],
};

/**
 * @typedef {Object} ColorVariant
 * @property {string} name
 * @property {string} hex
 * @property {string} front
 * @property {string} back
 */

/**
 * @param {{
 *   primaryName?: string,
 *   primaryHex?: string,
 *   primaryFront?: string,
 *   primaryBack?: string,
 *   designStyle?: 'wordmark' | 'crest' | 'spine',
 *   customColors?: ColorVariant[]
 * }} opts
 * @returns {ColorVariant[]}
 */
const buildThreeColors = ({
  primaryName = '',
  primaryHex = '#141414',
  primaryFront = '',
  primaryBack = '',
  designStyle = 'wordmark',
  customColors,
}) => {
  if (customColors) {
    return customColors;
  }

  const primary = {
    name: primaryName,
    hex: primaryHex,
    front: primaryFront,
    back: primaryBack || PLAIN_BACK[primaryName] || PLAIN_BACK.Sandstone,
  };

  const pool = STUDIO_VARIANTS[designStyle] || STUDIO_VARIANTS.wordmark;
  const excludeName = primaryName === 'Warm Cream' ? 'Sandstone' : primaryName;

  const others = pool
    .filter((item) => item.name !== excludeName)
    .slice(0, 2);

  return [primary, ...others];
};

export const PRODUCTS = [
  {
    id: 'aura-tee-01',
    name: 'Obsidian Gold-Crest Left-Chest Tee',
    category: 'Obsidian',
    price: 899,
    compareAtPrice: 1299,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Obsidian Black',
      primaryHex: '#141414',
      primaryFront: '/assets/tshirts/tee_01.jpg',
      primaryBack: PLAIN_BACK['Obsidian Black'],
      designStyle: 'crest',
    }),
    images: ['/assets/tshirts/tee_01.jpg', PLAIN_BACK['Obsidian Black']],
    fabric: '100% Combed 260gsm Supima Cotton Jersey with metallic gold embroidery.',
    careInstructions: 'Machine wash cold inside out on gentle cycle. Dry flat in shade; do not iron over gold crest.',
    isNewArrival: true,
    description:
      'Cut in a relaxed architectural drape with a ribbed crew neckline, crisp gold AURA IMPORTS left-chest insignia, and a clean plain back.',
  },
  {
    id: 'aura-tee-02',
    name: 'Alabaster Oversized Wordmark Tee',
    category: 'Alabaster',
    price: 849,
    compareAtPrice: 1199,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Alabaster White',
      primaryHex: '#F4F3EF',
      primaryFront: '/assets/tshirts/tee_02.jpg',
      primaryBack: PLAIN_BACK['Alabaster White'],
      designStyle: 'wordmark',
    }),
    images: ['/assets/tshirts/tee_02.jpg', PLAIN_BACK['Alabaster White']],
    fabric: '100% Heavyweight 280gsm Organic Cotton with high-density matte black chest print.',
    careInstructions: 'Wash cold with similar colours. Steam or cool iron on reverse.',
    isNewArrival: true,
    description:
      'Relaxed drop-shoulder silhouette in bright alabaster white, anchored by our signature centered AURA IMPORTS wordmark and an unprinted plain back.',
  },
  {
    id: 'aura-tee-03',
    name: 'Sandstone Signature Rule Tee',
    category: 'Sandstone',
    price: 879,
    compareAtPrice: 1249,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Sandstone',
      primaryHex: '#DDD0BC',
      primaryFront: '/assets/tshirts/tee_03.jpg',
      primaryBack: PLAIN_BACK.Sandstone,
      designStyle: 'wordmark',
    }),
    images: ['/assets/tshirts/tee_03.jpg', PLAIN_BACK.Sandstone],
    fabric: '100% Enzyme-Washed 260gsm Combed Cotton for a suede-soft handfeel.',
    careInstructions: 'Cold gentle wash; reshape while damp and dry flat.',
    isNewArrival: true,
    description:
      'Warm sandstone ecru tee finished with minimalist serif AURA IMPORTS typography, a fine architectural rule below, and a clean plain back.',
  },
  {
    id: 'aura-tee-04',
    name: 'Noir Atelier Gold Pocket-Logo Tee',
    category: 'Obsidian',
    price: 949,
    compareAtPrice: 1399,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Obsidian Black',
      primaryHex: '#121212',
      primaryFront: '/assets/tshirts/tee_04.jpg',
      primaryBack: PLAIN_BACK['Obsidian Black'],
      designStyle: 'crest',
    }),
    images: ['/assets/tshirts/tee_04.jpg', PLAIN_BACK['Obsidian Black']],
    fabric: '100% Long-Staple Egyptian Cotton (270gsm) with satin-gold chest print.',
    careInstructions: 'Machine wash cold inside out. Do not tumble dry.',
    isNewArrival: true,
    description:
      'Street-tailored boxy silhouette featuring discreet gold chest branding and a clean plain back for effortless evening layering.',
  },
  {
    id: 'aura-tee-05',
    name: 'Ivory Gold Monogram Crest Tee',
    category: 'Alabaster',
    price: 999,
    compareAtPrice: 1449,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Alabaster White',
      primaryHex: '#F4F3EF',
      primaryFront: '/assets/tshirts/tee_05.jpg',
      primaryBack: PLAIN_BACK['Alabaster White'],
      designStyle: 'wordmark',
    }),
    images: ['/assets/tshirts/tee_05.jpg', PLAIN_BACK['Alabaster White']],
    fabric: '100% Double-Mercerized 260gsm Cotton with lustrous champagne-gold crest print.',
    careInstructions: 'Gentle cold wash inside out; cool iron on reverse.',
    isNewArrival: true,
    description:
      'Features our sculptural gold A crest centered above the AURA IMPORTS wordmark on luminous double-mercerized white cotton with a plain back.',
  },
  {
    id: 'aura-tee-06',
    name: 'Olive Horizon Line & Trim Tee',
    category: 'Olive',
    price: 1049,
    compareAtPrice: 1499,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Olive',
      primaryHex: '#3F4332',
      primaryFront: '/assets/tshirts/tee_06.jpg',
      primaryBack: PLAIN_BACK.Olive,
      designStyle: 'crest',
    }),
    images: ['/assets/tshirts/tee_06.jpg', PLAIN_BACK.Olive],
    fabric: '100% Heavyweight Combed Cotton (275gsm) with contrast gold sleeve piping.',
    careInstructions: 'Cold wash with mild detergent; dry flat.',
    isNewArrival: false,
    description:
      'Earth-toned olive jersey accented with a clean horizontal gold chest line, metallic cuff piping, and a plain solid olive back.',
  },
  {
    id: 'aura-tee-07',
    name: 'Obsidian Gold Spine-Stripe Back Tee',
    category: 'Obsidian',
    price: 1149,
    compareAtPrice: 1649,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Obsidian Black',
      primaryHex: '#141414',
      primaryFront: '/assets/tshirts/tee_01.jpg',
      primaryBack: '/assets/tshirts/tee_07.jpg',
      designStyle: 'spine',
    }),
    images: ['/assets/tshirts/tee_07.jpg', '/assets/tshirts/tee_01.jpg'],
    fabric: '100% 280gsm Compact Loopback Cotton with dual vertical gold spine stripe.',
    careInstructions: 'Machine wash cold inside out; hang dry in shade.',
    isNewArrival: false,
    description:
      'Statement back-print silhouette featuring twin champagne-gold vertical stripes bisected by the AURA IMPORTS insignia.',
  },
  {
    id: 'aura-tee-08',
    name: 'Chalk Framed Atelier Box Tee',
    category: 'Alabaster',
    price: 799,
    compareAtPrice: 1149,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Alabaster White',
      primaryHex: '#F4F3EF',
      primaryFront: '/assets/tshirts/tee_08.jpg',
      primaryBack: PLAIN_BACK['Alabaster White'],
      designStyle: 'wordmark',
    }),
    images: ['/assets/tshirts/tee_08.jpg', PLAIN_BACK['Alabaster White']],
    fabric: '100% Ring-Spun 250gsm Cotton with fine hairline frame print.',
    careInstructions: 'Machine wash cold gentle; iron on medium reverse.',
    isNewArrival: false,
    description:
      'Clean architectural gallery frame graphic housing the AURA IMPORTS emblem on crisp chalk-white cotton with an unprinted plain back.',
  },
  {
    id: 'aura-tee-09',
    name: 'Midnight Diagonal Crest Monogram Tee',
    category: 'Obsidian',
    price: 1179,
    compareAtPrice: 1699,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Obsidian Black',
      primaryHex: '#141414',
      primaryFront: '/assets/tshirts/tee_09.jpg',
      primaryBack: PLAIN_BACK['Obsidian Black'],
      designStyle: 'wordmark',
    }),
    images: ['/assets/tshirts/tee_09.jpg', PLAIN_BACK['Obsidian Black']],
    fabric: '100% Heavyweight 280gsm Supima Jersey with gold crest & tonal diagonal hem trim.',
    careInstructions: 'Cold wash inside out; do not bleach or tumble dry.',
    isNewArrival: false,
    description:
      'Combines our bold gold A crest centerpiece with tonal-gold diagonal racing bands across the lower hem and a plain solid black back.',
  },
  {
    id: 'aura-tee-10',
    name: 'Desert Sand Sleeve-Crest Tee',
    category: 'Sandstone',
    price: 929,
    compareAtPrice: 1349,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Sandstone',
      primaryHex: '#DECDB6',
      primaryFront: '/assets/tshirts/tee_10.jpg',
      primaryBack: PLAIN_BACK.Sandstone,
      designStyle: 'crest',
    }),
    images: ['/assets/tshirts/tee_10.jpg', PLAIN_BACK.Sandstone],
    fabric: '100% 265gsm Combed Cotton with tonal brown chest print & A sleeve emblem.',
    careInstructions: 'Cold gentle wash; dry flat away from direct sunlight.',
    isNewArrival: false,
    description:
      'Relaxed sandstone silhouette finished with central wordmark typography, an A crest on the sleeve, and a clean plain back.',
  },
  {
    id: 'aura-tee-11',
    name: 'Obsidian Gold Script Signature Tee',
    category: 'Obsidian',
    price: 1029,
    compareAtPrice: 1499,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Obsidian Black',
      primaryHex: '#141414',
      primaryFront: '/assets/tshirts/tee_11.jpg',
      primaryBack: PLAIN_BACK['Obsidian Black'],
      designStyle: 'wordmark',
    }),
    images: ['/assets/tshirts/tee_11.jpg', PLAIN_BACK['Obsidian Black']],
    fabric: '100% Mercerized 260gsm Cotton with luminous gold calligraphic script.',
    careInstructions: 'Wash cold inside out on delicate setting; cool steam.',
    isNewArrival: false,
    description:
      'Fluid gold script calligraphy across deep obsidian cotton paired with an unprinted plain black back.',
  },
  {
    id: 'aura-tee-12',
    name: 'Varsity Monochrome Sleeve-Band Tee',
    category: 'Alabaster',
    price: 979,
    compareAtPrice: 1399,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Alabaster White',
      primaryHex: '#F4F3EF',
      primaryFront: '/assets/tshirts/tee_12.jpg',
      primaryBack: PLAIN_BACK['Alabaster White'],
      designStyle: 'wordmark',
    }),
    images: ['/assets/tshirts/tee_12.jpg', PLAIN_BACK['Alabaster White']],
    fabric: '100% 270gsm Heavyweight Cotton with woven black twin sleeve bands.',
    careInstructions: 'Machine wash cold; reshape collar and sleeves while damp.',
    isNewArrival: false,
    description:
      'Athletic luxury cut with crisp black double bands encircling both sleeves, bold front typography, and a clean plain back.',
  },
  {
    id: 'aura-tee-13',
    name: 'Charcoal Heather Essential Tee',
    category: 'Obsidian',
    price: 829,
    compareAtPrice: 1199,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Charcoal Heather',
      primaryHex: '#34363A',
      primaryFront: '/assets/tshirts/tee_13.jpg',
      primaryBack: PLAIN_BACK['Charcoal Heather'],
      designStyle: 'crest',
    }),
    images: ['/assets/tshirts/tee_13.jpg', PLAIN_BACK['Charcoal Heather']],
    fabric: '100% Heathered Charcoal Ring-Spun Cotton (255gsm) with crisp ivory chest & sleeve prints.',
    careInstructions: 'Machine wash cold; tumble dry low or dry flat.',
    isNewArrival: false,
    description:
      'Soft textured charcoal melange finish paired with minimalist chest branding, a subtle sleeve A mark, and a plain charcoal back.',
  },
  {
    id: 'aura-tee-14',
    name: 'Alpine Monochrome Back-Graphic Tee',
    category: 'Alabaster',
    price: 1199,
    compareAtPrice: 1799,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      customColors: [
        {
          name: 'Alabaster White',
          hex: '#F4F3EF',
          front: '/assets/tshirts/tee_08.jpg',
          back: '/assets/aistudio/image_0003ec56.png',
        },
        {
          name: 'Obsidian Black',
          hex: '#141414',
          front: '/assets/tshirts/tee_01.jpg',
          back: '/assets/tshirts/alpine_back_obsidian.jpg',
        },
        {
          name: 'Sandstone',
          hex: '#DDD0BC',
          front: '/assets/tshirts/tee_03.jpg',
          back: '/assets/tshirts/alpine_back_sandstone.jpg',
        },
      ],
    }),
    images: ['/assets/aistudio/image_0003ec56.png', '/assets/tshirts/tee_08.jpg'],
    fabric: '100% Heavyweight 280gsm Cotton featuring fine monochrome ink engraving print.',
    careInstructions: 'Machine wash cold inside out; iron on reverse only.',
    isNewArrival: false,
    description:
      'Artisanal monochrome mountain etching framed by upper and lower AURA IMPORTS typography across an oversized back panel, paired with a clean minimalist front.',
  },
  {
    id: 'aura-tee-15',
    name: 'Obsidian Twin-Rule & Cuff Stripe Tee',
    category: 'Obsidian',
    price: 1079,
    compareAtPrice: 1549,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Obsidian Black',
      primaryHex: '#141414',
      primaryFront: '/assets/tshirts/tee_15.jpg',
      primaryBack: PLAIN_BACK['Obsidian Black'],
      designStyle: 'wordmark',
    }),
    images: ['/assets/tshirts/tee_15.jpg', PLAIN_BACK['Obsidian Black']],
    fabric: '100% 265gsm Combed Cotton with metallic gold flanking rules and cuff accents.',
    careInstructions: 'Cold gentle wash inside out; do not iron directly on print.',
    isNewArrival: false,
    description:
      'Symmetrical gold horizon lines flank the center emblem and echo cleanly across both short sleeves, balanced by a plain black back.',
  },
  {
    id: 'aura-tee-16',
    name: 'Warm Cream Atelier Hanger Tee',
    category: 'Sandstone',
    price: 749,
    compareAtPrice: 1099,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Warm Cream',
      primaryHex: '#E5DAC7',
      primaryFront: '/assets/tshirts/tee_16.jpg',
      primaryBack: PLAIN_BACK['Warm Cream'],
      designStyle: 'wordmark',
    }),
    images: ['/assets/tshirts/tee_16.jpg', PLAIN_BACK['Warm Cream']],
    fabric: '100% 260gsm Unbleached Combed Cotton with dense charcoal serif print.',
    careInstructions: 'Machine wash cold with neutral detergent; dry flat.',
    isNewArrival: false,
    description:
      'Refined everyday essential in warm cream with reinforced double-rib neckline, crisp chest branding, and an unprinted plain back.',
  },
  {
    id: 'aura-tee-17',
    name: 'Obsidian Gold-Shoulder Raglan Tee',
    category: 'Obsidian',
    price: 1129,
    compareAtPrice: 1599,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Obsidian Black',
      primaryHex: '#141414',
      primaryFront: '/assets/tshirts/tee_17.jpg',
      primaryBack: PLAIN_BACK['Obsidian Black'],
      designStyle: 'crest',
    }),
    images: ['/assets/tshirts/tee_17.jpg', PLAIN_BACK['Obsidian Black']],
    fabric: '100% 275gsm Compact Jersey with woven gold shoulder tape & left-chest A crest.',
    careInstructions: 'Machine wash cold inside out; hang dry.',
    isNewArrival: false,
    description:
      'Architectural gold shoulder tape alongside a gilded left-chest crest, sleeve monogram, and a clean plain black back.',
  },
  {
    id: 'aura-tee-18',
    name: 'Ivory Vertical Axis Graphic Tee',
    category: 'Alabaster',
    price: 919,
    compareAtPrice: 1349,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Alabaster White',
      primaryHex: '#F4F3EF',
      primaryFront: '/assets/tshirts/tee_18.jpg',
      primaryBack: PLAIN_BACK['Alabaster White'],
      designStyle: 'spine',
    }),
    images: ['/assets/tshirts/tee_18.jpg', PLAIN_BACK['Alabaster White']],
    fabric: '100% 260gsm Supima Cotton with sharp architectural vertical linework.',
    careInstructions: 'Machine wash cold; cool iron on reverse.',
    isNewArrival: false,
    description:
      'Modernist vertical axis strokes intersect the AURA IMPORTS wordmark on heavyweight bright ivory jersey with a clean plain back.',
  },
  {
    id: 'aura-tee-19',
    name: 'Noir Vertical Spine Gold Back Tee',
    category: 'Obsidian',
    price: 1159,
    compareAtPrice: 1699,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Obsidian Black',
      primaryHex: '#141414',
      primaryFront: '/assets/tshirts/tee_01.jpg',
      primaryBack: '/assets/tshirts/tee_19.jpg',
      designStyle: 'spine',
    }),
    images: ['/assets/tshirts/tee_19.jpg', '/assets/tshirts/tee_01.jpg'],
    fabric: '100% Heavyweight 280gsm Cotton with vertical gold spine typography.',
    careInstructions: 'Cold wash inside out; do not tumble dry.',
    isNewArrival: false,
    description:
      'Vertical gold axis anchored by the A monogram runs down the center spine with clean spaced AURA IMPORTS lettering.',
  },
  {
    id: 'aura-tee-20',
    name: 'Olive Heritage Gold-Chest Tee',
    category: 'Olive',
    price: 959,
    compareAtPrice: 1399,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: buildThreeColors({
      primaryName: 'Olive',
      primaryHex: '#414533',
      primaryFront: '/assets/tshirts/tee_20.jpg',
      primaryBack: PLAIN_BACK.Olive,
      designStyle: 'wordmark',
    }),
    images: ['/assets/tshirts/tee_20.jpg', PLAIN_BACK.Olive],
    fabric: '100% 265gsm Combed Cotton Jersey in deep olive with brushed-gold center print.',
    careInstructions: 'Machine wash cold gentle cycle; dry flat in shade.',
    isNewArrival: false,
    description:
      'Deep olive luxury tee finished with warm metallic gold AURA IMPORTS lettering, signature horizontal rule, and an unprinted plain olive back.',
  },
];

export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
