import ceoPhoto from '@/assets/people/image.png';

export interface TimelineItem { year: string; title: string; description: string; }
export interface ExperienceItem { company: string; role: string; period: string; description: string; responsibilities: string[]; }
export interface ProjectItem { title: string; description: string; tech: string[]; image?: string; demo?: string; github?: string; }
export interface AchievementItem { title: string; year: string; org: string; }
export interface EducationItem { degree: string; school: string; period: string; }
export interface PublicationItem { title: string; venue: string; year: string; link?: string; }
export interface TestimonialItem { name: string; role: string; quote: string; avatar?: string; }
export interface FaqItem { q: string; a: string; }

export interface TeamPortfolio {
  slug: string;
  department: string;
  name: string;
  title: string;
  tagline: string;
  photo: string;
  location: string;
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
  website?: string;
  resumeUrl?: string;
  about: {
    bio: string;
    summary: string;
    interests: string[];
    mission: string;
  };
  experience: ExperienceItem[];
  skills: {
    core: string[];
    languages: string[];
    frameworks: string[];
    tools: string[];
    platforms: string[];
    databases: string[];
    cloud: string[];
  };
  services: { title: string; description: string; icon?: string }[];
  projects: ProjectItem[];
  openSource: { name: string; description: string; stars?: number; url?: string }[];
  achievements: AchievementItem[];
  education: EducationItem[];
  publications: PublicationItem[];
  leadership: { title: string; description: string }[];
  testimonials: TestimonialItem[];
  stats: { label: string; value: string }[];
  timeline: TimelineItem[];
  media: { type: 'image' | 'video'; url: string; caption?: string }[];
  availability: { label: string; status: 'open' | 'limited' | 'closed' }[];
  faqs: FaqItem[];
  currentFocus: string[];
  nowBuilding: string[];
  ventures: { name: string; description: string }[];
  philosophy: string;
  funFacts: string[];
  favoriteTech: string[];
  books: { title: string; author: string }[];
  talks: { title: string; venue: string; year: string }[];
}

export const teamPortfolios: Record<string, TeamPortfolio> = {
  muhammadqasim: {
    slug: 'muhammadqasim',
    department: 'dep',
    name: 'Muhammad Qasim',
    title: 'Founder & Systems Architect',
    tagline: 'Building operating systems, programming languages, and the future of computing.',
    photo: ceoPhoto,
    location: 'Lahore, Pakistan',
    email: 'itskashie@anoneurx.com',
    linkedin: 'https://linkedin.com/in/itskashie',
    github: 'https://github.com/itskashie',
    twitter: 'https://twitter.com/its__kashie',
    resumeUrl: '#',
    about: {
      bio: 'Founder of Anoneurx, a deep-tech lab building secure operating systems, AI infrastructure, and custom programming languages. Passionate about low-level systems, distributed architectures, and the craft of software.',
      summary: '7+ years architecting full-stack platforms, distributed systems, and OS-level tooling. Led teams shipping products used by thousands.',
      interests: ['Operating Systems', 'Compilers', 'AI Infrastructure', 'Cryptography', 'Distributed Systems'],
      mission: 'Empower developers and organizations with sovereign, secure, and performant computing primitives.',
    },
    experience: [
      { company: 'Anoneurx', role: 'Founder & CEO', period: '2023 — Present', description: 'Leading product, engineering, and research across OS, browser, banking, and cloud divisions.', responsibilities: ['Vision & product strategy', 'Architecture reviews', 'Hiring & mentoring', 'Investor relations'] },
      { company: 'Independent', role: 'Systems Engineer', period: '2020 — 2023', description: 'Built compilers, low-level tooling, and high-throughput backend services for clients across fintech and AI.', responsibilities: ['Compiler design', 'Rust/Go backends', 'Performance engineering'] },
    ],
    skills: {
      core: ['Systems Design', 'Compilers', 'Distributed Systems', 'Security'],
      languages: ['Rust', 'TypeScript', 'Go', 'C', 'Python', 'Assembly'],
      frameworks: ['React', 'Axum', 'Tokio', 'Node.js', 'Vite'],
      tools: ['Git', 'Docker', 'Kubernetes', 'Nix', 'LLVM'],
      platforms: ['Linux', 'WebAssembly', 'WebGPU'],
      databases: ['PostgreSQL', 'Redis', 'MongoDB', 'SQLite'],
      cloud: ['AWS', 'GCP', 'Cloudflare', 'Self-hosted'],
    },
    services: [
      { title: 'Consulting', description: 'Architecture reviews and system design audits.' },
      { title: 'Development', description: 'Full-stack delivery from infra to UI.' },
      { title: 'Research', description: 'Applied research in OS, compilers, and AI.' },
      { title: 'Management', description: 'Fractional CTO and engineering leadership.' },
    ],
    projects: [
      { title: 'Black Wall OS', description: 'A hardened Linux distribution focused on privacy and developer ergonomics.', tech: ['Rust', 'Linux', 'Wayland'], image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=900&q=80', demo: '/blackwall', github: 'https://github.com/anoneurx' },
      { title: 'ATLAS Language', description: 'A modern UI language for GPU-accelerated apps.', tech: ['Rust', 'WebGPU', 'Compilers'], image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80' },
    ],
    openSource: [
      { name: 'atlas-lang', description: 'GPU-accelerated UI language', stars: 1240, url: 'https://github.com/anoneurx/atlas' },
      { name: 'blackwall', description: 'Hardened Linux distro', stars: 870 },
    ],
    achievements: [
      { title: 'Hackathon Grand Prize', year: '2024', org: 'Global DevFest' },
      { title: 'Open Source Innovator', year: '2024', org: 'DevConf' },
      { title: 'Rust Foundation Grant', year: '2025', org: 'Rust Foundation' },
    ],
    education: [
      { degree: 'BSc Computer Science', school: 'NUST', period: '2018 — 2022' },
      { degree: 'Self-directed Systems Research', school: 'Independent', period: '2022 — Present' },
    ],
    publications: [
      { title: 'Designing Sovereign Operating Systems', venue: 'Anoneurx Journal', year: '2025' },
      { title: 'A Practical Approach to GPU UI Compilers', venue: 'arXiv', year: '2025' },
    ],
    leadership: [
      { title: 'Mentor', description: 'Mentored 30+ engineers across internships and fellowships.' },
      { title: 'Speaker', description: 'Spoke at multiple global developer conferences on OS and AI.' },
      { title: 'Community', description: 'Organizes Anoneurx open-source community meetups.' },
    ],
    testimonials: [],
    stats: [
      { label: 'Years of Experience', value: '7+' },
      { label: 'Projects Shipped', value: '40+' },
      { label: 'Open Source Stars', value: '2.1k' },
      { label: 'Contributions', value: '3.4k' },
    ],
    timeline: [
      { year: '2018', title: 'Started CS Journey', description: 'Began formal computer science studies at NUST.' },
      { year: '2020', title: 'First Systems Project', description: 'Built first compiler prototype in Rust.' },
      { year: '2023', title: 'Founded Anoneurx', description: 'Started Anoneurx as a deep-tech research lab.' },
      { year: '2025', title: 'Launched Black Wall & ATLAS', description: 'Public releases of OS and language.' },
    ],
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=900&q=80', caption: 'Talk at DevConf 2024' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=80', caption: 'Lab setup' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80', caption: 'Building Black Wall' },
    ],
    availability: [
      { label: 'Open Source', status: 'open' },
      { label: 'Speaking', status: 'open' },
      { label: 'Consulting', status: 'limited' },
      { label: 'Freelance', status: 'closed' },
    ],
    faqs: [
      { q: 'What stack do you primarily work in?', a: 'Rust for systems, TypeScript/React for UI, and PostgreSQL for data.' },
      { q: 'Do you take on freelance projects?', a: 'Rarely. Most time goes to Anoneurx, but selective consulting is open.' },
      { q: 'How can I collaborate?', a: 'Reach out via email or through the careers portal for structured opportunities.' },
    ],
    currentFocus: ['Black Wall OS v2', 'ATLAS 0.3 compiler'],
    nowBuilding: ['ATLAS GPU renderer', 'Black Wall package manager', 'Sovereign auth gateway'],
    ventures: [
      { name: 'Anoneurx', description: 'Deep-tech research lab and product studio.' },
      { name: 'Black Wall', description: 'Hardened operating system.' },
    ],
    philosophy: 'Build small, sharp tools. Optimize for clarity. Respect the user. Ship.',
    funFacts: ['Writes Rust at 4am', 'Reads compiler papers for fun', 'Loves mechanical keyboards'],
    favoriteTech: ['Rust', 'PostgreSQL', 'Linux', 'WebGPU', 'Tokio'],
    books: [
      { title: 'Crafting Interpreters', author: 'Robert Nystrom' },
      { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann' },
    ],
    talks: [
      { title: 'Sovereign Operating Systems', venue: 'DevConf', year: '2025' },
      { title: 'Compilers for UI', venue: 'RustFest', year: '2024' },
    ],
  },
  insha: {
    slug: 'insha',
    department: 'Software Engineering',
    name: 'Insha',
    title: 'Backend Web Developer',
    tagline: 'Works on the backend of ASTRA, our self-learning AI project.',
    photo: '', // to add later: src/assets/interns/insha.jpeg
    location: 'Lahore, Pakistan',
    email: 'insha@anoneurx.com',
    github: 'https://github.com/inshaits-hub',
    about: {
      bio: 'Insha is a backend web developer at Anoneurx. Insha started as a React web developer intern in summer 2026, and now works on ASTRA.',
      summary: '',
      interests: [],
      mission: '',
    },
    experience: [],
    skills: {
      core: ['Backend Development'],
      languages: [],
      frameworks: ['React'],
      tools: [],
      platforms: [],
      databases: [],
      cloud: [],
    },
    services: [],
    projects: [
      { title: 'ASTRA', description: 'ASTRA is a research project in AI that learns from its own experience. It tries a task, checks how it went, and uses that the next time. It is early, and we publish what works and what does not.', tech: [], demo: 'https://astra.anoneurx.com' },
    ],
    openSource: [],
    achievements: [],
    education: [{ degree: 'Software Engineering', school: 'Lahore College for Women University', period: '' }],
    publications: [],
    leadership: [],
    testimonials: [],
    stats: [],
    timeline: [
      { year: 'Now', title: 'Backend Web Developer', description: 'Part of the team, working on ASTRA.' },
      { year: 'Summer 2026', title: 'React Web Developer Intern', description: 'Completed the internship and earned the Outstanding Intern badge.' },
    ],
    media: [],
    availability: [],
    faqs: [],
    currentFocus: [],
    nowBuilding: [],
    ventures: [],
    philosophy: '',
    funFacts: [],
    favoriteTech: [],
    books: [],
    talks: [],
  },
};
