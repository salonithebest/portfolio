export const profile = {
  name: 'Saloni Singh',
  initials: 'SS',
  introWord: 'SALONI',
  role: 'MERN Stack Developer & AI-Integrated Builder',
  availability: 'Open to MERN & Full-Stack Roles',
  location: 'Surat, India',
  year: '2026',

  heroHeadline: {
    line1: 'I tend to turn',
    line2: 'rabbit holes into',
    highlight: 'web apps.',
  },
  heroDescription:
    "I'm a MERN stack developer & MCA student who trained at Reliance Industries and interned at Palm Infotech (Aqentiss). I love turning curious ideas into responsive web apps, exploring generative AI workflows, and teaching dev concepts along the way.",
  bgWord: 'Resourceful',

  companies: [
    {
      name: 'Aqentiss (Palm Infotech)',
      role: 'MERN Stack Intern',
      logo: '/logos/aqentiss.png',
    },
    {
      name: 'Reliance Industries',
      role: 'Vocational Trainee, IT',
      logo: '/logos/reliance-industries.png',
    },
  ],

  aboutHeading: 'So, who am I?',
  aboutParagraphs: [
    {
      before: "I'm Saloni — an ",
      mark: 'MCA student',
      after:
        ' and B.Sc. IT graduate (CGPA 8.7) from Surat, India who loves crafting responsive full-stack web applications with React, TypeScript, Node.js, Express, and MongoDB.',
    },
    {
      before: 'I gained hands-on industry exposure through vocational IT training at ',
      mark: 'Reliance Industries',
      after:
        " and a six-month on-site MERN internship at Palm Infotech (Aqentiss). Now I'm exploring how generative AI can power practical, everyday products — starting with TripNest AI, selected in the Top 50 of Build AI For You 2026.",
    },
    {
      before: 'Outside of code, I create educational videos as ',
      mark: '@salonie_techie',
      after: ' — teaching MERN concepts in a warm, fun, easy-to-follow way for developers just getting started.',
    },
  ],
  exploring: [
    'Generative AI for practical products',
    'AI-assisted engineering workflows',
    'Developer storytelling & video content',
  ],

  photoPath: '/saloni-photo.jpg',
  resumeFile: '/Saloni_Singh_Resume.pdf',

  contact: {
    email: 'docsalonisingh@gmail.com',
    github: 'https://github.com/salonithebest',
    linkedin: 'https://www.linkedin.com/in/saloni-singh-847371288/',
    instagram: 'https://www.instagram.com/salonie_techie/',
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const marqueeItems = [
  'MERN STACK',
  'REACT.JS',
  'NEXT.JS',
  'NODE.JS',
  'MONGODB',
  'EXPRESS',
  'AI-INTEGRATED',
  'TYPESCRIPT',
  'UI CRAFT',
  '@SALONIE_TECHIE',
];

export const archMarqueeItems = [
  'BUILDER',
  'MERN DEVELOPER',
  'TOP 50 · BUILD AI FOR YOU',
  'TECH CREATOR',
  'MCA STUDENT',
  'SURAT, INDIA',
];

export const projects = [
  {
    id: 'tripnest-ai',
    number: '01',
    title: 'TripNest AI',
    slug: 'tripnest-ai.app',
    category: 'AI Travel Planning · Hackathon',
    status: 'Top 50 · Round 1',
    year: '2026',
    tagline: 'Organised, personalised AI trip planning.',
    description:
      'An AI-focused travel-planning project built for Build AI For You 2026 that turns scattered itineraries into structured, personalised travel plans.',
    tech: ['AI Workflows', 'Travel Planning', 'React', 'Node.js'],
    highlight: 'Selected in Top 50 at Build AI For You 2026 (Craftora).',
    link: 'https://craftora.tech/hackathons/build-the-ai-for-you-2026/',
    linkLabel: 'View Hackathon',
    art: 'tripnest',
  },
  {
    id: 'creatornest-ai',
    number: '02',
    title: 'CreatorNest AI',
    slug: 'creatornest.studio',
    category: 'Creator Platform · SaaS Dashboard',
    status: 'Frontend Prototype',
    year: '2026',
    tagline: 'A calm studio hub for organised creator workflows.',
    description:
      'A SaaS-style creator dashboard concept bringing analytics, content planning, and repeatable publishing workflows into one crisp workspace.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'Recharts', 'Motion'],
    highlight: 'Built with modern client-side state & motion-first dashboard UX.',
    link: 'https://github.com/salonithebest',
    linkLabel: 'GitHub Profile',
    art: 'creator',
  },
  {
    id: 'luxurylifebags',
    number: '03',
    title: 'LuxuryLifeBags',
    slug: 'luxurylifebags.shop',
    category: 'Luxury E-Commerce · MERN',
    status: 'Full-Stack MERN',
    year: '2025',
    tagline: 'Editorial storefront for premium handbags.',
    description:
      'A full-stack MERN e-commerce application presenting premium handbags with curated collections, smooth browsing, and structured shopping flows.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'REST APIs'],
    highlight: 'End-to-end CRUD catalog, auth, and responsive storefront UI.',
    link: 'https://github.com/salonithebest',
    linkLabel: 'GitHub Profile',
    art: 'luxe',
  },
  {
    id: 'surtiswad',
    number: '04',
    title: 'SurtiSwad',
    slug: 'surtiswad.local',
    category: 'Local Food Discovery · MERN',
    status: 'Full-Stack MERN',
    year: '2025',
    tagline: "Putting Surat's beloved street snacks online.",
    description:
      "A food discovery platform rooted in Surat's vibrant food ecosystem — helping food lovers find local snacks and giving neighbourhood vendors a digital presence.",
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Authentication'],
    highlight: 'Designed specifically around local Surat food culture & discovery.',
    link: 'https://github.com/salonithebest',
    linkLabel: 'GitHub Profile',
    art: 'surti',
  },
  {
    id: 'surat-vehicle-rental',
    number: '05',
    title: 'Surat Vehicle Rental',
    slug: 'suratrentals.app',
    category: 'Vehicle Rental · Web App',
    status: 'Web Application',
    year: '2025',
    tagline: 'Browse, pick, and book rides without friction.',
    description:
      'A structured rental web application making it simple for customers in Surat to browse available vehicles, compare details, and move through booking cleanly.',
    tech: ['React', 'REST APIs', 'JavaScript', 'CSS3'],
    highlight: 'Focused on a clear, step-by-step vehicle browsing & booking journey.',
    link: 'https://github.com/salonithebest',
    linkLabel: 'GitHub Profile',
    art: 'rental',
  },
  {
    id: 'golghar-rice',
    number: '06',
    title: 'Golghar Rice',
    slug: 'golgharrice.com',
    category: 'Client Business Site · Next.js',
    status: 'Client Project',
    year: '2026',
    tagline: 'Heritage rice mill brand brought cleanly to the web.',
    description:
      'A responsive business website for a rice mill presenting its Premium Katarni and Mansuri rice varieties with an inquiry-friendly contact experience.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    highlight: 'Real-world client delivery built for clarity and fast inquiries.',
    link: 'https://github.com/salonithebest',
    linkLabel: 'GitHub Profile',
    art: 'golghar',
  },
];

export const journeyItems = [
  {
    id: 'mca',
    period: '2026 – Present',
    tag: 'Education',
    title: 'Master of Computer Applications (MCA)',
    org: 'SRIMCA · Uka Tarsadia University (UTU)',
    description:
      'Deepening full-stack systems, software engineering, and applied AI foundations while continuing to ship web projects.',
    accent: 'burnt-orange',
  },
  {
    id: 'hackathon',
    period: '2026',
    tag: 'Hackathon · Top 50',
    title: 'Build AI For You 2026 — Selected in Round 1',
    org: 'Craftora · Project: TripNest AI',
    description:
      'Placed in the Top 50 with TripNest AI, an AI-powered travel planning companion designed to make trips calmer, organised, and personalised.',
    accent: 'amber',
    link: 'https://craftora.tech/hackathons/build-the-ai-for-you-2026/',
  },
  {
    id: 'palm-infotech',
    period: 'Jan 2026 – Jun 2026 · On-site',
    tag: 'Internship',
    title: 'MERN Stack Developer Intern',
    org: 'Palm Infotech (Aqentiss)',
    logo: '/logos/aqentiss.png',
    description:
      'Built responsive React interfaces and reusable components integrated with REST APIs, implemented CRUD & auth flows, and tested/debugged across MongoDB, Express, React, and Node.',
    accent: 'terracotta',
  },
  {
    id: 'creator',
    period: 'Ongoing',
    tag: 'Community',
    title: 'Educational Tech Creator — @salonie_techie',
    org: 'Instagram',
    description:
      'Making short, approachable videos explaining MERN stack concepts in a fun, easy-to-follow way for developers just starting out.',
    accent: 'golden',
    link: 'https://www.instagram.com/salonie_techie/',
  },
  {
    id: 'bsc',
    period: '2023 – 2026',
    tag: 'Education · CGPA 8.7',
    title: 'B.Sc. Information Technology',
    org: 'SRKI, Surat',
    description:
      'Graduated with an 8.7 CGPA while building MERN applications, exploring UI craft, and discovering product engineering.',
    accent: 'rust',
  },
  {
    id: 'reliance',
    period: 'Industrial Training',
    tag: 'Training',
    title: 'Vocational Trainee, IT',
    org: 'Reliance Industries Limited',
    logo: '/logos/reliance-industries.png',
    description:
      'Hands-on exposure to industrial IT databases, server setup, networking fundamentals, and process automation.',
    accent: 'chocolate',
  },
];

export const toolkitDomains = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces, routing & motion',
    icon: 'layout',
    skills: [
      {
        name: 'React.js',
        level: 'Used in Projects',
        note: 'Core library for reusable UI architecture, hooks, forms, and interactive dashboards.',
        projectIds: ['creatornest-ai', 'luxurylifebags', 'surtiswad', 'surat-vehicle-rental'],
      },
      {
        name: 'Next.js',
        level: 'Used in Projects',
        note: 'Used for fast, SEO-friendly business websites like Golghar Rice.',
        projectIds: ['golghar-rice'],
      },
      {
        name: 'TypeScript',
        level: 'Used in Projects',
        note: 'Brings clarity and safety to larger React/Next.js frontends and data models.',
        projectIds: ['creatornest-ai', 'golghar-rice'],
      },
      {
        name: 'JavaScript (ES6+)',
        level: 'Used in Projects',
        note: 'Daily driver across frontend interactions, async APIs, and Node.js servers.',
        projectIds: ['luxurylifebags', 'surtiswad', 'surat-vehicle-rental'],
      },
      {
        name: 'Tailwind CSS',
        level: 'Used in Projects',
        note: 'Design-token-first styling for responsive editorial & SaaS interfaces.',
        projectIds: ['creatornest-ai', 'golghar-rice'],
      },
      {
        name: 'HTML5 & CSS3',
        level: 'Used in Projects',
        note: 'Semantic markup, responsive grid/flex layouts, and fluid micro-interactions.',
        projectIds: ['surat-vehicle-rental'],
      },
      {
        name: 'Bootstrap',
        level: 'Practical Familiarity',
        note: 'Rapid prototyping and responsive grid systems when speed matters.',
        projectIds: [],
      },
      {
        name: 'React Router',
        level: 'Used in Projects',
        note: 'Multi-page SPA navigation, nested layouts, and guarded dashboard routes.',
        projectIds: ['luxurylifebags', 'surtiswad'],
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, servers & security',
    icon: 'server',
    skills: [
      {
        name: 'Node.js',
        level: 'Used in Projects',
        note: 'Runtime powering full-stack REST APIs and internship backend services.',
        projectIds: ['luxurylifebags', 'surtiswad', 'tripnest-ai'],
      },
      {
        name: 'Express.js',
        level: 'Used in Projects',
        note: 'Structured routing, controllers, middleware chains, and error handling.',
        projectIds: ['luxurylifebags', 'surtiswad'],
      },
      {
        name: 'REST APIs',
        level: 'Used in Projects',
        note: 'Designing, consuming, and debugging clean CRUD endpoints.',
        projectIds: ['luxurylifebags', 'surtiswad', 'surat-vehicle-rental'],
      },
      {
        name: 'Middleware',
        level: 'Practical Familiarity',
        note: 'Request validation, auth guards, logging, and centralized API error layers.',
        projectIds: ['luxurylifebags'],
      },
      {
        name: 'Auth & Authorization',
        level: 'Used in Projects',
        note: 'Protected flows, login sessions, and role-aware access built during internship.',
        projectIds: ['luxurylifebags', 'surtiswad'],
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Document & relational stores',
    icon: 'database',
    skills: [
      {
        name: 'MongoDB',
        level: 'Used in Projects',
        note: 'Flexible document storage powering MERN catalogs, users, and listings.',
        projectIds: ['luxurylifebags', 'surtiswad'],
      },
      {
        name: 'Mongoose',
        level: 'Used in Projects',
        note: 'Schema modeling, validation, and clean queries over MongoDB collections.',
        projectIds: ['luxurylifebags', 'surtiswad'],
      },
      {
        name: 'MySQL',
        level: 'Practical Familiarity',
        note: 'Relational schema design and structured queries from coursework & IT training.',
        projectIds: [],
      },
      {
        name: 'SQL',
        level: 'Practical Familiarity',
        note: 'Joins, aggregations, and data inspection across relational tables.',
        projectIds: [],
      },
    ],
  },
  {
    id: 'state',
    title: 'State & Data',
    subtitle: 'Client cache & API fetching',
    icon: 'layers',
    skills: [
      {
        name: 'Zustand',
        level: 'Used in Projects',
        note: 'Lightweight, predictable client state powering CreatorNest AI workflows.',
        projectIds: ['creatornest-ai'],
      },
      {
        name: 'TanStack Query',
        level: 'Used in Projects',
        note: 'Async caching, refetch states, and optimistic UI patterns.',
        projectIds: ['creatornest-ai'],
      },
      {
        name: 'Redux',
        level: 'Practical Familiarity',
        note: 'Centralized state patterns for larger React applications.',
        projectIds: [],
      },
      {
        name: 'Axios',
        level: 'Used in Projects',
        note: 'Clean HTTP client setup with base URLs, headers, and error handling.',
        projectIds: ['luxurylifebags', 'surtiswad'],
      },
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI & Tools',
    subtitle: 'Workflow, testing & shipping',
    icon: 'sparkles',
    skills: [
      {
        name: 'Generative AI',
        level: 'Currently Learning',
        note: 'Exploring how LLMs turn practical workflows into smarter web products like TripNest AI.',
        projectIds: ['tripnest-ai'],
      },
      {
        name: 'Claude / Copilot / Codex',
        level: 'Used in Projects',
        note: 'AI-assisted engineering workflows for faster prototyping, debugging, and learning.',
        projectIds: ['tripnest-ai', 'creatornest-ai'],
      },
      {
        name: 'Git & GitHub',
        level: 'Used in Projects',
        note: 'Branching, version control, collaboration, and open project repositories.',
        projectIds: ['creatornest-ai', 'golghar-rice', 'luxurylifebags'],
      },
      {
        name: 'Postman & Swagger',
        level: 'Used in Projects',
        note: 'API testing, documentation checks, and endpoint debugging.',
        projectIds: ['luxurylifebags', 'surtiswad'],
      },
      {
        name: 'Vite & Netlify',
        level: 'Used in Projects',
        note: 'Fast local dev servers, production bundling, and smooth web deployments.',
        projectIds: ['creatornest-ai'],
      },
    ],
  },
];
