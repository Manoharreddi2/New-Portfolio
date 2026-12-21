export const profile = {
  firstName: 'Purukutapu',
  lastName: 'Manohar',
  initials: 'PM',
  location: { city: 'Hyderabad', country: 'India', lat: 17.385, lng: 78.4867, coords: '17.38° N, 78.49° E' },
  availability: 'Open to full-time roles · Remote or anywhere in India',
  tagline: 'I build things that just work.',
  roles: ['Full-stack developer', 'Java & Python', 'AI'],
  email: 'manoharreddy2210@gmail.com',
  github: 'https://github.com/Manoharreddi2',
  linkedin: 'https://www.linkedin.com/in/purukutapu-manohar-a40220254',
  resume: 'https://drive.google.com/file/d/1ixIOSZC9PYl_2kPa-zZg9D_zfUj86MWE/view?usp=sharing',
};

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const education = [
  {
    title: 'Bachelor of Technology',
    degree: 'Artificial Intelligence & Machine Learning (AIML)',
    school: "St Peter's Engineering College",
    years: '2021 – 2025',
  },
  {
    title: 'Intermediate',
    degree: 'Maths, Physics, Chemistry (MPC)',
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
    title: 'Enterprise Document Intelligence',
    image: '/work/rag.webp',
    imageAlt: 'Chat answer with numbered citations to the source policy document',
    tagline: 'RAG system with cited, verifiable answers',
    description:
      'Upload PDFs and Word files, then ask questions in plain English and get streamed answers that cite the exact page. Hybrid search (Qdrant + BM25) with cross-encoder reranking scores 96% answer accuracy on a 135-question benchmark and refuses when the documents don\'t know.',
    code: 'https://github.com/Manoharreddi2/RAG_Advance',
    tech: ['FastAPI', 'React', 'Qdrant', 'BM25', 'Reranking', 'PostgreSQL', 'Redis', 'SSE', 'Docker'],
  },
  {
    title: 'Podsty',
    image: '/work/podsty.webp',
    imageAlt: 'Podsty Android app: home, now playing and shared moment screens',
    tagline: 'Podcast discovery & streaming app',
    description:
      'An editorial-style podcast app built on Apple\'s directory and real RSS feeds, with a persistent player, queue, playlists, bookmarks, synced transcripts, resume-where-you-left-off and personal recommendations. Also ships as an Android app.',
    live: 'https://podsty.vercel.app',
    tech: ['React 19', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Express 5', 'PostgreSQL', 'Prisma', 'Capacitor'],
  },
  {
    title: 'Cartly',
    cover: { hue: 'emerald', statement: 'Ten services. One storefront.', lines: ['10 Spring Boot services', 'API gateway', 'Docker Compose'] },
    tagline: 'Microservices e-commerce platform',
    description:
      'A full online store split into ten Spring Boot services (auth, users, products, categories, cart, inventory, orders, payments and notifications) behind a Spring Cloud API gateway, with a React storefront and a one-command Docker Compose stack.',
    code: 'https://github.com/Manoharreddi2/Cartly',
    tech: ['Spring Boot', 'Spring Cloud Gateway', 'JWT', 'MySQL', 'React', 'Tailwind CSS', 'Docker Compose'],
  },
  {
    title: 'Street Monitor',
    cover: { hue: 'amber', statement: 'From pothole to resolved.', lines: ['Report', 'Upvote', 'Resolve'] },
    tagline: 'Civic-tech issue reporting',
    description:
      'Citizens report potholes and broken infrastructure with location, photos and severity on a live map, and upvote what matters most. Authorities triage and resolve reports from a dashboard with status updates.',
    live: 'https://street-monitor.vercel.app/',
    code: 'https://github.com/Manoharreddi2/Street-Monitor',
    tech: ['Java 17', 'Spring Boot', 'Spring Security', 'Google OAuth', 'React', 'Leaflet', 'MySQL', 'Docker'],
  },
  {
    title: 'Zybus',
    cover: { hue: 'violet', statement: 'Pick a seat. Pay by UPI.', lines: ['20+ cities', 'Razorpay', 'PDF tickets'] },
    tagline: 'Bus ticket booking with payments',
    description:
      'A full-stack bus booking app: search routes across 20+ cities, pick seats on an interactive grid, pay by UPI through the Razorpay gateway and download a PDF ticket. Firebase handles sign-in and storage.',
    live: 'https://zybus.vercel.app/',
    code: 'https://github.com/Manoharreddi2/Zybus',
    tech: ['React', 'Spring Boot', 'Java 17', 'Firebase Auth', 'Firestore', 'Razorpay'],
  },
];
