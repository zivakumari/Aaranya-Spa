import heroSpaImg from '../assets/images/hero_spa.jpg';
import swedishImg from '../assets/images/swedish_massage.jpg';
import deepTissueImg from '../assets/images/deep_tissue.jpg';
import aromatherapyImg from '../assets/images/aromatherapy.jpg';
import coupleSpaImg from '../assets/images/couple_spa.jpg';
import relaxationImg from '../assets/images/relaxation_massage.jpg';
import bodySpaImg from '../assets/images/body_spa.jpg';
import aboutSanctuaryImg from '../assets/images/about_sanctuary.jpg';
import spaReceptionImg from '../assets/images/spa_reception.jpg';

export const brandImages = {
  heroSpa: heroSpaImg,
  aboutSanctuary: aboutSanctuaryImg,
  reception: spaReceptionImg,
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
      'Calm Swedish massage table preparation with folded ivory cotton towels, natural oil bottle, and eucalyptus leaves at Aaranya Spa in Vaishali Nagar, Jaipur',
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
      'Smooth dark basalt stones, herbal linen poultices, and amber oil bottle arranged on a sandstone tray for deep tissue massage in Vaishali Nagar, Jaipur',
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
      'Natural aromatherapy essentials including amber oil bottles, lavender sprigs, eucalyptus, sandalwood pieces, and a ceramic diffuser at Aaranya Spa',
    shortDescription:
      'A soothing botanical ritual combining gentle massage with calming natural aromas such as lavender, eucalyptus, and warm sandalwood notes.',
    highlights: [
      'Fragrance preferences discussed softly before your session begins',
      'Pairs gentle touch with calm ambient scents for mental clarity',
      'Thoughtful choice for guests seeking emotional rest and quiet stillness',
    ],
  },
  {
    id: 'couple-spa',
    title: 'Couple Spa',
    category: 'couple',
    categoryLabel: 'Shared Experience',
    route: '/couple-spa',
    image: coupleSpaImg,
    imageAlt:
      'Serene private couple spa room with two side-by-side teak massage beds in ivory and warm beige linens at Aaranya Spa in Vaishali Nagar, Jaipur',
    shortDescription:
      'A peaceful shared session designed for two guests to unwind side by side in a serene, softly lit setting in Vaishali Nagar, Jaipur.',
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
      'Tranquil spa relaxation corner with ivory linen daybed, warm wooden table with herbal tea, and soft natural shadows in Jaipur',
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
      'Natural body spa preparation featuring ceramic bowls with botanical scrub, sea salt, natural loofah, and warm folded towels at Aaranya Spa Jaipur',
    shortDescription:
      'Thoughtfully curated body care rituals inspired by natural textures and botanical ingredients to refresh tired skin and restore comfort.',
    highlights: [
      'Focuses on gentle exfoliation, hydration, and full-body relaxation',
      'Simple, nature-inspired care tailored around skin comfort',
      'Session combinations shared personally upon enquiry',
    ],
  },
];

// Featured 6 images on Homepage covering all requested categories
export const homepageGalleryItems = [
  {
    id: 'massage-room',
    src: heroSpaImg,
    category: 'interiors',
    alt: 'Sunlit massage room at Aaranya Spa in Vaishali Nagar, Jaipur with warm lime-plaster arch, teak massage bed, and brass bowl of jasmine',
    caption: 'Massage Room',
  },
  {
    id: 'spa-interiors',
    src: aboutSanctuaryImg,
    category: 'interiors',
    alt: 'Calm spa interiors with warm sandstone arches, lush green foliage, and peaceful natural light in Jaipur',
    caption: 'Spa Interiors',
  },
  {
    id: 'reception-area',
    src: spaReceptionImg,
    category: 'interiors',
    alt: 'Warm welcoming spa reception area with scalloped plaster arch, carved teak desk, forest green seating, and morning sunlight',
    caption: 'Reception Area',
  },
  {
    id: 'massage-therapy',
    src: swedishImg,
    category: 'therapy',
    alt: 'Massage therapy room setup with folded ivory linens, golden botanical oil bottle, and fresh eucalyptus leaves',
    caption: 'Massage Therapy',
  },
  {
    id: 'relaxation-environment',
    src: relaxationImg,
    category: 'rituals',
    alt: 'Peaceful relaxation environment with ivory linen daybed and ceramic cup of herbal tea',
    caption: 'Relaxation Environment',
  },
  {
    id: 'couple-spa-setup',
    src: coupleSpaImg,
    category: 'therapy',
    alt: 'Couple spa setup featuring two side-by-side teak massage beds dressed in ivory and warm beige linens',
    caption: 'Couple Spa Setup',
  },
];

// Full curated gallery for the dedicated /gallery page
export const galleryItems = [
  ...homepageGalleryItems,
  {
    id: 'aroma-ritual',
    src: aromatherapyImg,
    category: 'rituals',
    alt: 'Botanical essential oils, lavender sprigs, eucalyptus, sandalwood, and ceramic diffuser at Aaranya Spa Jaipur',
    caption: 'Botanical Aromatherapy Notes',
  },
  {
    id: 'body-rituals',
    src: bodySpaImg,
    category: 'rituals',
    alt: 'Natural body spa bowls with botanical scrub, sea salt, loofah, and folded ivory towels',
    caption: 'Body Spa Ritual Setup',
  },
  {
    id: 'deep-tissue-prep',
    src: deepTissueImg,
    category: 'therapy',
    alt: 'Warm basalt stones and herbal linen poultices on a sandstone tray for deep tissue therapy',
    caption: 'Herbal Poultice & Stones',
  },
];

export const galleryCategories = [
  { id: 'all', label: 'All Photos' },
  { id: 'interiors', label: 'Spaces & Interiors' },
  { id: 'therapy', label: 'Massage & Couple Spa' },
  { id: 'rituals', label: 'Relaxation & Rituals' },
];

export const serviceCategories = [
  { id: 'all', label: 'All Services' },
  { id: 'massage', label: 'Massage Therapy' },
  { id: 'couple', label: 'Couple Spa' },
  { id: 'aromatherapy', label: 'Aromatherapy' },
  { id: 'body', label: 'Body Spa' },
];
