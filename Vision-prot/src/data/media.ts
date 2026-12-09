/**
 * Central Media Registry — [PLACEHOLDER]
 *
 * Replace each `src` path below with the real optimised school photographs
 * (recommended WebP/AVIF + fallback JPEG, sized to `width` and `height`).
 */

export interface MediaAsset {
  id: string;
  /** [PLACEHOLDER] Replace with production school photograph URL */
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  aspect: '16:9' | '3:4' | '1:1' | '4:5' | '4:3';
  isPlaceholder: true;
}

export const HERO_MEDIA: Record<
  'christianValues' | 'sereneEnvironment' | 'goodInstruction' | 'community',
  MediaAsset
> = {
  christianValues: {
    id: 'hero-christian-values',
    src: '/images/placeholders/hero-christian-values.svg',
    alt: 'Graduating Visioners School Kandisi pupils in navy blue gowns standing in the sunlit school courtyard',
    caption: '[PLACEHOLDER] Replace with navy graduation gowns courtyard photo',
    width: 1600,
    height: 900,
    aspect: '16:9',
    isPlaceholder: true,
  },
  sereneEnvironment: {
    id: 'hero-serene-environment',
    src: '/images/placeholders/hero-serene-environment.svg',
    alt: 'The pink two-storey classroom wing and shaded green courtyard along Kandisi Road in Ongata Rongai',
    caption: '[PLACEHOLDER] Replace with pink two-storey courtyard building photo',
    width: 1600,
    height: 900,
    aspect: '16:9',
    isPlaceholder: true,
  },
  goodInstruction: {
    id: 'hero-good-instruction',
    src: '/images/placeholders/hero-good-instruction.svg',
    alt: 'A teacher guiding primary students closely at their wooden desks inside a bright classroom',
    caption: '[PLACEHOLDER] Replace with classroom instruction photo',
    width: 1600,
    height: 900,
    aspect: '16:9',
    isPlaceholder: true,
  },
  community: {
    id: 'hero-community',
    src: '/images/placeholders/hero-community.svg',
    alt: 'Students performing a traditional Kenyan cultural dance together outdoors in front of parents and peers',
    caption: '[PLACEHOLDER] Replace with cultural performance photo',
    width: 1600,
    height: 900,
    aspect: '16:9',
    isPlaceholder: true,
  },
};

export interface MarqueePhoto extends MediaAsset {
  /** Controls horizontal tile width inside a uniform-height marquee row */
  tileShape: 'wide' | 'square' | 'portrait';
}

export interface MarqueeRow {
  id: string;
  direction: 'left' | 'right';
  durationSeconds: number;
  items: MarqueePhoto[];
}

export const MARQUEE_ROWS: MarqueeRow[] = [
  {
    id: 'row-1',
    direction: 'left',
    durationSeconds: 44,
    items: [
      {
        id: 'mq-r1-graduation',
        src: '/images/placeholders/hero-christian-values.svg',
        alt: 'Graduating Visioners School Kandisi pupils in navy blue gowns in the courtyard',
        caption: '[PLACEHOLDER] Graduation day',
        width: 1600,
        height: 900,
        aspect: '16:9',
        tileShape: 'wide',
        isPlaceholder: true,
      },
      {
        id: 'mq-r1-preschool',
        src: '/images/placeholders/marquee-preschool.svg',
        alt: 'Pre-School learners building with wooden blocks outdoors in the garden',
        caption: '[PLACEHOLDER] Pre-School outdoor play',
        width: 600,
        height: 800,
        aspect: '3:4',
        tileShape: 'portrait',
        isPlaceholder: true,
      },
      {
        id: 'mq-r1-junior-lab',
        src: '/images/placeholders/marquee-junior-lab.svg',
        alt: 'Junior High students working together on laptops and science equipment',
        caption: '[PLACEHOLDER] Junior High computer & science lab',
        width: 700,
        height: 700,
        aspect: '1:1',
        tileShape: 'square',
        isPlaceholder: true,
      },
      {
        id: 'mq-r1-environment',
        src: '/images/placeholders/marquee-environment.svg',
        alt: 'Students caring for a young tree sapling in the school courtyard',
        caption: '[PLACEHOLDER] Environmental club',
        width: 800,
        height: 600,
        aspect: '4:3',
        tileShape: 'wide',
        isPlaceholder: true,
      },
      {
        id: 'mq-r1-swimming',
        src: '/images/placeholders/marquee-swimming.svg',
        alt: 'Students taking part in supervised swimming lessons by the school pool',
        caption: '[PLACEHOLDER] Swimming & co-curricular sports',
        width: 640,
        height: 800,
        aspect: '4:5',
        tileShape: 'portrait',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'row-2',
    direction: 'right',
    durationSeconds: 50,
    items: [
      {
        id: 'mq-r2-swimming',
        src: '/images/placeholders/marquee-swimming.svg',
        alt: 'Pupils during supervised swimming lessons',
        caption: '[PLACEHOLDER] Swimming',
        width: 640,
        height: 800,
        aspect: '4:5',
        tileShape: 'portrait',
        isPlaceholder: true,
      },
      {
        id: 'mq-r2-courtyard',
        src: '/images/placeholders/hero-serene-environment.svg',
        alt: 'The pink two-storey school building framed by shaded green lawns',
        caption: '[PLACEHOLDER] Kandisi Road school courtyard',
        width: 1600,
        height: 900,
        aspect: '16:9',
        tileShape: 'wide',
        isPlaceholder: true,
      },
      {
        id: 'mq-r2-classroom',
        src: '/images/placeholders/hero-good-instruction.svg',
        alt: 'A primary teacher assisting learners at their desks during morning lessons',
        caption: '[PLACEHOLDER] Primary classroom instruction',
        width: 1600,
        height: 900,
        aspect: '4:3',
        tileShape: 'square',
        isPlaceholder: true,
      },
      {
        id: 'mq-r2-cultural',
        src: '/images/placeholders/hero-community.svg',
        alt: 'Learners performing a Kenyan cultural dance during a school celebration',
        caption: '[PLACEHOLDER] Cultural day performance',
        width: 1600,
        height: 900,
        aspect: '16:9',
        tileShape: 'wide',
        isPlaceholder: true,
      },
      {
        id: 'mq-r2-preschool',
        src: '/images/placeholders/marquee-preschool.svg',
        alt: 'Pre-Schoolers enjoying morning outdoor play',
        caption: '[PLACEHOLDER] Pre-School play',
        width: 600,
        height: 800,
        aspect: '3:4',
        tileShape: 'portrait',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'row-3',
    direction: 'left',
    durationSeconds: 47,
    items: [
      {
        id: 'mq-r3-junior-lab',
        src: '/images/placeholders/marquee-junior-lab.svg',
        alt: 'Junior High learners collaborating on laptops in the ICT lab',
        caption: '[PLACEHOLDER] ICT lab',
        width: 700,
        height: 700,
        aspect: '1:1',
        tileShape: 'square',
        isPlaceholder: true,
      },
      {
        id: 'mq-r3-cultural',
        src: '/images/placeholders/hero-community.svg',
        alt: 'Students dressed in traditional Kenyan cultural attire during celebration day',
        caption: '[PLACEHOLDER] Cultural celebration',
        width: 1600,
        height: 900,
        aspect: '16:9',
        tileShape: 'wide',
        isPlaceholder: true,
      },
      {
        id: 'mq-r3-environment',
        src: '/images/placeholders/marquee-environment.svg',
        alt: 'Environmental club learners watering a young tree on the school grounds',
        caption: '[PLACEHOLDER] Tree planting',
        width: 800,
        height: 600,
        aspect: '4:3',
        tileShape: 'portrait',
        isPlaceholder: true,
      },
      {
        id: 'mq-r3-classroom',
        src: '/images/placeholders/hero-good-instruction.svg',
        alt: 'Focused primary class learning with attentive teacher guidance',
        caption: '[PLACEHOLDER] Classroom learning',
        width: 1600,
        height: 900,
        aspect: '16:9',
        tileShape: 'wide',
        isPlaceholder: true,
      },
      {
        id: 'mq-r3-graduation',
        src: '/images/placeholders/hero-christian-values.svg',
        alt: 'Proud graduates in navy blue gowns outside the pink courtyard block',
        caption: '[PLACEHOLDER] Graduation ceremony',
        width: 1600,
        height: 900,
        aspect: '16:9',
        tileShape: 'square',
        isPlaceholder: true,
      },
    ],
  },
];

export type GalleryCategory =
  | 'School Grounds'
  | 'Learning'
  | 'Celebrations & Culture'
  | 'Sports & Clubs';

export interface GalleryItem extends MediaAsset {
  category: GalleryCategory;
  title: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-graduation',
    title: 'Pre-School Graduation in Navy Gowns',
    category: 'Celebrations & Culture',
    src: '/images/placeholders/hero-christian-values.svg',
    alt: 'Graduating Visioners School Kandisi pupils in navy blue gowns standing in the sunlit school courtyard',
    caption: '[PLACEHOLDER] Replace with navy graduation gowns courtyard photo',
    width: 1600,
    height: 900,
    aspect: '16:9',
    isPlaceholder: true,
  },
  {
    id: 'gal-pink-block',
    title: 'Kandisi Road Two-Storey Wing',
    category: 'School Grounds',
    src: '/images/placeholders/hero-serene-environment.svg',
    alt: 'The pink two-storey classroom wing and shaded green courtyard along Kandisi Road in Ongata Rongai',
    caption: '[PLACEHOLDER] Replace with pink two-storey school courtyard photo',
    width: 1600,
    height: 900,
    aspect: '16:9',
    isPlaceholder: true,
  },
  {
    id: 'gal-classroom',
    title: 'Primary Classroom Instruction',
    category: 'Learning',
    src: '/images/placeholders/hero-good-instruction.svg',
    alt: 'A teacher guiding primary students closely at their wooden desks inside a bright classroom',
    caption: '[PLACEHOLDER] Replace with classroom instruction photo',
    width: 1600,
    height: 900,
    aspect: '16:9',
    isPlaceholder: true,
  },
  {
    id: 'gal-cultural',
    title: 'Kenyan Cultural Day Performance',
    category: 'Celebrations & Culture',
    src: '/images/placeholders/hero-community.svg',
    alt: 'Students performing a traditional Kenyan cultural dance together outdoors in front of parents and peers',
    caption: '[PLACEHOLDER] Replace with cultural performance photo',
    width: 1600,
    height: 900,
    aspect: '16:9',
    isPlaceholder: true,
  },
  {
    id: 'gal-preschool',
    title: 'Pre-School Outdoor Discovery',
    category: 'Learning',
    src: '/images/placeholders/marquee-preschool.svg',
    alt: 'Pre-School learners building with wooden blocks outdoors in the garden',
    caption: '[PLACEHOLDER] Pre-School outdoor play photo',
    width: 600,
    height: 800,
    aspect: '3:4',
    isPlaceholder: true,
  },
  {
    id: 'gal-junior-lab',
    title: 'Junior High Science & ICT Lab',
    category: 'Learning',
    src: '/images/placeholders/marquee-junior-lab.svg',
    alt: 'Junior High students working together on laptops and science equipment',
    caption: '[PLACEHOLDER] Junior High science & computer lab photo',
    width: 700,
    height: 700,
    aspect: '1:1',
    isPlaceholder: true,
  },
  {
    id: 'gal-swimming',
    title: 'Swimming & Co-Curricular Games',
    category: 'Sports & Clubs',
    src: '/images/placeholders/marquee-swimming.svg',
    alt: 'Students taking part in supervised swimming lessons by the school pool',
    caption: '[PLACEHOLDER] Swimming and sports photo',
    width: 640,
    height: 800,
    aspect: '4:5',
    isPlaceholder: true,
  },
  {
    id: 'gal-environment',
    title: 'Environmental Club Tree Planting',
    category: 'Sports & Clubs',
    src: '/images/placeholders/marquee-environment.svg',
    alt: 'Environmental club learners watering a young tree on the school grounds',
    caption: '[PLACEHOLDER] Environmental club photo',
    width: 800,
    height: 600,
    aspect: '4:3',
    isPlaceholder: true,
  },
];
