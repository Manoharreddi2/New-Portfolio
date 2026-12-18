export const profile = {
  firstName: 'Purukutapu',
  lastName: 'Manohar',
  initials: 'PM',
  roles: ['Web Developer', 'Problem Solver', 'Tech Enthusiast'],
  email: 'manoharreddy2210@gmail.com',
  github: 'https://github.com/Manoharreddi2',
  linkedin: 'https://www.linkedin.com/in/purukutapu-manohar-a40220254',
};

export const greetings = [
  'Hello', 'Namaste', 'Namaskaram', 'Hola', 'Bonjour', 'Vanakkam',
  'Konnichiwa', 'Annyeonghaseyo', 'Ciao',
  'Ni Hao', 'Privet', 'Assalamu Alaikum', 'Sat Sri Akal',
  'Ola', 'Hallo',
];

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const education = [
  {
    title: 'Bachelor of Technology',
    degree: 'Computer Science and Engineering (AIML)',
    school: "St Peter's Engineering College",
    years: '2021 – 2025',
  },
  {
    title: 'Intermediate',
    degree: 'Maths Stream (MPC)',
    school: 'Sri Chaitanya Junior College',
    years: '2019 – 2021',
  },
  {
    title: 'School',
    degree: 'General Studies',
    school: 'Wisdom Spaes School',
    years: 'Till 2019',
  },
];

export const skills = [
  { title: 'Languages', icon: 'code', items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL'] },
  { title: 'Frontend & Mobile', icon: 'layout', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zustand', 'Framer Motion', 'Capacitor (Android)', 'HTML & CSS'] },
  { title: 'Backend', icon: 'server', items: ['Spring Boot', 'Spring Security', 'Spring Cloud Gateway', 'JPA / Hibernate', 'FastAPI', 'Django', 'Node.js / Express', 'REST APIs', 'JWT & OAuth 2.0'] },
  { title: 'AI & Data', icon: 'cpu', items: ['RAG', 'OpenAI API', 'Embeddings & Reranking', 'Qdrant', 'pgvector', 'ChromaDB', 'TensorFlow', 'OpenCV', 'Pandas & NumPy'] },
  { title: 'Databases & Queues', icon: 'database', items: ['PostgreSQL', 'MySQL', 'Redis', 'MongoDB', 'Prisma', 'Celery'] },
  { title: 'DevOps & Testing', icon: 'tool', items: ['Docker', 'Docker Compose', 'GitHub Actions', 'Vercel', 'Render', 'Playwright', 'Selenium', 'Pytest', 'Git'] },
];

export const projects = [
  {
    title: 'Envoy',
    tagline: 'Autonomous AI job-application agent',
    description:
      'Finds jobs posted in the last 24 hours straight from company career pages (Greenhouse, Lever, Ashby, SmartRecruiters), scores each against your verified profile, tailors your resume and cover letter, waits for your approval, then tracks replies in Gmail.',
    live: 'https://envoysite.vercel.app',
    tech: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL + pgvector', 'Redis', 'Celery', 'OpenAI', 'Gmail API', 'Docker'],
  },
  {
    title: 'Enterprise Document Intelligence',
    tagline: 'RAG system with cited, verifiable answers',
    description:
      'Upload PDFs and Word files, then ask questions in plain English and get streamed answers that cite the exact page. Hybrid search (Qdrant + BM25) with cross-encoder reranking scores 96% answer accuracy on a 135-question benchmark and refuses when the documents don\'t know.',
    code: 'https://github.com/Manoharreddi2/RAG_Advance',
    tech: ['FastAPI', 'React', 'Qdrant', 'BM25', 'Reranking', 'PostgreSQL', 'Redis', 'SSE', 'Docker'],
  },
  {
    title: 'Podsty',
    tagline: 'Podcast discovery & streaming app',
    description:
      'An editorial-style podcast app built on Apple\'s directory and real RSS feeds, with a persistent player, queue, playlists, bookmarks, synced transcripts, resume-where-you-left-off and personal recommendations. Also ships as an Android app.',
    live: 'https://podsty.vercel.app',
    tech: ['React 19', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Express 5', 'PostgreSQL', 'Prisma', 'Capacitor'],
  },
  {
    title: 'Cartly',
    tagline: 'Microservices e-commerce platform',
    description:
      'A full online store split into ten Spring Boot services (auth, users, products, categories, cart, inventory, orders, payments and notifications) behind a Spring Cloud API gateway, with a React storefront and a one-command Docker Compose stack.',
    code: 'https://github.com/Manoharreddi2/Cartly',
    tech: ['Spring Boot', 'Spring Cloud Gateway', 'JWT', 'MySQL', 'React', 'Tailwind CSS', 'Docker Compose'],
  },
  {
    title: 'Street Monitor',
    tagline: 'Civic-tech issue reporting',
    description:
      'Citizens report potholes and broken infrastructure with location, photos and severity on a live map, and upvote what matters most. Authorities triage and resolve reports from a dashboard with status updates.',
    live: 'https://street-monitor.vercel.app/',
    code: 'https://github.com/Manoharreddi2/Street-Monitor',
    tech: ['Java 17', 'Spring Boot', 'Spring Security', 'Google OAuth', 'React', 'Leaflet', 'MySQL', 'Docker'],
  },
  {
    title: 'Zybus',
    tagline: 'Bus ticket booking with payments',
    description:
      'A full-stack bus booking app: search routes across 20+ cities, pick seats on an interactive grid, pay by UPI through the Razorpay gateway and download a PDF ticket. Firebase handles sign-in and storage.',
    live: 'https://zybus.vercel.app/',
    code: 'https://github.com/Manoharreddi2/Zybus',
    tech: ['React', 'Spring Boot', 'Java 17', 'Firebase Auth', 'Firestore', 'Razorpay'],
  },
];
