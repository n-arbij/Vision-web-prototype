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

export interface MarqueeColumn {
  id: string;
  offsetTop: 'none' | 'sm' | 'md';
  items: MediaAsset[];
}

export const MARQUEE_COLUMNS: MarqueeColumn[] = [
  {
    id: 'col-1',
    offsetTop: 'none',
    items: [
      {
        id: 'mq-preschool',
        src: '/images/placeholders/marquee-preschool.svg',
        alt: 'Pre-School learners building with wooden blocks outdoors in the garden',
        caption: '[PLACEHOLDER] Pre-School outdoor play',
        width: 600,
        height: 800,
        aspect: '3:4',
        isPlaceholder: true,
      },
      {
        id: 'mq-environment',
        src: '/images/placeholders/marquee-environment.svg',
        alt: 'Students caring for a young tree sapling in the school courtyard',
        caption: '[PLACEHOLDER] Environmental club',
        width: 800,
        height: 600,
        aspect: '4:3',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'col-2',
    offsetTop: 'md',
    items: [
      {
        id: 'mq-junior-lab',
        src: '/images/placeholders/marquee-junior-lab.svg',
        alt: 'Junior High students working together on laptops and science equipment',
        caption: '[PLACEHOLDER] Junior High computer & science lab',
        width: 700,
        height: 700,
        aspect: '1:1',
        isPlaceholder: true,
      },
      {
        id: 'mq-graduation',
        src: '/images/placeholders/hero-christian-values.svg',
        alt: 'Pupils smiling in navy graduation gowns outside the main courtyard',
        caption: '[PLACEHOLDER] Graduation day',
        width: 1600,
        height: 900,
        aspect: '4:3',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'col-3',
    offsetTop: 'sm',
    items: [
      {
        id: 'mq-swimming',
        src: '/images/placeholders/marquee-swimming.svg',
        alt: 'Students taking part in supervised swimming lessons by the school pool',
        caption: '[PLACEHOLDER] Swimming & co-curricular sports',
        width: 640,
        height: 800,
        aspect: '4:5',
        isPlaceholder: true,
      },
      {
        id: 'mq-cultural',
        src: '/images/placeholders/hero-community.svg',
        alt: 'Learners performing a Kenyan cultural dance during a school celebration',
        caption: '[PLACEHOLDER] Cultural day performance',
        width: 1600,
        height: 900,
        aspect: '4:3',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'col-4',
    offsetTop: 'md',
    items: [
      {
        id: 'mq-courtyard',
        src: '/images/placeholders/hero-serene-environment.svg',
        alt: 'The pink two-storey campus building framed by shaded green lawns',
        caption: '[PLACEHOLDER] Kandisi Road campus courtyard',
        width: 1600,
        height: 900,
        aspect: '4:3',
        isPlaceholder: true,
      },
      {
        id: 'mq-classroom',
        src: '/images/placeholders/hero-good-instruction.svg',
        alt: 'A primary teacher assisting learners at their desks during morning lessons',
        caption: '[PLACEHOLDER] Primary classroom instruction',
        width: 1600,
        height: 900,
        aspect: '4:3',
        isPlaceholder: true,
      },
    ],
  },
];
