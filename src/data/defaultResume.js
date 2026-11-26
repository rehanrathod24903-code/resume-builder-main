export const defaultResume = {
  personal: {
    fullName: 'Rehan Rathod',
    jobTitle: 'Full-Stack Developer | React.js · TypeScript · AI-Assisted Development',
    email: 'rehanrathod24903@gmail.com',
    phone: '+91 8200408353',
    location: 'Vadodara, Gujarat (Remote-ready)',
    linkedin: 'rehan-rathod',
    github: 'rehanrathod24903-code',
    website: 'portfolio-bice-six-37.vercel.app',
  },
  summary:
    'BCA student who builds and ships web apps quickly using AI-assisted workflows, with close attention to how the UI looks and feels. Deployed 5 React + TypeScript/JavaScript projects, interned as a Web Development Intern at 3Skill, and completed JPMorgan Software Engineering and Deloitte Data Analytics simulations. Looking for a remote full-stack internship where I can ship real product work.',
  skills: [
    { category: 'Frontend & Design', items: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Framer Motion', 'HTML5/CSS3'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Drizzle ORM'] },
    { category: 'AI & Automation', items: ['AI-assisted development', 'n8n workflow automation'] },
    { category: 'Tools', items: ['Git', 'GitHub', 'Vite', 'Vercel (CI/CD)', 'Postman', 'VS Code'] },
  ],
  experience: [
    {
      id: 1,
      company: '3Skill',
      role: 'Web Development Intern',
      startDate: 'Jul 2026',
      endDate: 'Sep 2026',
      location: 'Remote',
      responsibilities: [
        'Built responsive frontend interfaces with React.js, TypeScript, and Tailwind CSS on project-based tasks',
        'Completed the 2-month program and received a completion certificate (ID-INTERN262859)',
      ],
    },
  ],
  projects: [
    {
      id: 1,
      name: 'Campus Connect Platform',
      description:
        'Full-stack campus events app with RSVP and waitlists, QR check-ins, Leaflet map view, and attendance analytics.',
      tags: ['React', 'TypeScript', 'Express', 'Drizzle ORM', 'Tailwind'],
      link: 'campusconnect-main-alpha.vercel.app',
    },
    {
      id: 2,
      name: 'Resume Builder',
      description:
        'Live A4 preview, one-click PDF export, dark/light mode, and localStorage auto-save.',
      tags: ['React', 'TypeScript', 'Vite', 'CSS'],
      link: 'resume-builder-main-iota.vercel.app',
    },
    {
      id: 3,
      name: 'GitHub Profile Finder',
      description:
        'Searches any GitHub user and shows repos, stars, and activity with type-safe API handling.',
      tags: ['React', 'TypeScript', 'GitHub REST API'],
      link: 'github-profile-finder-main-gamma.vercel.app',
    },
    {
      id: 4,
      name: 'Weather App',
      description:
        'Real-time weather tracking app with dynamic weather icons, city search, temperature toggle, and 5-day forecast.',
      tags: ['React', 'JavaScript', 'Vite', 'Weather API'],
      link: 'weather-main-ten.vercel.app',
    },
    {
      id: 5,
      name: 'Personal Portfolio',
      description:
        'Dark-themed, fully responsive portfolio with scroll animations; auto-deployed from GitHub to Vercel.',
      tags: ['React', 'Tailwind CSS', 'Framer Motion'],
      link: 'portfolio-bice-six-37.vercel.app',
    },
  ],
  education: [
    {
      id: 1,
      institution: 'ITM (SLS) Baroda University',
      degree: 'Bachelor of Computer Applications (BCA)',
      year: '2024 – 2027 (Expected)',
      grade: 'Vadodara, Gujarat',
    },
  ],
};
