import heroSpaImg from '../assets/images/hero_spa.jpg';
import swedishImg from '../assets/images/swedish_massage.jpg';
import deepTissueImg from '../assets/images/deep_tissue.jpg';
import aromatherapyImg from '../assets/images/aromatherapy.jpg';
import coupleSpaImg from '../assets/images/couple_spa.jpg';
import relaxationImg from '../assets/images/relaxation_massage.jpg';
import bodySpaImg from '../assets/images/body_spa.jpg';
import aboutSanctuaryImg from '../assets/images/about_sanctuary.jpg';

export const brandImages = {
  heroSpa: heroSpaImg,
  aboutSanctuary: aboutSanctuaryImg,
  coupleSpa: coupleSpaImg,
  relaxation: relaxationImg,
  bodySpa: bodySpaImg,
  aromatherapy: aromatherapyImg,
  swedish: swedishImg,
  deepTissue: deepTissueImg,
};

export const services = [
  {
    id: 'swedish-massage',
    title: 'Swedish Massage',
    category: 'massage',
    categoryLabel: 'Massage Therapy',
    route: '/massage-therapy#swedish',
    image: swedishImg,
    imageAlt:
      'Calm Swedish massage table preparation with folded ivory cotton towels, natural oil bottle, and eucalyptus leaves at Aaranya Spa in Jaipur',
    shortDescription:
      'Gentle, flowing strokes designed to quiet the nervous system, ease everyday muscle tension, and invite a deep sense of unhurried calm.',
    highlights: [
      'Smooth, rhythmic full-body strokes tailored to your preferred comfort',
      'Calm, unhurried pace ideal for first-time spa visitors or quiet unwinding',
      'Warm botanical oils selected for a soothing, natural skin feel',
    ],
  },
  {
    id: 'deep-tissue-massage',
    title: 'Deep Tissue Massage',
    category: 'massage',
    categoryLabel: 'Massage Therapy',
    route: '/massage-therapy#deep-tissue',
    image: deepTissueImg,
    imageAlt:
      'Smooth dark basalt stones, herbal linen poultices, and amber oil bottle arranged on a sandstone tray for deep tissue massage in Jaipur',
    shortDescription:
      'Slow, focused pressure targeting areas of built-up stiffness and fatigue in the back, shoulders, and neck for grounded physical ease.',
    highlights: [
      'Measured, attentive pressure focused on tense muscle groups',
      'Helpful after long travel days, desk hours, or physically demanding weeks',
      'Intensity adjusted continuously in conversation with your comfort',
    ],
  },
  {
    id: 'aromatherapy',
    title: 'Aromatherapy',
    category: 'aromatherapy',
    categoryLabel: 'Sensory Wellness',
    route: '/aromatherapy',
    image: aromatherapyImg,
    imageAlt:
      'Natural aromatherapy essentials including amber oil bottles, lavender sprigs, eucalyptus, sandalwood pieces, and a ceramic diffuser',
    shortDescription:
      'A soothing botanical ritual combining gentle massage with calming natural aromas such as lavender, eucalyptus, and warm sandalwood notes.',
    highlights: [
      'Fragrance preferences discussed softly before your session begins',
      'Pairs gentle touch with calm ambient scents for mental clarity',
      'Thoughtful choice for guests seeking emotional rest and quiet stillness',
    ],
  },
  {
    id: 'couple-massage',
    title: 'Couple Massage',
    category: 'couple',
    categoryLabel: 'Shared Experience',
    route: '/couple-spa',
    image: coupleSpaImg,
    imageAlt:
      'Serene private couple spa room with two side-by-side teak massage beds in ivory and warm beige linens with rose petals',
    shortDescription:
      'A peaceful shared session designed for two guests to unwind side by side in a serene, softly lit setting in Jaipur.',
    highlights: [
      'Unhurried shared ambience for anniversaries, quiet weekends, or celebrations',
      'Each guest can share individual comfort and aroma preferences',
      'Private booking details and availability confirmed directly upon enquiry',
    ],
  },
  {
    id: 'relaxation-massage',
    title: 'Relaxation Massage',
    category: 'massage',
    categoryLabel: 'Massage Therapy',
    route: '/massage-therapy#relaxation',
    image: relaxationImg,
    imageAlt:
      'Tranquil spa relaxation corner with ivory linen daybed, warm wooden table with herbal tea, and soft natural shadows',
    shortDescription:
      'An enveloping, light-to-medium touch experience centred purely on slowing down, letting go of screen fatigue, and resting deeply.',
    highlights: [
      'Gentle, continuous rhythm crafted for calm and mental quietness',
      'Ideal as a midday reset or gentle evening wind-down',
      'Leaves you feeling lighter, rested, and unhurried',
    ],
  },
  {
    id: 'body-spa-treatments',
    title: 'Body Spa Treatments',
    category: 'body',
    categoryLabel: 'Body Rituals',
    route: '/body-massage',
    image: bodySpaImg,
    imageAlt:
      'Natural body spa preparation featuring ceramic bowls with botanical scrub, sea salt, natural loofah, and warm folded towels',
    shortDescription:
      'Thoughtfully curated body care rituals inspired by natural textures and botanical ingredients to refresh tired skin and restore comfort.',
    highlights: [
      'Focuses on gentle exfoliation, hydration, and full-body relaxation',
      'Simple, nature-inspired care tailored around skin comfort',
      'Session combinations shared personally upon enquiry',
    ],
  },
];

export const galleryItems = [
  {
    id: 'sanctuary-room',
    src: heroSpaImg,
    alt: 'Sunlit Aaranya Spa sanctuary room in Jaipur with warm lime-plaster arch, teak massage bed, and brass bowl of jasmine',
    caption: 'The Quiet Sanctuary Room',
  },
  {
    id: 'courtyard-entrance',
    src: aboutSanctuaryImg,
    alt: 'Serene courtyard walkway with warm sandstone arches, lush green foliage, and peaceful natural light',
    caption: 'Calm Sandstone Corridor',
  },
  {
    id: 'couple-suite',
    src: coupleSpaImg,
    alt: 'Private couple spa room with side-by-side teak beds dressed in ivory linens',
    caption: 'Shared Couple Retreat',
  },
  {
    id: 'aroma-ritual',
    src: aromatherapyImg,
    alt: 'Botanical essential oils, lavender, eucalyptus, sandalwood, and ceramic diffuser',
    caption: 'Botanical Aromatherapy Notes',
  },
  {
    id: 'body-rituals',
    src: bodySpaImg,
    alt: 'Natural body spa bowls with botanical scrub, sea salt, and folded ivory towels',
    caption: 'Natural Body Spa Preparation',
  },
  {
    id: 'relaxation-corner',
    src: relaxationImg,
    alt: 'Peaceful lounge corner with ivory daybed and ceramic cup of herbal tea',
    caption: 'Unhurried Recovery Lounge',
  },
];

export const serviceCategories = [
  { id: 'all', label: 'All Services' },
  { id: 'massage', label: 'Massage Therapy' },
  { id: 'couple', label: 'Couple Spa' },
  { id: 'aromatherapy', label: 'Aromatherapy' },
  { id: 'body', label: 'Body Spa' },
];
