/**
 * Centralized Portfolio Data
 * --------------------------
 * All profile details, skills, projects, education, and achievements are sourced
 * directly from Anjali Singh's resume.
 */

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  /** Optional competitive programming profile links */
  leetcode: string;
  codeforces: string;
  codechef: string;
}

export interface ContactConfig {
  headline: string;
  supportingText: string;
  email: string;
  /** Keep false by default to avoid exposing personal phone publicly */
  showPhone: boolean;
  phone: string;
  /**
   * Optional Formspree endpoint (e.g. import.meta.env.VITE_FORMSPREE_ENDPOINT)
   * or custom serverless endpoint (e.g. /api/contact).
   * When empty, the contact form cleanly opens the user's email client via mailto:.
   */
  formEndpoint: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  problemSolved: string;
  highlight?: string;
  contribution: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  visualType: 'cineai' | 'seraphim' | 'certichain';
}

export interface AchievementItem {
  id: string;
  metric: string;
  numericTarget?: number;
  numericSuffix?: string;
  label: string;
  detail: string;
  category: 'Competitive Programming' | 'Hackathons' | 'Scholarship';
  platformUrl?: string;
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  cgpa: string;
  location: string;
  focusAreas: string[];
}

export interface NavItem {
  id: string;
  label: string;
}

export const PLACEHOLDER_PREFIX = 'REPLACE_WITH_';

export const isPlaceholderUrl = (url: string): boolean =>
  !url || url.includes(PLACEHOLDER_PREFIX);

export const portfolioData = {
  profile: {
    name: 'Anjali Singh',
    initials: 'AS',
    role: 'Full-Stack Developer | AI Enthusiast | Problem Solver',
    availability: 'Open to Software Engineering Opportunities',
    location: 'Lucknow, India',
    resumePath: '/Anjali_Singh_Resume.pdf',
    resumeFileName: 'Anjali_Singh_Resume.pdf',
  },

  hero: {
    greeting: "Hi, I'm Anjali Singh",
    headlineStart: 'Building',
    headlineAccent: 'intelligent',
    headlineEnd: 'digital experiences.',
    supportingText:
      'Full-stack developer and AI enthusiast at IIIT Lucknow, passionate about building useful products and solving challenging problems.',
  },

  about: {
    eyebrow: 'About Me',
    heading: 'Engineering thoughtful products backed by strong algorithmic fundamentals.',
    paragraphs: [
      'I am pursuing a B.Tech in Information Technology at the Indian Institute of Information Technology, Lucknow (2024–2028), where I maintain a CGPA of 8.5 while focusing on software engineering and modern web systems.',
      'I enjoy building end-to-end full-stack applications and integrating LLM APIs into practical user-facing products. From conversational AI discovery with React and Groq to decentralized credential verification and community platforms, I care about clean architecture and responsive interfaces.',
      'Alongside product development, I actively practice competitive programming and data structures & algorithms—sharpening how I reason about performance, edge cases, and scalable problem solving.',
    ],
    highlights: [
      { label: 'Institution', value: 'IIIT Lucknow' },
      { label: 'Degree', value: 'B.Tech Information Technology' },
      { label: 'Academic Standing', value: 'CGPA 8.5' },
      { label: 'Timeline', value: '2024–2028' },
    ],
    interests: [
      'Full-stack development',
      'AI-powered applications',
      'Software engineering',
      'Data structures and algorithms',
      'Competitive programming',
      'Building useful real-world products',
    ],
  },

  social: {
    github: 'https://github.com/Anjali01-ais',
    linkedin: 'https://www.linkedin.com/in/anjali-singh-381691325/',
    email: 'aanjalisingh70@gmail.com',
    leetcode: 'https://leetcode.com/u/AnjaliSingh017/',
    codeforces: 'https://codeforces.com/profile/Jalsa',
    codechef: 'https://www.codechef.com/users/grand_harp_89',
  } satisfies SocialLinks,

  contact: {
    headline: "Let's build something meaningful.",
    supportingText:
      "I'm always interested in discussing software engineering, full-stack development, AI applications, and exciting projects.",
    email: 'aanjalisingh70@gmail.com',
    showPhone: false,
    phone: '+91-9517312082',
    // Optional: set VITE_CONTACT_ENDPOINT in .env / Vercel env vars if using a serverless form endpoint
    formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
  } satisfies ContactConfig,

  skills: [
    {
      id: 'languages',
      title: 'Programming Languages',
      subtitle: 'Core languages for systems, scripting, and problem solving',
      items: ['C++', 'JavaScript', 'Python', 'SQL'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      subtitle: 'Component architecture, styling, and fast build tooling',
      items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Vite'],
    },
    {
      id: 'backend',
      title: 'Backend',
      subtitle: 'REST APIs, authentication, and server-side application logic',
      items: ['Node.js', 'Express.js'],
    },
    {
      id: 'databases',
      title: 'Databases',
      subtitle: 'Relational and document-oriented data persistence',
      items: ['MongoDB', 'MySQL'],
    },
    {
      id: 'tools',
      title: 'Tools',
      subtitle: 'Version control, editing, and interface design workflow',
      items: ['GitHub', 'VS Code', 'Figma', 'Canva'],
    },
    {
      id: 'platforms',
      title: 'Platforms',
      subtitle: 'Operating environments and deployment targets',
      items: ['Linux', 'Windows', 'Web'],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: 'cineai',
      title: 'CineAI',
      tagline: 'AI Movie Recommender',
      category: 'AI & Full-Stack Web App',
      description: 'A conversational AI movie recommendation application.',
      problemSolved:
        'Replaces rigid catalog browsing with natural, mood-driven movie discovery tailored to genre, language, and audience preferences.',
      highlight: 'AI-powered conversational movie discovery.',
      contribution:
        'Built the React + Vite frontend, integrated the Groq API powered by Llama 3.3 70B, and implemented filters, watchlist, star ratings, and dark/light modes.',
      features: [
        'Mood-based movie recommendations',
        'Genre, language, and audience preferences',
        'Groq API integration using Llama 3.3 70B',
        'Watchlist & Star ratings',
        'Dark/light mode',
        'Bollywood and Korean language filters',
        'Surprise Me discovery feature',
      ],
      techStack: ['React', 'Vite', 'Groq API', 'Vercel'],
      githubUrl: 'https://github.com/Anjali01-ais/movie-recommender-ap',
      liveUrl: 'https://movie-recommender-ap.vercel.app/',
      visualType: 'cineai',
    },
    {
      id: 'seraphim',
      title: 'Seraphim',
      tagline: 'Social Awareness Club Platform',
      category: 'MERN Stack Platform',
      description: 'A responsive platform for a social awareness club.',
      problemSolved:
        'Unifies donations, awareness campaigns, volunteer stories, events, and member registration into one cohesive community hub.',
      contribution:
        'Owned the frontend and backend development within a group project, from component design to deployment.',
      features: [
        'Donations & Social initiatives',
        'Volunteer stories',
        'Events & Awareness campaigns',
        'User authentication',
        'Registration system',
      ],
      techStack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
      githubUrl: 'https://github.com/Anjali01-ais/Seraphim',
      liveUrl: 'https://wda-project.vercel.app/',
      visualType: 'seraphim',
    },
    {
      id: 'certichain',
      title: 'Certi-Chain',
      tagline: 'Decentralized Certificate Platform',
      category: 'Web3 & Credential Verification',
      description:
        'A decentralized platform for issuing and verifying tamper-proof academic certificates.',
      problemSolved:
        'Prevents credential forgery by anchoring academic certificates on-chain with decentralized IPFS storage and hash-based verification.',
      contribution:
        'Owned the complete frontend implementation and integrated wallet connectivity and certificate verification flows.',
      features: [
        'Certificate issuance & verification',
        'Blockchain-based credentials',
        'IPFS file storage',
        'MetaMask wallet integration',
        'Hash-based verification',
      ],
      techStack: ['React', 'Solidity', 'Ethers.js', 'MetaMask', 'IPFS'],
      githubUrl: 'https://github.com/Anjali01-ais/Certi-Chain',
      visualType: 'certichain',
    },
  ] satisfies ProjectItem[],

  achievements: [
    {
      id: 'problems-solved',
      metric: '900+',
      numericTarget: 900,
      numericSuffix: '+',
      label: 'Problems Solved',
      detail: 'LeetCode & Codeforces',
      category: 'Competitive Programming',
    },
    {
      id: 'leetcode-knight',
      metric: 'Knight',
      label: 'LeetCode Rating',
      detail: 'Consistent algorithmic contest performance',
      category: 'Competitive Programming',
    },
    {
      id: 'codeforces-pupil',
      metric: 'Pupil',
      label: 'Codeforces Rating',
      detail: 'Competitive programming rounds',
      category: 'Competitive Programming',
    },
    {
      id: 'codechef-3star',
      metric: '3-Star',
      label: 'CodeChef Rating',
      detail: 'Rated contest participant',
      category: 'Competitive Programming',
    },
    {
      id: 'hackvega',
      metric: '3rd Rank',
      numericTarget: 3,
      numericSuffix: 'rd',
      label: 'HackVega 2.0',
      detail: 'Among 47,000+ participants',
      category: 'Hackathons',
    },
    {
      id: 'flipkart-grid',
      metric: 'Semifinalist',
      label: 'Flipkart Grid 8.0',
      detail: 'National engineering challenge',
      category: 'Hackathons',
    },
    {
      id: 'hackofiesta',
      metric: 'Grand Finale Finalist',
      label: 'Hackofiesta 6.0',
      detail: 'AISpire UP Hackathon',
      category: 'Hackathons',
    },
    {
      id: 'goldman-sachs',
      metric: 'Top 20%',
      numericTarget: 20,
      numericSuffix: '%',
      label: 'Goldman Sachs India Hackathon 2026',
      detail: 'Top 20% performer',
      category: 'Hackathons',
    },
    {
      id: 'stem-scholar',
      metric: 'STEM for Her',
      label: 'Scholar',
      detail: '2024–Present',
      category: 'Scholarship',
    },
  ] satisfies AchievementItem[],

  education: [
    {
      institution: 'Indian Institute of Information Technology, Lucknow',
      shortName: 'IIIT Lucknow',
      degree: 'B.Tech in Information Technology',
      period: 'July 2024 – June 2028',
      cgpa: '8.5',
      location: 'Lucknow, Uttar Pradesh',
      focusAreas: [
        'Data Structures & Algorithms',
        'Full-Stack Web Engineering',
        'Database Management Systems',
        'AI-Powered Applications',
      ],
    },
  ] satisfies EducationItem[],

  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],
} as const;
