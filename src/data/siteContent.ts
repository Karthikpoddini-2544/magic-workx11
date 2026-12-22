export interface NavItem {
  label: string;
  to: string;
  title: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  homeTitle: string;
  homeSummary: string;
  contactOption: string;
  tagline: string;
  deliverables: string[];
  ctaLabel: string;
  imageKey: 'digital' | 'branding' | 'web' | 'career' | 'staffing' | 'events';
  imageAlt: string;
}

export interface ConceptProject {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  serviceTag: string;
  imageKey: 'cafe' | 'clinic' | 'resume';
  imageAlt: string;
}

export interface FounderMember {
  id: string;
  index: string;
  name: string;
  role: string;
  initials: string;
  tone: 'forest' | 'copper' | 'sage' | 'charcoal';
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export const SITE_META = {
  brandName: 'Magic Workx',
  wordmark: 'MagicWorkx',
  tagline: 'We Make Ideas Happen.',
  pageTitle: 'Magic Workx – We Make Ideas Happen',
  serviceArea: 'Serving Hyderabad and businesses across India',
  email: 'magicworkxofficial@gmail.com',
  emailLabel: 'Email us for any queries',
  whatsappNumber: '917093432005',
  whatsappDisplay: '+91 7093432005',
  whatsappLabel: 'Chat with the Magic Workx team',
  whatsappDefaultHref:
    'https://wa.me/917093432005?text=Hi%20Magic%20Workx',
  whatsappFloatingHref:
    'https://wa.me/917093432005?text=Hi%20Magic%20Workx%2C%20I%20would%20like%20to%20know%20more.',
  copyright:
    '© 2026 Magic Workx. We Make Ideas Happen. · Serving Hyderabad and businesses across India',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', title: 'Magic Workx – We Make Ideas Happen' },
  { label: 'Services', to: '/services', title: 'Magic Workx – Services' },
  { label: 'Work', to: '/work', title: 'Magic Workx – Work' },
  { label: 'About', to: '/about', title: 'Magic Workx – About' },
  { label: 'Contact', to: '/contact', title: 'Magic Workx – Contact' },
];

export const HERO_CONTENT = {
  badge: 'We Make Ideas Happen.',
  prefix: 'We make',
  rotatingWords: ['ideas', 'brands', 'reels', 'websites', 'careers'],
  suffix: 'happen.',
  accessibleTitle: 'We make ideas happen',
  description:
    'Magic Workx is a creative and digital studio. We help businesses get seen, build their brands and win customers, and we help students and job seekers get hired.',
  primaryCta: { label: 'Start your project', to: '/contact' },
  secondaryCta: { label: 'Explore services', to: '/services' },
} as const;

export const WHAT_WE_DO_INTRO = {
  heading: 'What we do',
  subtitle: 'Six services, one team. Pick the one you need.',
} as const;

export const SERVICES_SECTION = {
  heading: 'Our services',
  intro:
    'Everything a growing business needs to look good and get found, plus career support for individuals.',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'digital-marketing',
    index: '01',
    title: 'Digital Marketing',
    homeTitle: 'Digital Marketing',
    homeSummary: 'Social media, reels, ads and SEO.',
    contactOption: 'Digital Marketing',
    tagline: 'Get found, get followed, get enquiries.',
    deliverables: [
      'Social media management',
      'Instagram & Facebook marketing',
      'Content planning',
      'Reels & short videos',
      'Captions & content writing',
      'Meta Ads campaigns',
      'Lead generation',
      'SEO & Google Business Profile',
    ],
    ctaLabel: 'Ask about this',
    imageKey: 'digital',
    imageAlt:
      'Minimalist studio tabletop with cinema camera lens, warm cream storyboard cards, and muted terracotta light filter',
  },
  {
    id: 'design-branding',
    index: '02',
    title: 'Design & Branding',
    homeTitle: 'Design & Branding',
    homeSummary: 'Logos, posters and brand identity.',
    contactOption: 'Design & Branding',
    tagline: 'A look people remember.',
    deliverables: [
      'Logo design',
      'Brand identity',
      'Business cards',
      'Posters & flyers',
      'Brochures & catalogues',
      'Instagram posts & reel covers',
      'YouTube thumbnails',
      'Promotional ads',
    ],
    ctaLabel: 'Ask about this',
    imageKey: 'branding',
    imageAlt:
      'Tactile brand identity stationery featuring blind-debossed cotton cards, muted terracotta envelope, and linen sample book',
  },
  {
    id: 'websites-technology',
    index: '03',
    title: 'Websites & Technology',
    homeTitle: 'Websites',
    homeSummary: 'Business sites and landing pages.',
    contactOption: 'Website',
    tagline: 'Your business, open 24 hours.',
    deliverables: [
      'Business websites',
      'Landing pages',
      'Portfolio websites',
      'Website redesign',
      'Basic e-commerce sites',
      'Website maintenance',
    ],
    ctaLabel: 'Ask about this',
    imageKey: 'web',
    imageAlt:
      'Anodized dark laptop resting on a concrete studio plinth displaying warm geometric proportion blocks',
  },
  {
    id: 'career-development',
    index: '04',
    title: 'Career Development',
    homeTitle: 'Career Development',
    homeSummary: 'Resumes, LinkedIn and interview prep.',
    contactOption: 'Career Development',
    tagline: 'For students and job seekers.',
    deliverables: [
      'ATS-friendly resumes',
      'LinkedIn optimisation',
      'Portfolio development',
      'Interview preparation',
      'Mock interviews',
      'Personal branding',
      'Career guidance',
    ],
    ctaLabel: 'Ask about this',
    imageKey: 'career',
    imageAlt:
      'Minimalist cotton paper resume stationery tucked inside a muted terracotta cloth presentation folder',
  },
  {
    id: 'staffing-companies',
    index: '05',
    title: 'Staffing for Companies',
    homeTitle: 'Staffing for Companies',
    homeSummary: 'Find the right people for your team.',
    contactOption: 'Staffing for Companies',
    tagline: 'The right people, without the hiring headache.',
    deliverables: [
      'Recruitment support',
      'Candidate screening',
      'Interview coordination',
      'Bulk hiring',
      'Contract & temporary staffing',
    ],
    ctaLabel: 'Ask about this',
    imageKey: 'staffing',
    imageAlt:
      'Architectural smoked oak meeting table inside a warm minimalist studio with sunlight casting diagonal shadows',
  },
  {
    id: 'surprise-events-gifts',
    index: '06',
    title: 'Surprise Events, Gifts & Event Planning',
    homeTitle: 'Surprise Events & Gifts',
    homeSummary: 'Surprises, gifts and event planning.',
    contactOption: 'Surprise Events, Gifts & Event Planning',
    tagline: 'Moments people remember, planned for you.',
    deliverables: [
      'Surprise events',
      'Birthday & anniversary surprises',
      'Personalised gifts',
      'Gift hampers',
      'Event planning',
      'Corporate events',
      'Decoration & setup',
    ],
    ctaLabel: 'Ask about this',
    imageKey: 'events',
    imageAlt:
      'Artisanal off-white gift box tied with a muted burnt-terracotta silk ribbon beside dried botanicals and a beeswax taper',
  },
];

export const WORK_SECTION = {
  heading: 'Our work',
  intro:
    'Concept samples that show how we think. Real client projects will appear here as we complete them.',
  disclaimer:
    'These are concept pieces made by Magic Workx, not paid client work.',
} as const;

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'cafe-instagram-grid',
    index: '01',
    label: 'Concept sample',
    title: 'Cafe Instagram grid',
    description:
      'Concept sample: a consistent post and reel look for a local cafe.',
    serviceTag: 'Digital Marketing & Design',
    imageKey: 'cafe',
    imageAlt:
      'Sunlit travertine café tabletop with handmade terracotta espresso cup, latte art, linen napkin, and croissant',
  },
  {
    id: 'clinic-landing-page',
    index: '02',
    label: 'Concept sample',
    title: 'Clinic landing page',
    description:
      'Concept sample: a clear page built to turn visitors into appointments.',
    serviceTag: 'Websites & Technology',
    imageKey: 'clinic',
    imageAlt:
      'Calm contemporary clinic reception crafted with travertine stone, warm limewash plaster walls, and soft oak slats',
  },
  {
    id: 'fresher-resume-makeover',
    index: '03',
    label: 'Concept sample',
    title: 'Fresher resume makeover',
    description:
      'Concept sample: a plain resume rewritten to be ATS-friendly.',
    serviceTag: 'Career Development',
    imageKey: 'resume',
    imageAlt:
      'Heavy off-white cotton paper sheets arranged in a muted terracotta presentation folder with matte drafting pen',
  },
];

export const ABOUT_CONTENT = {
  heading: 'About Magic Workx',
  description:
    'We exist to help businesses improve their digital presence, build their brands, generate leads and grow. We also help students and job seekers become more employable.',
} as const;

export const WHY_MAGIC_WORKX = {
  heading: 'Why Magic Workx',
  subtitle: 'A creative studio that plans before it designs.',
  pillars: [
    {
      index: '01',
      title: 'One creative team',
      description:
        'Design, marketing and tech work together, so your brand looks and sells consistently.',
    },
    {
      index: '02',
      title: 'Clear scope',
      description:
        'Every project starts with a written scope, timeline and price.',
    },
    {
      index: '03',
      title: 'Founder access',
      description: 'You talk to the people who run the studio.',
    },
    {
      index: '04',
      title: 'Room to grow',
      description:
        'Start with one service and add more as your business grows.',
    },
  ] as PillarItem[],
} as const;

export const HOW_WE_WORK = {
  heading: 'How we work',
  subtitle: 'Simple steps, clear scope, no surprises.',
  steps: [
    {
      index: '01',
      title: 'Talk',
      description: 'A short call to understand your business and goals.',
    },
    {
      index: '02',
      title: 'Plan',
      description: 'A clear proposal with scope, timeline and price.',
    },
    {
      index: '03',
      title: 'Create',
      description: 'We design, write and build, and share drafts for feedback.',
    },
    {
      index: '04',
      title: 'Grow',
      description: 'We launch, review results and improve every month.',
    },
  ] as ProcessStep[],
} as const;

export const WHO_WE_WORK_WITH = {
  heading: 'Who we work with',
  subtitle: 'If you want to grow, we’re a good fit.',
  sectors: [
    'Startups',
    'Small businesses',
    'Restaurants & cafes',
    'Real estate',
    'Clinics & hospitals',
    'Coaching & education',
    'Gyms & fitness',
    'Salons & boutiques',
    'Consultants & coaches',
    'E-commerce brands',
    'Creators',
    'Students & job seekers',
    'Companies hiring',
    'Families & event hosts',
  ],
} as const;

export const FOUNDERS: FounderMember[] = [
  {
    id: 'k-dileep-kumar',
    index: '01',
    name: 'K. Dileep Kumar',
    role: 'Co-founder',
    initials: 'KD',
    tone: 'forest',
  },
  {
    id: 'p-bharath',
    index: '02',
    name: 'P. Bharath',
    role: 'Co-founder',
    initials: 'PB',
    tone: 'copper',
  },
  {
    id: 'ramya',
    index: '03',
    name: 'Ramya',
    role: 'Co-founder & Sales Head',
    initials: 'R',
    tone: 'sage',
  },
  {
    id: 'gokul-v',
    index: '04',
    name: 'Gokul V',
    role: 'Co-founder & Digital Marketing Head',
    initials: 'GV',
    tone: 'charcoal',
  },
];

export const CONTACT_CONTENT = {
  heading: 'Let’s make your idea happen',
  intro:
    'Tell us what you need. Your message opens in WhatsApp, ready to send. Or write to us by email.',
  formOptions: [
    'Digital Marketing',
    'Design & Branding',
    'Website',
    'Career Development',
    'Staffing for Companies',
    'Surprise Events, Gifts & Event Planning',
    'Not sure yet',
  ],
  submitLabel: 'Send on WhatsApp',
  emailFallbackLabel: 'Send via email instead',
} as const;

export const BOTTOM_CTA = {
  heading: 'Have an idea? Let’s make it happen.',
  buttonLabel: 'Talk to us',
  to: '/contact',
} as const;
