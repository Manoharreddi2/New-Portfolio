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
  { title: 'Frontend Development', icon: 'layout', items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { title: 'Backend Development', icon: 'server', items: ['Java', 'Spring Boot', 'JDBC', 'MySQL (DB)', 'Python'] },
  { title: 'Computer Science Subjects', icon: 'cpu', items: ['DSA', 'Operating Systems', 'Computer Networks'] },
  { title: 'Build & Tools', icon: 'tool', items: ['Git', 'GitHub', 'Postman', 'IntelliJ', 'VS Code', 'Jupyter Notebook'] },
  { title: 'Soft Skills', icon: 'users', items: ['Communication', 'Teamwork', 'Leadership'] },
];

export const projects = [
  {
    title: 'Zybus',
    description:
      'A full-stack Bus Ticket Booking application with a pure black theme, React frontend, Spring Boot backend, and Firebase and Payment Gateway integration with Razorpay.',
    live: 'https://zybus.vercel.app/',
    code: 'https://github.com/Manoharreddi2/Zybus',
    tech: ['React.js', 'Spring Boot', 'Firebase'],
    featured: true,
  },
  {
    title: 'Street Monitor',
    description:
      'A civic-tech web app where citizens report infrastructure issues with location, photos, and severity, while others can upvote for visibility. Authorities manage and resolve these reports through a live dashboard with status updates.',
    live: 'https://street-monitor.vercel.app/',
    code: 'https://github.com/Manoharreddi2/Street-Monitor',
    tech: ['Java 17', 'React.js', 'Spring Boot', 'JWT Auth', 'Spring Security', 'Google OAuth', 'MySQL', 'REST API', 'Docker'],
    featured: true,
  },
  {
    title: 'Task Management API',
    description:
      'A secure Task Management REST API using Spring Boot with stateless JWT authentication, Spring Security, Hibernate, and MySQL.',
    code: 'https://github.com/Manoharreddi2/Task-Project',
    tech: ['Java 21', 'Spring Boot', 'JWT', 'Spring Security', 'Postman', 'Maven', 'MySQL', 'REST API'],
  },
  {
    title: 'Student Management System',
    description:
      'A Spring Boot REST API for managing student records using JPA and MySQL, supporting full CRUD operations.',
    code: 'https://github.com/Manoharreddi2/demoForJpa',
    tech: ['Java', 'Spring Boot', 'MySQL', 'Postman', 'JPA', 'Maven'],
  },
  {
    title: 'AI-Powered House Interior Design',
    description:
      'An AI-powered interior design remodeling application using the Replicate API, letting users upload images and generate realistic redesigned interiors through prompt-based inputs.',
    code: 'https://github.com/Manoharreddi2/AI-Powered-House-Interior-Design',
    tech: ['Python', 'Replicate API', 'DelphiFMX', 'Image Processing', 'REST APIs'],
  },
  {
    title: 'Driver Drowsiness Detection',
    description:
      'A machine-learning system that monitors driver alertness, with real-time facial recognition and alert mechanisms to keep the road safer.',
    code: 'https://github.com/Manoharreddi2/Driver-Drowsiness-Detection',
    tech: ['Python', 'OpenCV', 'TensorFlow'],
  },
  {
    title: 'Fake Accounts Detection',
    description:
      'A fake account detection system using an ANN with TensorFlow, covering data preprocessing, model training and evaluation, with a Tkinter GUI for real-time profile prediction.',
    code: 'https://github.com/Manoharreddi2/Fake-Accounts-Detection-Using-ML',
    tech: ['Python', 'TensorFlow', 'Tkinter', 'ANN'],
  },
  {
    title: 'Nike Website',
    description:
      'A responsive Nike storefront focused on seamless navigation, dynamic features and optimized performance for an engaging shopping experience.',
    code: 'https://github.com/Manoharreddi2/Projectt-Nike',
    tech: ['HTML', 'CSS'],
  },
];
