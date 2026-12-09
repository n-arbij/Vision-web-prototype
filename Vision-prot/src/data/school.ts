import { HERO_MEDIA, type MediaAsset } from './media';

export const SCHOOL_INFO = {
  name: 'Visioners School Kandisi',
  shortLogoText: 'VISIONERS SCHOOL',
  tagline: 'A dynamic Christian school of excellence',
  ageRange: 'Pre-School to Junior High (ages 3 to 14)',
  location: 'Along Kandisi Road, Ongata Rongai, Kenya',
  mission:
    'To develop students academically, socially and physically, rooted in Christian principles, so they positively impact their generations.',
  phones: [
    { display: '0723 424 102', href: 'tel:+254723424102' },
    { display: '0729 544 586', href: 'tel:+254729544586' },
  ],
  email: 'info@visioners-school.co.ke',
  visitingHours: 'Monday to Friday, 8:00 am – 4:00 pm [CONFIRM]',
  responseTimeNote:
    'We respond to every enquiry within one school day (Monday to Friday). [CONFIRM]',
  socials: [
    {
      name: 'Facebook' as const,
      href: 'https://www.facebook.com/', // [CONFIRM] Replace with exact school Facebook page URL
      label: 'Follow Visioners School Kandisi on Facebook',
    },
    {
      name: 'Instagram' as const,
      href: 'https://www.instagram.com/', // [CONFIRM] Replace with exact school Instagram handle URL
      label: 'Follow Visioners School Kandisi on Instagram',
    },
    {
      name: 'YouTube' as const,
      href: 'https://www.youtube.com/@VisionersSchoolKandisi', // [CONFIRM] Verify exact YouTube channel URL
      label: 'Watch Visioners School Kandisi on YouTube',
    },
  ],
} as const;

export interface HeroSlide {
  id: string;
  number: string;
  valueName: string;
  headline: string;
  supportingCopy: string;
  ctaLabel: string;
  ctaHref: string;
  media: MediaAsset;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'christian-values',
    number: '1',
    valueName: 'Christian Values',
    headline: 'Rooted in Christian values, built for purposeful lives.',
    supportingCopy:
      'From Playgroup to Junior High along Kandisi Road, children grow in faith, integrity, and care for others.',
    ctaLabel: 'Read our values',
    ctaHref: '/values',
    media: HERO_MEDIA.christianValues,
  },
  {
    id: 'serene-environment',
    number: '2',
    valueName: 'Serene Environment',
    headline: 'A calm, welcoming school where every child is known.',
    supportingCopy:
      'Tucked away along Kandisi Road in Ongata Rongai, our gated courtyard gives learners space to focus and belong.',
    ctaLabel: 'Book a school visit',
    ctaHref: '/inquire',
    media: HERO_MEDIA.sereneEnvironment,
  },
  {
    id: 'good-instruction',
    number: '3',
    valueName: 'Good Instruction',
    headline: 'Attentive teaching that builds lasting confidence.',
    supportingCopy:
      'Small, purposeful CBC classes guide every learner from early literacy to Junior High science and digital skills.',
    ctaLabel: 'Explore academics',
    ctaHref: '/academics',
    media: HERO_MEDIA.goodInstruction,
  },
  {
    id: 'community',
    number: '4',
    valueName: 'Community',
    headline: 'Parents, teachers, and learners walking together.',
    supportingCopy:
      'Cultural celebrations, sports days, and open communication keep families closely involved in every term.',
    ctaLabel: 'See student life',
    ctaHref: '/student-life',
    media: HERO_MEDIA.community,
  },
];

export const CORE_VALUES = [
  {
    title: 'Christian Values',
    summary:
      'Daily devotions, biblical character formation, and respectful conduct shape how children treat one another inside and outside class.',
  },
  {
    title: 'Serene Environment',
    summary:
      'Our peaceful Kandisi Road school grounds offer clean classrooms, a shaded courtyard, and attentive supervision from drop-off to pick-up.',
  },
  {
    title: 'Good Instruction',
    summary:
      'Dedicated teachers deliver the Kenyan Competency-Based Curriculum (CBC) with clear feedback, steady pacing, and practical projects.',
  },
] as const;

export interface PathwayLink {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  featured?: boolean;
}

export const HOME_PATHWAYS: PathwayLink[] = [
  {
    id: 'community',
    title: 'Community',
    description: 'Meet the families, leadership, and faith culture shaping daily life at Kandisi.',
    actionLabel: 'About our school',
    href: '/about',
  },
  {
    id: 'academics',
    title: 'Academics',
    description: 'Pre-School, Primary, and Junior High pathways grounded in strong CBC instruction.',
    actionLabel: 'Explore learning levels',
    href: '/academics',
    featured: true,
  },
  {
    id: 'student-life',
    title: 'Student Life',
    description: 'Cultural days, leadership roles, and friendships across every age group.',
    actionLabel: 'See school life',
    href: '/student-life',
  },
  {
    id: 'activities',
    title: 'Activities',
    description: 'Swimming, computer studies, environmental club, dance, and team sports.',
    actionLabel: 'View co-curriculars',
    href: '/student-life#co-curricular',
  },
];

export interface LearningStage {
  id: 'preschool' | 'primary' | 'junior-high';
  title: string;
  grades: string;
  ages: string;
  summary: string;
  highlights: string[];
  inquiryValue: 'Pre-School' | 'Primary' | 'Junior High';
}

export const LEARNING_STAGES: LearningStage[] = [
  {
    id: 'preschool',
    title: 'Pre-School',
    grades: 'Playgroup, PP1 & PP2',
    ages: 'Ages 3 to 5',
    summary:
      'A gentle, joyful first step into school life with structured play, phonics, numeracy, and Christian care.',
    highlights: [
      'Warm transition routines for first-time learners',
      'Early literacy, storytelling, and number sense',
      'Outdoor courtyard play and creative movement',
    ],
    inquiryValue: 'Pre-School',
  },
  {
    id: 'primary',
    title: 'Primary',
    grades: 'Grades 1 to 6',
    ages: 'Ages 6 to 11',
    summary:
      'Building strong reading, mathematics, science, and character habits through steady classroom instruction.',
    highlights: [
      'Full Kenyan CBC learning areas with regular parent updates',
      'Practical projects, computer literacy, and reading culture',
      'Swimming, cultural dance, and inter-house sports',
    ],
    inquiryValue: 'Primary',
  },
  {
    id: 'junior-high',
    title: 'Junior High',
    grades: 'Grades 7 to 9',
    ages: 'Ages 12 to 14',
    summary:
      'Preparing young teenagers academically, socially, and morally for senior school and lifelong leadership.',
    highlights: [
      'Integrated Science, Pre-Technical Studies, and ICT labs [CONFIRM]',
      'Mentorship grounded in Christian discipline and responsibility',
      'Focused preparation for KPSEA / KJSEA milestones',
    ],
    inquiryValue: 'Junior High',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  featured?: boolean;
  needsConfirmation?: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'mama-bobo',
    name: 'Mama Bobo',
    role: 'Parent',
    quote:
      'When we visited Kandisi Road, what stood out immediately was how calm and respectful the children were. My child wakes up eager for school, and the teachers know every learner personally. [CONFIRM]',
    featured: true,
    needsConfirmation: true,
  },
  {
    id: 'ann-mugambi',
    name: 'Ann Mugambi',
    role: 'Director',
    quote:
      'Every morning at Visioners begins with a clear purpose: to partner with parents in raising children who are bright in class, steady in character, and grounded in Christian truth. [CONFIRM]',
    needsConfirmation: true,
  },
  {
    id: 'janerose-nyaga',
    name: 'Janerose Nyaga',
    role: 'Secretary',
    quote:
      'From your very first phone call to your child’s first day in uniform, our office makes sure parents always have clear answers and an open door. [CONFIRM]',
    needsConfirmation: true,
  },
];

export interface SchoolEvent {
  id: string;
  title: string;
  dateDisplay: string;
  location: string;
  summary: string;
}

/**
 * Empty by default so the designed empty state invites parents to book a visit
 * or follow the school's social channels. Add confirmed term events here when scheduled.
 */
export const UPCOMING_EVENTS: SchoolEvent[] = [];

export interface NewsItem {
  id: string;
  date: string;
  category: 'Admissions' | 'Academics' | 'School Life' | 'Sports';
  title: string;
  summary: string;
  detail: string;
  image?: MediaAsset;
  needsConfirmation?: boolean;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'sports-co-curricular',
    date: 'Term Highlight [CONFIRM]',
    category: 'Sports',
    title: 'Building teamwork through sports, swimming, and outdoor play',
    summary:
      'Physical development sits at the heart of our school mission—giving every child from Playgroup to Grade 9 structured time on the field and in supervised swimming.',
    detail:
      'From weekly physical education lessons to inter-house games and swimming sessions, learners practise discipline, fair play, and healthy habits alongside classroom study. [CONFIRM]',
    image: HERO_MEDIA.community,
    needsConfirmation: true,
  },
  {
    id: 'admissions-open',
    date: 'Ongoing — 2026 / 2027 Term Intake [CONFIRM]',
    category: 'Admissions',
    title: 'Admissions open for Playgroup, Primary, and Junior High',
    summary:
      'Families living in Ongata Rongai, Kiserian, and surrounding areas are welcome to tour our Kandisi Road school and meet our teachers before enrolling.',
    detail:
      'Morning tours run Monday to Friday so parents can observe classes in session, inspect our classrooms and courtyard, and speak directly with the school office about placement and transport. [CONFIRM]',
    image: HERO_MEDIA.sereneEnvironment,
    needsConfirmation: true,
  },
  {
    id: 'cbc-junior-high',
    date: 'Term Update [CONFIRM]',
    category: 'Academics',
    title: 'Practical science and computer studies in Junior High',
    summary:
      'Grades 7 to 9 learners continue hands-on CBC project work in integrated science, agriculture, and digital literacy alongside core numeracy and languages.',
    detail:
      'Our Junior High programme focuses on clear teacher instruction, laboratory experiments, and steady character mentorship as students prepare for senior school pathways. [CONFIRM]',
    image: HERO_MEDIA.goodInstruction,
    needsConfirmation: true,
  },
  {
    id: 'cultural-celebration',
    date: 'School Highlight [CONFIRM]',
    category: 'School Life',
    title: 'Celebrating heritage, music, and graduation milestones',
    summary:
      'Each year, our courtyard fills with proud families for Pre-School graduation in navy gowns and vibrant Kenyan cultural performances.',
    detail:
      'These shared school milestones bring parents, teachers, and pupils together to celebrate growth in confidence, faith, and friendship across all age groups. [CONFIRM]',
    image: HERO_MEDIA.christianValues,
    needsConfirmation: true,
  },
];

export interface OverlaySubItem {
  label: string;
  href: string;
  description: string;
}

export interface OverlayNavItem {
  label: string;
  href: string;
  isPrimary?: boolean;
  subItems?: OverlaySubItem[];
}

export interface OverlayNavColumn {
  id: string;
  heading: string;
  items: OverlayNavItem[];
}

export const OVERLAY_NAV_COLUMNS: OverlayNavColumn[] = [
  {
    id: 'who-we-are',
    heading: 'Who we are',
    items: [
      {
        label: 'About us',
        href: '/about',
        isPrimary: true,
        subItems: [
          {
            label: 'School overview',
            href: '/about',
            description: 'Our Christian identity along Kandisi Road, Ongata Rongai.',
          },
          {
            label: 'Mission & vision',
            href: '/values#mission',
            description: 'Developing learners academically, socially, and physically.',
          },
          {
            label: 'Our three values',
            href: '/values',
            description: 'Christian Values, Serene Environment, and Good Instruction.',
          },
        ],
      },
      { label: 'Our values', href: '/values' },
      { label: 'Staff and leadership', href: '/about#leadership' },
      { label: 'Admissions', href: '/inquire' },
    ],
  },
  {
    id: 'academics',
    heading: 'Academics',
    items: [
      {
        label: 'Pre-School',
        href: '/academics#preschool',
        isPrimary: true,
        subItems: [
          {
            label: 'Playgroup (Age 3)',
            href: '/academics#preschool',
            description: 'Gentle socialisation, play-based discovery, and care.',
          },
          {
            label: 'PP1 & PP2',
            href: '/academics#preschool',
            description: 'Early literacy, numeracy, and Primary readiness.',
          },
        ],
      },
      {
        label: 'Primary',
        href: '/academics#primary',
        subItems: [
          {
            label: 'Lower Primary (Grades 1–3)',
            href: '/academics#primary',
            description: 'Strong reading, writing, and foundational maths.',
          },
          {
            label: 'Upper Primary (Grades 4–6)',
            href: '/academics#primary',
            description: 'Independent inquiry, science, and KPSEA preparation.',
          },
        ],
      },
      {
        label: 'Junior High',
        href: '/academics#junior-high',
        subItems: [
          {
            label: 'Grades 7, 8 & 9',
            href: '/academics#junior-high',
            description: 'Integrated science, ICT, pre-technical skills, and mentorship.',
          },
        ],
      },
      { label: 'Curriculum', href: '/academics#curriculum' },
    ],
  },
  {
    id: 'student-life',
    heading: 'Student life',
    items: [
      {
        label: 'Activities',
        href: '/student-life#activities',
        isPrimary: true,
        subItems: [
          {
            label: 'All school activities',
            href: '/student-life#activities',
            description: 'Daily rhythm, chapel, cultural performances, and clubs.',
          },
          {
            label: 'Swimming & sports',
            href: '/student-life#co-curricular',
            description: 'Physical development and healthy teamwork.',
          },
        ],
      },
      { label: 'Co-curricular', href: '/student-life#co-curricular' },
      { label: 'Community', href: '/student-life#community' },
      { label: 'Events', href: '/#events' },
    ],
  },
  {
    id: 'other',
    heading: 'Other',
    items: [
      { label: 'News', href: '/news' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Contact us', href: '/contact' },
      { label: 'Inquire', href: '/inquire', isPrimary: true },
    ],
  },
];

export const OVERLAY_UTILITY_LINKS = [
  { label: 'Enquire', href: '/inquire' },
  { label: 'Visit', href: '/inquire?visit=1' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
];
