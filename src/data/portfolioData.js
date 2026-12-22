export const profile = {
  name: 'Saloni Singh',
  initials: 'SS',
  introWord: 'SALONI',
  role: 'Full-Stack Web Developer · MERN & AI Builder',
  availability: 'Full-Time at Palm Infotech · Open to Freelance & Collaborations',
  location: 'Surat, Gujarat, India',
  phone: '+91 97230 40662',
  year: '2026',

  heroHeadline: {
    line1: 'I tend to turn',
    line2: 'rabbit holes into',
    highlight: 'web apps.',
  },
  heroDescription:
    "Full-Stack Web Developer & MCA student currently working full-time at Palm Infotech (Aqentiss) — previously trained at Reliance Industries. I build responsive MERN & Next.js apps, multi-role backends, and Gemini AI products, ranked 20th nationwide at Build AI For You 2026.",
  bgWord: 'Resourceful',

  companies: [
    {
      name: 'Aqentiss (Palm Infotech)',
      role: 'MERN Developer · Full-Time',
      logo: '/logos/aqentiss.png',
    },
    {
      name: 'Reliance Industries',
      role: 'IT Trainee · May–Jul 2025',
      logo: '/logos/reliance-industries.png',
    },
  ],

  aboutHeading: 'So, who am I?',
  aboutParagraphs: [
    {
      before: "I'm Saloni — a Full-Stack Web Developer and ",
      mark: 'MCA student (Expected 2028)',
      after:
        ' with a B.Sc. IT degree (CGPA 8.65/10) from Surat, Gujarat, India. I build responsive apps and REST APIs with React, Next.js, TypeScript, Node.js, Express.js, and NestJS.',
    },
    {
      before: 'I started at ',
      mark: 'Palm Infotech (Aqentiss)',
      after:
        ' as an intern in August 2025 and transitioned to a full-time MERN Stack Developer role in January 2026. Earlier, I completed a 3-month industrial training at Reliance Industries (May–July 2025), contributing to their security gate system.',
    },
    {
      before: 'Outside client & team work, I love shipping Gemini AI products — ranking ',
      mark: '20th nationwide at Build AI For You 2026',
      after:
        ' and Top 1% (301 of 54,000) at Google PromptWars Challenge — and making fun MERN tutorials as @salonie_techie.',
    },
  ],
  exploring: [
    'AI-powered products with Gemini API',
    'NestJS & scalable multi-role backends',
    'End-to-end testing (Vitest & Playwright)',
  ],

  photoPath: '/saloni-photo.jpg',
  resumeFile: '/Saloni_Singh_Resume.pdf',

  contact: {
    email: 'docsalonisingh@gmail.com',
    phone: '+91 97230 40662',
    phoneHref: 'tel:+919723040662',
    github: 'https://github.com/salonithebest',
    linkedin: 'https://www.linkedin.com/in/saloni-singh-847371288',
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
  'REACT.JS',
  'NEXT.JS',
  'NODE.JS',
  'NESTJS',
  'TYPESCRIPT',
  'MONGODB',
  'MYSQL · TYPEORM',
  'GEMINI API',
  'SOCKET.IO',
  'VITEST · PLAYWRIGHT',
];

export const archMarqueeItems = [
  '20TH NATIONWIDE · BUILD AI FOR YOU',
  'TOP 1% · GOOGLE PROMPTWARS',
  '1ST · ODOO AI PRESENTATION',
  'FULL-TIME @ PALM INFOTECH',
  'RELIANCE INDUSTRIES ALUM',
  'FREELANCE FULL-STACK',
];

export const projects = [
  {
    id: 'tripnest-ai',
    number: '01',
    title: 'TripNest AI',
    slug: 'trip-nest-ai.vercel.app',
    category: 'AI-Powered Travel Planner',
    status: '20th Nationwide',
    year: '2026',
    tagline: 'Ticket extraction + smart multi-leg itineraries.',
    description:
      'Built a full-stack travel planner with JWT account authentication, trip management, and ordered journey legs — plus Gemini API ticket extraction with an editable review step so users approve every detail.',
    tech: ['React', 'Vite', 'Node.js', 'MongoDB', 'JWT', 'Gemini API'],
    highlight: 'Ranked 20th nationwide at Build AI For You 2026.',
    link: 'https://trip-nest-ai.vercel.app',
    linkLabel: 'Live Demo',
    art: 'tripnest',
  },
  {
    id: 'ai-scam-shield',
    number: '02',
    title: 'AI Scam Shield',
    slug: 'ai-scam-detector-ten.vercel.app',
    category: 'AI Scam & Phishing Detector',
    status: 'Live App',
    year: '2026',
    tagline: 'Score messages & URLs 0–100 with AI explanations.',
    description:
      'A scam and phishing detector that scores suspicious messages and URLs from 0 to 100 and highlights risky phrases — combining rule-based checks, domain-age lookups, and QR scanning with Gemini explanations.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'Zod', 'Vitest', 'Playwright'],
    highlight: 'Hybrid rule-based + Gemini security analysis tested with Vitest & Playwright.',
    link: 'https://ai-scam-detector-ten.vercel.app',
    linkLabel: 'Live Demo',
    art: 'scamshield',
  },
  {
    id: 'urban-air-quality',
    number: '03',
    title: 'Urban Air Quality Assistant',
    slug: 'github.com/salonithebest/urban-air-quality-assistant',
    category: 'Google PromptWars Challenge 06',
    status: 'Top 1% · 301/54k',
    year: '2026',
    tagline: 'Live AQI estimates & health advice for Indian cities.',
    description:
      'A family planner for Indian cities featuring live AQI estimates (CPCB formulas), health guidance, and CO₂ savings — hardened with request validation, rate limiting, AI fallback advice, and 92 passing unit & integration tests.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Tailwind CSS', 'Gemini API', 'Zod', 'Vitest'],
    highlight: 'Ranked 301 of 54,000 participants (Top 1%) · 92 passing tests.',
    link: 'https://github.com/salonithebest/urban-air-quality-assistant',
    linkLabel: 'View Code',
    art: 'airquality',
  },
  {
    id: 'golghar-rice',
    number: '04',
    title: 'Golghar Rice',
    slug: 'golghar-rice.vercel.app',
    category: 'Freelance Full-Stack Business Site',
    status: 'Client Delivery',
    year: '2026',
    tagline: 'Product showcase & bulk-inquiry workflow.',
    description:
      'Built and deployed a responsive website for a rice milling business featuring product and company pages alongside a bulk-inquiry workflow for buyers powered by MongoDB and Nodemailer.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Nodemailer'],
    highlight: 'Live freelance delivery with automated MongoDB + Nodemailer inquiries.',
    link: 'https://golghar-rice.vercel.app',
    linkLabel: 'Live Site',
    art: 'golghar',
  },
  {
    id: 'suratgym-hub-backend',
    number: '05',
    title: 'SuratGym Hub Backend',
    slug: 'github.com/salonithebest/suratgym-hub-backend',
    category: 'Freelance Backend Developer',
    status: 'Freelance API',
    year: '2026',
    tagline: 'Multi-role NestJS API for bookings & attendance.',
    description:
      'Engineered a REST API for gym bookings, attendance, and reports supporting Admin, Trainer, and Receptionist roles — powered by JWT auth, TypeORM with MySQL for data access, and Swagger documentation.',
    tech: ['NestJS', 'TypeScript', 'MySQL', 'TypeORM', 'JWT', 'Swagger'],
    highlight: 'Role-based Admin, Trainer & Receptionist architecture with Swagger docs.',
    link: 'https://github.com/salonithebest/suratgym-hub-backend',
    linkLabel: 'View Code',
    art: 'suratgym',
  },
  {
    id: 'wavechat',
    number: '06',
    title: 'WaveChat',
    slug: 'github.com/salonithebest/WaveChat',
    category: 'Real-Time Chat App',
    status: 'Full-Stack App',
    year: '2025',
    tagline: 'Instant 1:1 messaging with live read receipts.',
    description:
      'Built a real-time 1:1 chat application with Socket.io featuring sent, delivered, and seen receipts, live typing indicators, and persistent message history backed by MongoDB.',
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    highlight: 'Full real-time lifecycle: sent, delivered, seen & typing events.',
    link: 'https://github.com/salonithebest/WaveChat',
    linkLabel: 'View Code',
    art: 'wavechat',
  },
  {
    id: 'luxury-handbag-store',
    number: '07',
    title: 'Luxury Handbag E-commerce',
    slug: 'github.com/salonithebest/Purseswebsite',
    category: 'Purses Website · Full-Stack MERN',
    status: 'E-Commerce',
    year: '2025',
    tagline: 'Filters, wishlists, order tracking & Razorpay checkout.',
    description:
      'Built a responsive handbag store with search, sorting, and filters for brand, category, price, and color — plus cart, wishlist, promo codes, order tracking, Cloudinary media, and Razorpay checkout.',
    tech: ['React', 'Vite', 'JWT', 'REST APIs', 'Razorpay', 'Cloudinary'],
    highlight: 'Complete shopping flow with Razorpay payments & Cloudinary assets.',
    link: 'https://github.com/salonithebest/Purseswebsite',
    linkLabel: 'View Code',
    art: 'luxe',
  },
];

export const journeyItems = [
  {
    id: 'palm-infotech',
    period: 'Aug 2025 – Present · Full-Time since Jan 2026',
    tag: 'Current Role',
    title: 'MERN Stack Developer',
    org: 'Palm Infotech (Aqentiss)',
    logo: '/logos/aqentiss.png',
    description:
      'Joined as an intern in August 2025 and moved into a full-time MERN Stack Developer role in January 2026. Developing full-stack features across React frontends & Node.js/Express.js backends, REST APIs, and MongoDB CRUD.',
    accent: 'burnt-orange',
  },
  {
    id: 'mca',
    period: '2026 – Expected 2028',
    tag: 'Education',
    title: 'Master of Computer Applications (MCA)',
    org: 'Uka Tarsadia University (UTU)',
    description:
      'Advancing full-stack architecture, software engineering, and applied AI skills alongside full-time development and freelance work.',
    accent: 'amber',
  },
  {
    id: 'hackathons-2026',
    period: '2026',
    tag: 'Achievements',
    title: 'Build AI For You (20th Nationwide) & PromptWars (Top 1%)',
    org: 'Rank 20 Nationwide · Rank 301 of 54,000 · Odoo 1st Place',
    description:
      'Ranked 20th nationwide at Build AI For You 2026 (TripNest AI), 301 of 54,000 (top 1%) in Google PromptWars Challenge, 1st in AI presentation at Odoo Hackathon, 1st in University-Level Elocution, and participant in PromptWars x Spoorthy Hackathon.',
    accent: 'terracotta',
  },
  {
    id: 'reliance',
    period: 'May 2025 – July 2025',
    tag: 'Industrial Training',
    title: 'Industrial Training · IT',
    org: 'Reliance Industries Limited',
    logo: '/logos/reliance-industries.png',
    description:
      'Contributed to the security gate system during a three-month industrial training program, gaining hands-on enterprise exposure.',
    accent: 'rust',
  },
  {
    id: 'bsc',
    period: '2023 – 2026',
    tag: 'Education · CGPA 8.65/10',
    title: 'Bachelor of Science in IT (B.Sc. IT)',
    org: 'Shree Ramkrishna Institute of Computer Education and Applied Sciences',
    description:
      'Graduated with an 8.65/10 CGPA while shipping MERN applications, freelance websites, and real-time systems.',
    accent: 'golden',
  },
  {
    id: 'creator',
    period: 'Ongoing',
    tag: 'Community',
    title: 'Tech Creator — @salonie_techie',
    org: 'Instagram',
    description:
      'Making approachable educational videos teaching MERN stack development in a fun, easy-to-follow way for beginners.',
    accent: 'chocolate',
    link: 'https://www.instagram.com/salonie_techie/',
  },
];

export const toolkitDomains = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming & querying',
    icon: 'code',
    skills: [
      {
        name: 'JavaScript (ES6+)',
        level: 'Used in Projects',
        note: 'Daily driver across React frontends, Node.js/Express APIs, and Socket.io apps.',
        projectIds: ['tripnest-ai', 'wavechat', 'luxury-handbag-store'],
      },
      {
        name: 'TypeScript',
        level: 'Used in Projects',
        note: 'Strong typing across Next.js apps, NestJS multi-role backends, and tested AI tools.',
        projectIds: ['ai-scam-shield', 'urban-air-quality', 'golghar-rice', 'suratgym-hub-backend'],
      },
      {
        name: 'SQL',
        level: 'Used in Projects',
        note: 'Relational modeling and querying powering MySQL + TypeORM APIs.',
        projectIds: ['suratgym-hub-backend'],
      },
      {
        name: 'Python',
        level: 'Practical Familiarity',
        note: 'Used for scripting, coursework, and exploring AI workflows.',
        projectIds: [],
      },
      {
        name: 'Java',
        level: 'Practical Familiarity',
        note: 'Strong OOP and CS fundamentals from B.Sc. IT & MCA coursework.',
        projectIds: [],
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive UI & modern frameworks',
    icon: 'layout',
    skills: [
      {
        name: 'React.js',
        level: 'Used in Projects',
        note: 'Core library used daily at Palm Infotech and across AI, chat, and e-commerce builds.',
        projectIds: ['tripnest-ai', 'urban-air-quality', 'wavechat', 'luxury-handbag-store'],
      },
      {
        name: 'Next.js',
        level: 'Used in Projects',
        note: 'Powers production client websites and full-stack AI apps.',
        projectIds: ['ai-scam-shield', 'golghar-rice'],
      },
      {
        name: 'Vite',
        level: 'Used in Projects',
        note: 'Lightning-fast bundling and dev server for React applications.',
        projectIds: ['tripnest-ai', 'luxury-handbag-store'],
      },
      {
        name: 'Tailwind CSS',
        level: 'Used in Projects',
        note: 'Design-token-first styling for polished, responsive web apps.',
        projectIds: ['ai-scam-shield', 'urban-air-quality'],
      },
      {
        name: 'HTML5, CSS3 & Responsive Design',
        level: 'Used in Projects',
        note: 'Semantic structure and mobile-first layouts across every shipped site.',
        projectIds: ['golghar-rice', 'luxury-handbag-store'],
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, real-time sockets & auth',
    icon: 'server',
    skills: [
      {
        name: 'Node.js & Express.js',
        level: 'Used in Projects',
        note: 'Used daily at Palm Infotech and across full-stack REST APIs.',
        projectIds: ['tripnest-ai', 'urban-air-quality', 'wavechat'],
      },
      {
        name: 'NestJS',
        level: 'Used in Projects',
        note: 'Structured multi-role backend powering SuratGym Hub (Admin, Trainer, Receptionist).',
        projectIds: ['suratgym-hub-backend'],
      },
      {
        name: 'REST APIs',
        level: 'Used in Projects',
        note: 'Clean CRUD endpoints, filtering, pagination, and documented contracts.',
        projectIds: ['suratgym-hub-backend', 'luxury-handbag-store', 'tripnest-ai'],
      },
      {
        name: 'Socket.io',
        level: 'Used in Projects',
        note: '1:1 real-time messaging with sent, delivered, seen & typing events.',
        projectIds: ['wavechat'],
      },
      {
        name: 'JWT Authentication',
        level: 'Used in Projects',
        note: 'Account login flows, protected endpoints, and role-based authorization.',
        projectIds: ['tripnest-ai', 'suratgym-hub-backend', 'luxury-handbag-store'],
      },
      {
        name: 'Zod & Validation',
        level: 'Used in Projects',
        note: 'Schema validation and rate limiting hardening AI endpoints.',
        projectIds: ['ai-scam-shield', 'urban-air-quality'],
      },
      {
        name: 'Nodemailer',
        level: 'Used in Projects',
        note: 'Automated bulk-inquiry email workflow for Golghar Rice.',
        projectIds: ['golghar-rice'],
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & ORM/ODM',
    subtitle: 'Document & relational stores',
    icon: 'database',
    skills: [
      {
        name: 'MongoDB & Mongoose',
        level: 'Used in Projects',
        note: 'Powers TripNest AI, WaveChat, Golghar Rice, and daily Palm Infotech work.',
        projectIds: ['tripnest-ai', 'wavechat', 'golghar-rice'],
      },
      {
        name: 'MySQL & TypeORM',
        level: 'Used in Projects',
        note: 'Typed relational access layer for bookings, attendance, and reports.',
        projectIds: ['suratgym-hub-backend'],
      },
    ],
  },
  {
    id: 'testing-tools',
    title: 'Testing, Tools & APIs',
    subtitle: 'Quality, AI, payments & shipping',
    icon: 'sparkles',
    skills: [
      {
        name: 'Gemini API',
        level: 'Used in Projects',
        note: 'Ticket extraction, scam explanations, and AQI health guidance across 3 AI products.',
        projectIds: ['tripnest-ai', 'ai-scam-shield', 'urban-air-quality'],
      },
      {
        name: 'Vitest',
        level: 'Used in Projects',
        note: 'Unit & integration testing — 92 passing tests in Urban Air Quality Assistant.',
        projectIds: ['urban-air-quality', 'ai-scam-shield'],
      },
      {
        name: 'Playwright',
        level: 'Used in Projects',
        note: 'End-to-end browser test coverage for AI Scam Shield.',
        projectIds: ['ai-scam-shield'],
      },
      {
        name: 'Razorpay & Cloudinary',
        level: 'Used in Projects',
        note: 'Checkout payments and cloud media management for Luxury Handbag Store.',
        projectIds: ['luxury-handbag-store'],
      },
      {
        name: 'Swagger & Postman',
        level: 'Used in Projects',
        note: 'Interactive API documentation and endpoint testing workflows.',
        projectIds: ['suratgym-hub-backend', 'luxury-handbag-store'],
      },
      {
        name: 'Git, GitHub & Vercel',
        level: 'Used in Projects',
        note: 'Version control, CI-friendly deploys, and live hosting for web apps.',
        projectIds: ['tripnest-ai', 'ai-scam-shield', 'golghar-rice'],
      },
    ],
  },
];
