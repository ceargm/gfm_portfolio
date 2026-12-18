export const portfolioData = {
  name: 'Grace Faith Musa',
  initials: 'GFM',
  role: 'Information Technology Student',
  portrait: '/images/grace-portrait.png',
  location: 'Odiongan, Romblon, Philippines',
  email: 'gracefaithmusa1022@gmail.com',
  github: 'https://github.com/ceargm',
  linkedin: 'https://www.linkedin.com/in/ceargm/',
  resumePdf: '/resume/grace-faith-musa-cv.pdf',
  instagram: 'https://www.instagram.com/ceargm/',
  facebook: 'https://www.facebook.com/ceargm',
  currentStatus: 'Open to OJT opportunities (January 2027) and freelance projects.',
  currentWork: {
    name: 'BH Management System',
    description: 'Developing a boarding house management system to organize tenant records, payments, utilities, and daily operations. Building with React, Django REST Framework, and PostgreSQL while using AI-assisted tools throughout the development process.',
    status: 'In progress',
  },

  introduction:
    'I am a fourth-year Information Technology student who enjoys exploring technology, learning new things, and finding practical ways to solve problems. I am interested in web development, IT support, and how technology can be used to create useful solutions.',


  skills: {
    'Programming & Web Development': [
      'JavaScript',
      'Python',
      'PHP',
      'Java',
      'SQL',
      'HTML',
      'CSS',
    ],
    'Frameworks & Libraries': [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'Django REST Framework',
      'Laravel'
    ],
    'Databases': [
      'MySQL',
      'PostgreSQL',
      'Firebase'
    ],
    'Development Tools & Platforms': [
      'Visual Studio Code',
      'Git & GitHub',
      'Vercel',
      'Figma',
      'Canva',
      'Microsoft Office',
      'Google Workspace'
    ],
    'AI-Assisted Development Tools': [
      'ChatGPT',
      'Claude',
      'GitHub Copilot',
      'Gemini',
      'Roo Code',
      'AI-Assisted Coding',
      'Debugging & Research'
    ],
    'IT Support & Troubleshooting': [
      'IT Support',
      'Computer Troubleshooting',
      'Hardware & Software Support',
    ],
    'Design & Systems Practice': [
      'System Analysis',
      'UI/UX Design',
      'Prototyping',
      'System Documentation',
      'System Testing'
    ],
  },


  projects: [
    {
      id: 'bh-management',
      name: 'BH Management System',
      fullName: 'Boarding House Management System',
      role: 'Personal Project / Developer',
      category: 'Personal project',
      year: '2026',
      description: 'A personal project focused on developing a management system for the boarding houses I handle. The system aims to organize tenant records, payments, utility tracking, and other daily operations through a centralized platform.',
      problem: 'Daily tenant records, payments, and utility tracking need a centralized way to stay organized.',
      features: ['Tenant records', 'Payment tracking', 'Utility tracking'],
      contributions: [
        'Identified daily management tasks that could be improved through a centralized system.',
        'Planned system features and workflows based on actual management needs.',
        'Worked on frontend development and backend integration.',
        'Used AI-assisted tools for coding support, debugging, and technical research.'
      ],
      technologies: ['React', 'Vite', 'Django REST Framework', 'PostgreSQL'],
      visual: 'housing',
      note: 'Personal project — currently in development.',
      status: 'In progress',
      recent: true,
      images: ["/images/projects/bhm.png", "/images/projects/bhm03.png"],
      links: { liveDemo: '', sourceCode: '', setupGuide: '' },
    },
    {
      id: 'rsu-reqs',
      name: 'RSU REQS',
      fullName: 'Registrar Electronic Queuing System',
      role: 'Frontend Development & UI/UX Design',
      category: 'Academic capstone',
      year: '2025',
      description:
        'A web-based queuing system designed to help organize and manage transactions at the university Registrar\'s Office. Contributed to the interface design and frontend development, focusing on usability and the overall user experience.',
      problem: 'Registrar transactions benefit from a clear, organized queuing workflow.',
      features: ['Electronic queuing for Registrar’s Office transactions'],
      contributions: [
        'Created interface prototypes using Figma.',
        'Developed client-side interfaces through frontend coding.',
        'Collaborated with a teammate responsible for integrating the client-side and admin-side components.',
        'Participated in system testing and feature refinement.',
      ],
      technologies: ['Figma', 'HTML', 'CSS', 'JavaScript'],
      visual: 'queue',
      note: 'Academic capstone project',
      images: [],
      links: {
        liveDemo: '',
        sourceCode: 'https://github.com/ceargm/rsureqs',
        setupGuide: '',
      },
    },
    {
      id: 'rsu-vpass',
      name: 'RSU VPASS',
      fullName: 'Vehicle Registration and Pass Management System',
      role: 'Project Proposal, Requirements & Collaboration',
      category: 'Academic project',
      year: '2026',
      description:
        'A collaborative project for a vehicle registration and pass management system at Romblon State University. I proposed the system concept to the developer and worked with them to keep the planned system aligned with the required workflows, structure, and features.',
      problem: 'Romblon State University needs an organized workflow for vehicle registration and pass management.',
      features: ['Vehicle registration', 'Pass management'],
      contributions: [
        'Proposed the vehicle registration and pass management system to the developer as a project idea.',
        'Prepared the project papers and requirements.',
        'Collaborated with the developer to check that the system aligned with the required workflows, structures, and features.',
        'Reviewed system materials and helped identify revisions against the requirements.',
      ],
      technologies: ['System Analysis', 'Figma', 'System Documentation'],
      visual: 'vehicle',
      note: 'Collaborative project; system implementation was carried out with the developer.',
      recent: true,
      images: ["/images/projects/rsu-vpass.png"],
      links: {
        liveDemo: '',
        sourceCode: 'https://github.com/VanzEdward/rsu-vpass',
        setupGuide: '',
      },
    },
    // {
    //   id: 'campus-resource-hub',
    //   name: 'Campus Resource Hub',
    //   fullName: 'Student Services Information Hub',
    //   role: 'Sample concept',
    //   year: 'Sample',
    //   description: 'A sample concept for organizing campus services and student resource information in one place.',
    //   contributions: ['Sample concept only. Replace this entry with a real project before publishing.'],
    //   technologies: [],
    //   visual: 'resource',
    //   note: 'Sample concept placeholder — not a completed project.',
    //   isSample: true,
    //   images: [],
    //   links: { liveDemo: '', sourceCode: '', setupGuide: '' },
    // },
  ],
  education: [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'Romblon State University – Main Campus',
      location: 'Odiongan, Romblon',
      period: '2023 – Present',
    },
    {
      degree: 'Bachelor of Science in Information Systems',
      school: 'Clarendon College',
      location: 'Roxas, Oriental Mindoro',
      period: '2021 – 2023',
    },
  ],
  certifications: [
    { id: 'git', name: 'Git Training Completion', provider: 'SimpleLearn SkillUp', year: '2025', image: '/images/certifications/git.png' },
    { id: 'python-essentials', name: '40-hour Python Essentials Course 1', provider: 'DICT MIMAROPA', year: '2024', image: '/images/certifications/python-essentials.png' },
    { id: 'codechum', name: 'National Programming Challenge', provider: 'CodeChum', year: '2024', image: '/images/certifications/codechum.png' },
    { id: 'networking', name: 'Networking Basics Course Completion', provider: 'CISCO', year: '2024', image: '/images/certifications/networking.png' },
    { id: 'startup', name: 'Regional Startup Writeshop', provider: 'DICT MIMAROPA', year: '2023', image: '/images/certifications/startup.png' },
    { id: 'canva', name: '3-hour Training Basic Graphic Design Using CANVA', provider: 'DICT MIMAROPA', year: '2022', image: '/images/certifications/canva.png' },


  ],
  // activities: [
  //   { role: 'Vice President for Internal Affairs', organization: 'Junior Information Technology Society', period: '2024 – 2025' },
  // ],
}
