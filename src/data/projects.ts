export type ProjectArt = 'tripnest' | 'creator' | 'luxe' | 'surti' | 'rental' | 'golghar';

export interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  status: string;
  tech: string[];
  art: ProjectArt;
  bg: string;
  light?: boolean;
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'TripNest AI',
    category: 'AI travel planning · Hackathon',
    description: 'An AI-focused travel-planning project that makes trip planning more organised and personalised.',
    status: 'Build AI For You 2026',
    tech: ['AI', 'Travel planning', 'Hackathon'],
    art: 'tripnest',
    bg: '#0c0e24',
  },
  {
    number: '02',
    title: 'CreatorNest AI',
    category: 'Creator platform · SaaS-style dashboard',
    description: 'A creator platform concept built around a polished dashboard and organised creator workflows.',
    status: 'Frontend prototype',
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'Recharts', 'Framer Motion'],
    art: 'creator',
    bg: '#1d1d21',
  },
  {
    number: '03',
    title: 'LuxuryLifeBags',
    category: 'Luxury e-commerce · MERN',
    description: 'A luxury e-commerce application presenting premium handbags through a dedicated shopping experience.',
    status: 'MERN project',
    tech: ['MERN', 'React', 'Node.js', 'Express', 'MongoDB'],
    art: 'luxe',
    bg: '#15120e',
  },
  {
    number: '04',
    title: 'SurtiSwad',
    category: 'Local food discovery · MERN',
    description: 'A food discovery platform rooted in Surat’s food ecosystem, helping people find local snacks and giving local vendors a digital presence.',
    status: 'MERN project',
    tech: ['MERN'],
    art: 'surti',
    bg: '#cfc8ea', light: true,
  },
  {
    number: '05',
    title: 'Surat Vehicle Rental',
    category: 'Vehicle rental · Web app',
    description: 'A rental application for exploring available vehicles through a clear, structured rental journey.',
    status: 'Web application',
    tech: ['Web app'],
    art: 'rental',
    bg: '#0e1628',
  },
  {
    number: '06',
    title: 'Golghar Rice',
    category: 'Rice mill website · Business site',
    description: 'A responsive business website for a rice mill, presenting its Premium Katarni and Mansuri rice products with an inquiry-friendly contact experience.',
    status: 'Client project',
    tech: ['Next.js', 'TypeScript'],
    art: 'golghar',
    bg: '#d7ff64', light: true,
  },
];
