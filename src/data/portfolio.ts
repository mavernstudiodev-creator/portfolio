export interface NavLink {
  label: string;
  href: string;
}

export interface ProjectEntry {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
  stack: string[];
  status: string;
  role?: string;
  achievement?: string;
  liveUrl: string | null;
  liveNote?: string;
  githubUrl: string | null;
  visualTheme: 'docswift' | 'citeverify';
}

export interface ToolkitCategory {
  id: string;
  code: string;
  title: string;
  note: string;
  items: string[];
}

export interface JourneyMilestone {
  id: string;
  step: string;
  eyebrow: string;
  title: string;
  description: string;
  annotation: string;
}

export interface PersonaBeat {
  id: string;
  eyebrow: string;
  wordTop: string;
  wordBottom: string;
  portraitUrl: string;
  portraitAlt: string;
  tags: string[];
  surface: 'cream' | 'vermilion';
}

export const portfolioData = {
  person: {
    name: 'Raj Tivari',
    monogram: 'RT',
    firstName: 'RAJ',
    lastName: 'TIVARI',
    education: 'First-year Computer Science & Engineering (CSE) student',
    university: 'Sapthagiri NPS University',
    heroHeadline: 'Building ideas into digital experiences.',
    heroSupport:
      "I'm Raj Tivari — a CSE student, aspiring full-stack developer, and creative builder exploring the intersection of software, design, and entrepreneurship.",
    portraitUrl: '/images/raj-portrait.png',
    identities: [
      'Aspiring Full-Stack Developer',
      'Future SaaS Founder',
      'Creative Developer',
      'Aspiring Software Engineer',
    ],
  },

  navLinks: [
    { label: 'Programmer', href: '#programmer' },
    { label: 'Explorer', href: '#explorer' },
    { label: 'Creator', href: '#creator' },
    { label: 'About', href: '#about' },
    { label: 'Journey', href: '#journey' },
    { label: 'Projects', href: '#projects' },
    { label: 'Toolkit', href: '#toolkit' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavLink[],

  illustrativeSections: {
    programmer: {
      eyebrow: '01 / THE PROGRAMMER',
      titleTop: 'THE',
      titleBottom: 'PROGRAMMER',
      scriptNote: 'logic, structure & clean code',
      headline: 'Turning complex problems into structured, readable software.',
      description:
        'From C and C++ fundamentals to full-stack TypeScript and Python APIs, I enjoy breaking down ambiguous problems, debugging edge cases, and writing code that stays dependable.',
      portraitUrl: '/images/programmer.png',
      portraitAlt: 'Illustrated portrait of Raj Tivari holding a mechanical keyboard with floating code and terminal windows',
      codeSnippet: [
        'const build = async (idea: Idea) => {',
        '  const arch = designSystem(idea);',
        '  return ship(arch, { clean: true });',
        '};',
      ],
      terminalLines: ['$ git status', 'On branch main — clean & ready', '$ npm run build ✓'],
      symbols: ['</>', '{ }', '>_', 'fn()', 'API'],
    },
    explorer: {
      eyebrow: '02 / THE EXPLORER',
      titleTop: 'THE',
      titleBottom: 'EXPLORER',
      scriptNote: 'curiosity-driven experimentation',
      headline: 'Always asking how systems work under the hood.',
      description:
        'Beyond coursework, I experiment with AI-assisted workflows, browser-side processing, Linux environments, and unfamiliar architectures — treating every side project as a lab for learning.',
      portraitUrl: '/images/explorer.png',
      portraitAlt: 'Illustrated portrait of Raj Tivari inspecting a 3D wireframe hologram with a magnifying glass',
      experiments: [
        { tag: 'AI WORKFLOWS', label: 'Citation & claim verification pipelines' },
        { tag: 'CLIENT-SIDE', label: 'Zero-upload browser PDF utilities' },
        { tag: 'SYSTEMS', label: 'Linux, REST APIs & database schemas' },
      ],
    },
    creator: {
      eyebrow: '03 / THE CREATOR',
      titleTop: 'THE',
      titleBottom: 'CREATOR',
      scriptNote: 'from sketchbook to shipping',
      headline: 'Shaping ideas into tactile, memorable digital products.',
      description:
        'Great software is equal parts engineering and taste. I sketch interfaces, refine typography and motion choreography, and think like a builder who wants products to feel intentional.',
      portraitUrl: '/images/creator.png',
      portraitAlt: 'Illustrated portrait of Raj Tivari sketching UI wireframes in a notebook',
      paletteSwatches: ['#EE3B16', '#F6F0E4', '#14110F', '#C7BEB0'],
      principles: ['Expressive Type', 'Tactile Motion', 'Product Thinking', 'Editorial Craft'],
    },
  },

  personaBeats: [
    {
      id: 'beat-builder',
      eyebrow: 'crafted by curiosity',
      wordTop: 'CREATIVE',
      wordBottom: 'DEVELOPER',
      portraitUrl: '/images/persona-creative.png',
      portraitAlt: 'Raj Tivari seated with laptop and code doodles',
      tags: ['React & TypeScript', 'Editorial UI', 'GSAP Motion', 'Practical Ideas'],
      surface: 'cream',
    },
    {
      id: 'beat-fullstack',
      eyebrow: 'learning by shipping',
      wordTop: 'FULL-STACK',
      wordBottom: 'BUILDER',
      portraitUrl: '/images/persona-fullstack.png',
      portraitAlt: 'Raj Tivari interacting with code, database, and server architecture',
      tags: ['Node.js & Express', 'MongoDB & Postgres', 'REST APIs', 'Clean Systems'],
      surface: 'vermilion',
    },
    {
      id: 'beat-founder',
      eyebrow: 'ideas into products',
      wordTop: 'SAAS',
      wordBottom: 'EXPLORER',
      portraitUrl: '/images/persona-saas.png',
      portraitAlt: 'Raj Tivari presenting SaaS product metrics and launch cube',
      tags: ['Product Thinking', 'Browser Utilities', 'AI Workflows', 'CSE Engineering'],
      surface: 'cream',
    },
    {
      id: 'beat-gamer',
      eyebrow: 'precision & play',
      wordTop: 'GAMER',
      wordBottom: 'MINDSET',
      portraitUrl: '/images/persona-gamer.png',
      portraitAlt: 'Raj Tivari wearing gaming headphones and holding a controller',
      tags: ['Quick Reflexes', 'Systems Strategy', 'Creative Flow', 'Off-Hours Play'],
      surface: 'vermilion',
    },
  ] satisfies PersonaBeat[],

  about: {
    eyebrow: '04 / ABOUT ME',
    headline: 'A first-year CSE student who learns best by building real software.',
    paragraphs: [
      "I'm studying Computer Science and Engineering at Sapthagiri NPS University, spending my time turning everyday problems into usable web applications and clean interactive interfaces.",
      'I care equally about how software feels in the browser and how reliably it runs underneath — exploring everything from client-side processing utilities to AI-assisted research workflows and SaaS product architecture.',
    ],
    interests: [
      {
        title: 'Full-Stack Development',
        detail: 'Connecting responsive React interfaces with Node.js, Express, and relational or document databases.',
      },
      {
        title: 'SaaS Product Development',
        detail: 'Designing practical browser tools with real utility, clear UX, and deployment readiness.',
      },
      {
        title: 'Software Engineering',
        detail: 'Strengthening fundamentals in C, C++, Python, JavaScript, Linux, and maintainable code structure.',
      },
      {
        title: 'Creative Frontend',
        detail: 'Crafting expressive typography, editorial layouts, SVG graphics, and purposeful GSAP choreography.',
      },
      {
        title: 'AI-Assisted Development',
        detail: 'Using modern AI tools to accelerate iteration while verifying logic, citations, and code quality.',
      },
      {
        title: 'Entrepreneurship',
        detail: 'Thinking beyond isolated features toward products people actually want to adopt and trust.',
      },
    ],
  },

  projects: [
    {
      id: 'docswift',
      number: '01',
      title: 'DocSwift',
      category: 'SaaS / Document Processing',
      summary: 'A browser-based PDF utility platform designed and developed independently.',
      description:
        'Built to make everyday PDF tasks fast, approachable, and privacy-conscious directly inside the browser without clunky installs.',
      features: [
        'PDF merging and splitting',
        'PDF compression',
        'File conversion',
        'Document processing',
        'Browser-based processing',
        'Privacy-focused client-side PDF processing',
        'Responsive interface',
      ],
      stack: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      status: 'Completed and deployed',
      role: 'Independent Design & Full-Stack Development',
      liveUrl: null,
      liveNote: 'Live deployment and repository links are configurable in src/data/portfolio.ts.',
      githubUrl: null,
      visualTheme: 'docswift',
    },
    {
      id: 'citeverify',
      number: '02',
      title: 'CiteVerify',
      category: 'AI / Research Technology / Hackathon Project',
      summary: 'A scientific claim and citation verification platform built with a hackathon team.',
      description:
        'Engineered to help researchers and reviewers extract claims from scientific PDFs, resolve citations, retrieve supporting evidence, and audit verification outcomes.',
      features: [
        'PDF claim extraction',
        'Citation resolution',
        'Evidence retrieval',
        'Claim verification',
        'Human review workflow',
        'Audit history',
        'Report export',
        'AI-powered research assistance',
      ],
      stack: ['React', 'TypeScript', 'Vite', 'Python', 'FastAPI', 'SQLAlchemy', 'PyMuPDF', 'Tailwind CSS'],
      status: 'Frontend demo available',
      role: 'Frontend Development & API Integration (Team Hackathon Project)',
      achievement: 'Reached Top 25 among 160 participating teams',
      liveUrl: 'https://mavernstudiodev-creator.github.io/alpha.dev-projects/',
      liveNote:
        'The GitHub Pages site serves the frontend demo; backend-dependent verification services run separately.',
      githubUrl: 'https://github.com/mavernstudiodev-creator/alpha.dev-projects',
      visualTheme: 'citeverify',
    },
  ] satisfies ProjectEntry[],

  toolkit: [
    {
      id: 'programming',
      code: '01',
      title: 'Programming',
      note: 'Core languages worked with across coursework and problem solving.',
      items: ['C', 'C++', 'Python', 'JavaScript'],
    },
    {
      id: 'frontend',
      code: '02',
      title: 'Frontend',
      note: 'Technologies used to build responsive interfaces and interactive layouts.',
      items: ['HTML', 'CSS', 'React', 'Next.js', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      code: '03',
      title: 'Backend',
      note: 'Server-side tools explored for APIs and application logic.',
      items: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      id: 'databases',
      code: '04',
      title: 'Databases',
      note: 'Document and relational data stores worked with in projects.',
      items: ['MongoDB', 'PostgreSQL'],
    },
    {
      id: 'tools',
      code: '05',
      title: 'Tools & Platforms',
      note: 'Daily environment for version control, design, and deployment.',
      items: ['Git', 'GitHub', 'Linux', 'VS Code', 'Figma', 'Vercel', 'Render'],
    },
    {
      id: 'other',
      code: '06',
      title: 'Other & Exploring',
      note: 'Additional tools and ecosystems actively being explored.',
      items: ['Expo / React Native', 'Razorpay integration', 'GSAP', 'AI development tools'],
    },
  ] satisfies ToolkitCategory[],

  // Only confirmed milestones — zero fabricated dates or credentials
  journey: [
    {
      id: 'j-1',
      step: '01',
      eyebrow: 'FOUNDATION',
      title: 'Beginning CSE engineering studies',
      description:
        'Started first-year Computer Science and Engineering at Sapthagiri NPS University, building core programming and problem-solving discipline.',
      annotation: 'where curiosity met structure',
    },
    {
      id: 'j-2',
      step: '02',
      eyebrow: 'EXPLORATION',
      title: 'Exploring software development',
      description:
        'Worked with C, C++, Python, JavaScript, React, Node.js, Linux, and Git to move from classroom fundamentals to interactive web software.',
      annotation: 'learning by building',
    },
    {
      id: 'j-3',
      step: '03',
      eyebrow: 'INDEPENDENT BUILD',
      title: 'Independently building DocSwift',
      description:
        'Designed and developed a browser-based PDF utility platform featuring merging, splitting, compression, conversion, and client-side privacy.',
      annotation: 'shipping solo end-to-end',
    },
    {
      id: 'j-4',
      step: '04',
      eyebrow: 'HACKATHON',
      title: 'Participating in a team hackathon with CiteVerify',
      description:
        'Handled frontend development and API integration for an AI-assisted scientific claim and citation verification platform.',
      annotation: 'collaborating under pressure',
    },
    {
      id: 'j-5',
      step: '05',
      eyebrow: 'RECOGNITION',
      title: 'Reaching the Top 25 out of 160 teams',
      description:
        'Placed among the Top 25 teams with CiteVerify while continuing to explore full-stack architecture and practical SaaS ideas.',
      annotation: 'always iterating forward',
    },
  ] satisfies JourneyMilestone[],

  // Confirmed contact details
  contact: {
    email: 'tivariraj424@gmail.com' as string | null,
    githubUrl: 'https://github.com/mavernstudiodev-creator' as string | null,
    githubHandle: 'github.com/mavernstudiodev-creator',
    linkedinUrl: 'https://www.linkedin.com/in/rajtivari' as string | null,
    linkedinLabel: 'linkedin.com/in/rajtivari',
    note: 'Open to connecting with recruiters, developers, collaborators, and founders.',
  },
};
