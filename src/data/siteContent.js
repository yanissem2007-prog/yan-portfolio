import aboutPortrait from '../assets/yanis-about-real.jpg';
import castleAtmosphere from '../assets/atmosphere-castle.jfif';
import freedomAtmosphere from '../assets/atmosphere-freedom.jfif';
import heroStarrySky from '../assets/hero-starry-sky.jfif';
import mountainAtmosphere from '../assets/atmosphere-mountain.jfif';
import personalProfileInk from '../assets/personal-profile-ink.jfif';

export const navigationLinks = [
  {
    number: '01',
    label: 'Home',
    href: '/#home',
    id: 'home',
    note: 'Campaign opening',
  },
  {
    number: '02',
    label: 'About',
    href: '/#about',
    id: 'about',
    note: 'Identity and profile',
  },
  {
    number: '03',
    label: 'Work',
    href: '/#work',
    id: 'work',
    note: 'Selected concepts',
  },
  {
    number: '04',
    label: 'Skills',
    href: '/#skills',
    id: 'skills',
    note: 'Tools and standards',
  },
  {
    number: '05',
    label: 'Contact',
    href: '/#contact',
    id: 'contact',
    note: 'Direct connection',
  },
];

export const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/yanis__sem/',
    shortLabel: '@yanis__sem',
    icon: 'instagram',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/yanissem2007-prog',
    shortLabel: 'yanissem2007-prog',
    icon: 'github',
  },
  {
    label: 'Email',
    href: 'mailto:yanissem2007@gmail.com',
    shortLabel: 'yanissem2007@gmail.com',
    icon: 'mail',
  },
];

export const heroContent = {
  eyebrow: 'Personal Brand Campaign / 18 / Yanis',
  lead: 'Junior Full Stack Developer / Swing Trader / Creative Digital Profile',
  titleLines: ['YANIS', 'Code, motion, identity'],
  description:
    'An 18-year-old builder shaping premium digital experiences through clean front-end systems, visual control and a calm high-standard mindset.',
  detail:
    'This portfolio is designed as a luxury personal campaign, not a basic developer page. The direction blends modern product energy, editorial composition and promotional storytelling.',
  chips: ['React', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Responsive Systems'],
  stats: [
    { value: '01', label: 'Luxury visual pacing' },
    { value: '02', label: 'Structured full stack growth' },
    { value: '03', label: 'Trading discipline in execution' },
  ],
  portrait: {
    src: heroStarrySky,
    alt: 'Black starry sky texture used as the hero campaign background',
    label: 'Hero Atmosphere',
    caption: 'Star field texture, quieter tension, cleaner campaign opening',
    objectPosition: '50% 50%',
    backdropWords: ['YANIS', 'NIGHT', 'AURA'],
  },
  atmosphereSrc: freedomAtmosphere,
};

export const aboutContent = {
  eyebrow: 'Identity / About',
  title: 'Young, ambitious, visually controlled.',
  body: 'I am Yanis, an 18-year-old junior full stack developer with a strong interest in modern interfaces, digital creativity and clean user experiences. Alongside development, I am also passionate about swing trading, structure and long-term growth. I like building projects that combine premium aesthetics, motion and solid technical direction.',
  quote: 'I want the work to feel sharp before the first click even happens.',
  portrait: {
    src: aboutPortrait,
    alt: 'Lifestyle photo of Yanis in an interior space',
    label: 'Lifestyle Frame',
    caption: 'Real image, elevated crop, brand-led attitude',
    objectPosition: '58% 12%',
    backdropWords: ['YANIS', 'EDITORIAL', 'FOCUS'],
  },
  metrics: [
    { value: 'UI Taste', detail: 'Editorial layouts, contrast and rhythm' },
    { value: 'Build Logic', detail: 'Reusable structure and clean systems' },
    { value: 'Mindset', detail: 'Discipline, patience and ambition' },
  ],
};

export const aboutHighlights = [
  {
    title: 'Full Stack Development',
    copy: 'Growing through real interfaces, cleaner architecture and better project discipline over time.',
    icon: 'braces',
  },
  {
    title: 'UI Focus',
    copy: 'Caring about spacing, balance, typography and premium on-screen presence.',
    icon: 'layout',
  },
  {
    title: 'Motion and Interaction',
    copy: 'Using animation to create confidence, elegance and visual flow.',
    icon: 'sparkles',
  },
  {
    title: 'Swing Trading Mindset',
    copy: 'Patience, structure and timing directly influence how decisions are made.',
    icon: 'trend',
  },
  {
    title: 'Creative Problem Solving',
    copy: 'Balancing logic, design taste and practical execution in the same build.',
    icon: 'idea',
  },
];

export const marqueeRows = [
  [
    'LUXURY DIGITAL PROFILE',
    'FULL STACK DEVELOPER',
    'SWING TRADER',
    'MOTION LED INTERFACES',
    'PROMOTIONAL STORYTELLING',
    'BUILDING WITH VISION',
  ],
  [
    'YOUNG BUT SERIOUS',
    'EDITORIAL SCREEN DESIGN',
    'MODERN FRONT-END SYSTEMS',
    'PERSONAL BRAND CAMPAIGN',
    'RESPONSIVE EXECUTION',
    'VISUAL DISCIPLINE',
  ],
];

export const projects = [
  {
    index: '01',
    slug: 'premium-restaurant-website',
    title: 'Premium Restaurant Website',
    category: 'Brand Experience',
    tagline: 'Editorial storytelling for a hospitality concept with a luxury digital tone.',
    description:
      'A cinematic one-page experience designed to elevate a restaurant brand through atmosphere, menu storytelling and premium motion.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    tone: 'sand',
    year: '2026',
    metrics: ['Immersive landing', 'Reservation-first CTA', 'Editorial visual flow'],
    deliverables: ['Visual direction', 'Responsive front-end', 'Motion system'],
    challenge:
      'Transform a classic hospitality offer into a digital experience that feels more like a brand world than a simple showcase.',
    solution:
      'Built a layered interface with strong typography, precise spacing, cinematic transitions and clear booking entry points.',
    outcome:
      'The final concept feels curated, premium and conversion-aware while staying clean on both desktop and mobile.',
  },
  {
    index: '02',
    slug: 'modern-kitchen-brand',
    title: 'Modern Kitchen Brand Website',
    category: 'Luxury Showcase',
    tagline: 'A refined website direction for a premium interior and kitchen studio.',
    description:
      'A polished brand website mixing clean architecture, tactile details and confident editorial hierarchy.',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    tone: 'steel',
    year: '2026',
    metrics: ['High-end brand feel', 'Service clarity', 'Smooth mobile adaptation'],
    deliverables: ['Landing page design', 'Section system', 'Responsive integration'],
    challenge:
      'Create an upscale atmosphere without making the interface heavy or overdesigned.',
    solution:
      'Used restrained colors, calm motion, strong copy rhythm and clear cards to keep the experience elegant.',
    outcome:
      'The concept balances luxury cues and usability, giving the brand a more credible digital identity.',
  },
  {
    index: '03',
    slug: 'creative-portfolio-experience',
    title: 'Creative Portfolio Experience',
    category: 'Personal Branding',
    tagline: 'A visual identity-led portfolio designed to feel sharp, modern and memorable.',
    description:
      'A portfolio concept focused on motion, type, image treatment and personal storytelling for a creative developer profile.',
    stack: ['React Router', 'Framer Motion', 'Lucide React'],
    tone: 'blue',
    year: '2026',
    metrics: ['Narrative structure', 'Strong first impression', 'Interactive project reveal'],
    deliverables: ['Creative direction', 'UI system', 'Transitions'],
    challenge:
      'Make a young technical profile feel premium and intentional rather than generic or overly beginner.',
    solution:
      'Centered the design around brand presence, oversized editorial titles and immersive section pacing.',
    outcome:
      'The project stands out through atmosphere and structure, while keeping the message direct and credible.',
  },
  {
    index: '04',
    slug: 'product-landing-page',
    title: 'Product Landing Page',
    category: 'Launch Concept',
    tagline: 'A sharp launch page with visual tension, bold hierarchy and focused CTA placement.',
    description:
      'A concept page built for a digital product reveal with smooth transitions and an intentional conversion path.',
    stack: ['React', 'Tailwind CSS', 'UI Motion'],
    tone: 'smoke',
    year: '2026',
    metrics: ['High readability', 'Clear conversion blocks', 'Premium reveal timing'],
    deliverables: ['UI design', 'Interaction planning', 'Responsive build'],
    challenge:
      'Keep the product message clear while preserving a strong visual edge and launch-like energy.',
    solution:
      'Combined modular content blocks with progressive reveal motion and restrained dark surfaces.',
    outcome:
      'The result feels modern, focused and commercial without looking standard or templated.',
  },
  {
    index: '05',
    slug: 'business-showcase-website',
    title: 'Business Showcase Website',
    category: 'Corporate Reframed',
    tagline: 'A cleaner and more elevated digital presence for a service-focused business.',
    description:
      'A front-end concept aimed at turning a standard business website into a stronger, more confident brand experience.',
    stack: ['React', 'Tailwind CSS', 'Responsive Design'],
    tone: 'graphite',
    year: '2026',
    metrics: ['Trust-building layout', 'Premium UI language', 'Simple navigation flow'],
    deliverables: ['Design concept', 'Component system', 'Responsive polish'],
    challenge:
      'Avoid the flat corporate look while still communicating seriousness and trust.',
    solution:
      'Introduced contrast-rich sections, refined type pairings and motion that supports the message rather than distracts.',
    outcome:
      'The concept feels more modern, more credible and much more visually memorable.',
  },
  {
    index: '06',
    slug: 'ui-ux-concept-project',
    title: 'UI/UX Concept Project',
    category: 'Experimental Interface',
    tagline: 'A design exploration focused on flow, interaction and premium screen composition.',
    description:
      'A concept project used to explore how typography, spacing and motion can define a complete digital identity.',
    stack: ['UI Direction', 'Motion Thinking', 'Component Design'],
    tone: 'dusk',
    year: '2026',
    metrics: ['Concept-driven visuals', 'Flexible component logic', 'Elegant transitions'],
    deliverables: ['Concept framing', 'Interface styling', 'Animation direction'],
    challenge:
      'Push the visual identity further while keeping the overall experience coherent and readable.',
    solution:
      'Worked with layered surfaces, oversized labels, reduced color usage and deliberate motion pacing.',
    outcome:
      'The concept becomes a strong visual study that still feels practical enough to develop further.',
  },
];

export const skills = [
  {
    title: 'HTML / CSS / JavaScript',
    level: 'Core foundation',
    copy: 'Solid front-end fundamentals with attention to layout, readability and clean behavior.',
  },
  {
    title: 'React',
    level: 'Component-based thinking',
    copy: 'Building reusable sections and scalable interface structures with clarity.',
  },
  {
    title: 'Tailwind CSS',
    level: 'Fast design execution',
    copy: 'Turning visual direction into sharp, maintainable UI with precision.',
  },
  {
    title: 'Framer Motion',
    level: 'Premium interaction layer',
    copy: 'Using motion to create rhythm, reveals and a stronger feeling of quality.',
  },
  {
    title: 'GSAP',
    level: 'Scroll storytelling',
    copy: 'Adding stronger cinematic timelines and pinned movement when the layout calls for it.',
  },
  {
    title: 'Responsive Design',
    level: 'Mobile-first polish',
    copy: 'Layouts designed to keep impact and legibility across all screen sizes.',
  },
  {
    title: 'UI / UX Sensibility',
    level: 'Visual judgment',
    copy: 'Strong attention to hierarchy, spacing, contrast and flow.',
  },
  {
    title: 'Git / GitHub',
    level: 'Project discipline',
    copy: 'Versioning, iteration and cleaner collaboration habits during build phases.',
  },
  {
    title: 'Front-End Animation',
    level: 'Motion control',
    copy: 'Elegant transitions, hover responses and scroll-driven reveal patterns.',
  },
  {
    title: 'Full Stack Learning Journey',
    level: 'Long-term growth',
    copy: 'Expanding technical range while keeping strong visual standards.',
  },
];

export const tradingContent = {
  eyebrow: 'Trading Mindset',
  title: 'Development taught me how to build. Trading taught me how to think.',
  copy: 'I value structure, patience, discipline and long-term vision in both code and markets. That mindset shapes how I approach interfaces, decisions and growth.',
  atmosphereSrc: mountainAtmosphere,
  values: [
    { title: 'Structure', detail: 'Building with logic, not impulse.' },
    { title: 'Patience', detail: 'Knowing when to iterate and when to wait.' },
    { title: 'Discipline', detail: 'Consistency over noise and shortcuts.' },
    { title: 'Long-term Vision', detail: 'Creating progress that compounds over time.' },
  ],
};

export const storyContent = {
  eyebrow: 'Story / Atmosphere',
  title: 'A cinematic monochrome visual turned into a brand frame.',
  quote: 'Night, vision, ambition.',
  copy: 'The storytelling frame now uses a darker, symbolic visual language to make the portfolio feel more cinematic, controlled and memorable.',
  chapters: [
    'Luxury digital tone without looking corporate',
    'Youth, ambition and calm confidence in the same frame',
    'Scroll pacing designed to feel cinematic rather than standard',
  ],
  portrait: {
    src: castleAtmosphere,
    alt: 'Dark castle visual used for the storytelling section',
    label: 'Night Vision',
    caption: 'Monochrome castle, stark contrast, cinematic tension',
    objectPosition: '50% 10%',
    backdropWords: ['NIGHT', 'VISION', 'AMBITION'],
  },
  atmosphereSrc: mountainAtmosphere,
};

export const contactContent = {
  eyebrow: 'Contact / Final Frame',
  title: 'Build something sharp, memorable and modern.',
  copy: 'Available for portfolio-grade websites, front-end concepts and ambitious digital collaborations with strong visual direction.',
  phone: '0698624320',
  email: 'yanissem2007@gmail.com',
  instagram: 'https://www.instagram.com/yanis__sem/',
  github: 'https://github.com/yanissem2007-prog',
  atmosphereSrc: freedomAtmosphere,
  portraitSrc: personalProfileInk,
  portraitAlt: 'Monochrome blossom artwork used for the final personal profile frame',
  portraitPosition: '50% 50%',
};

export const footerContent = {
  label: 'Junior Full Stack Developer / Swing Trader / Creative Digital Profile',
  note: 'Built with React, Tailwind CSS, Framer Motion and GSAP.',
  portraitSrc: aboutPortrait,
  atmosphereSrc: castleAtmosphere,
  mantra: ['Code', 'Motion', 'Discipline'],
};
