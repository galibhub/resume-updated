
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveLink?: string;
  githubLink?: string;
  detailedDescription?: string;
  challenges?: string[];
  futureImprovements?: string[];
}

export const projects: Project[] = [
  {
    id: "e-tutor",
    title: "E-Tutor Platform",
    description: "Online tuition management with Student, Tutor, and Admin dashboards and payment integration.",
    image: "/images/etution.png",
    techStack: ["MERN Stack", "Firebase", "Stripe", "Tailwind CSS"],
    liveLink: "https://etutionbd.netlify.app/",
    githubLink: "https://github.com/galibhub/e-tuitor-client",
    detailedDescription: "A comprehensive platform connecting students with tutors. Users can book sessions, manage schedules, and process payments securely.",
    challenges: [
      "Implementing real-time scheduling conflicts resolution.",
      "Securely handling payment processing with Stripe.",
      "Managing complex role-based access control (RBAC)."
    ],
    futureImprovements: [
      "Add video calling integration.",
      "Implement AI-based tutor matching."
    ]
  },
  {
    id: "export-import",
    title: "Export-Import Hub",
    description: "Client-side application for managing complex export-import workflows and admin panels.",
    image: "/images/export-import.png",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Role-based Auth"],
    liveLink: "https://export-import-hub.netlify.app/",
    githubLink: "https://github.com/galibhub/export-import-client",
    detailedDescription: "A centralized hub for tracking shipments, managing documentation, and coordinating between various stakeholders in the export-import business.",
    challenges: [
      "Handling large datasets of shipment logs.",
      "Creating intuitive dashboards for different user roles."
    ],
    futureImprovements: [
      "Real-time shipment tracking integration.",
      "Automated document generation."
    ]
  },
  {
    id: "hero-app",
    title: "Hero App",
    description: "Interactive frontend project demonstrating core web concepts and clean DOM manipulation.",
    image: "/images/hero-app.png",
    techStack: ["JavaScript", "HTML", "CSS", "DOM Manipulation"],
    liveLink: "https://hero-app-galib.netlify.app/",
    githubLink: "https://github.com/galibhub/hero-app",
    detailedDescription: "A showcase of raw frontend skills, implementing interactive features without heavy frameworks.",
    challenges: [
      "Ensuring cross-browser compatibility with vanilla JS.",
      "Optimizing DOM updates for performance."
    ],
    futureImprovements: [
      "Refactor into React component structure.",
      "Add more interactive mini-games."
    ]
  }
];

export const skills = {
    frontend: [
        { name: "React.js", level: 85, icon: "SiReact" },
        { name: "Next.js", level: 75, icon: "SiNextdotjs" },
        { name: "Redux", level: 70, icon: "SiRedux" },
        { name: "Tailwind CSS", level: 90, icon: "SiTailwindcss" },
        { name: "JavaScript (ES6+)", level: 80, icon: "SiJavascript" },
        { name: "HTML5", level: 95, icon: "SiHtml5" },
        { name: "CSS3", level: 90, icon: "SiCss3" },
    ],
    backend: [
        { name: "Node.js", level: 70, icon: "SiNodedotjs" },
        { name: "Express.js", level: 75, icon: "SiExpress" },
        { name: "MongoDB", level: 70, icon: "SiMongodb" },
        { name: "Firebase", level: 65, icon: "SiFirebase" },
    ],
    tools: [
        { name: "Git", level: 85, icon: "SiGit" },
        { name: "VS Code", level: 95, icon: "VscCode" },
        { name: "Postman", level: 80, icon: "SiPostman" },
    ]
};

export const experience = [
    {
        id: 1,
        role: "MERN Stack Developer (Academic Projects)",
        company: "Daffodil International University",
        duration: "2023 - Present",
        description: "Built multiple full-stack applications including E-Tutor and Export-Import Hub. Managed end-to-end development from database schema design to frontend deployment."
    },
    {
        id: 2,
        role: "Competitive Programmer",
        company: "DIU Computer Programming Club",
        duration: "2022 - Present",
        description: "Active participant in algorithmic contests. Finalist in University Contest (Top 100). Focus on C++, STL, and Problem Solving."
    }
];

export const education = [
    {
        id: 1,
        degree: "B.Sc. in Computer Science and Engineering",
        institution: "Daffodil International University",
        details: "Focus on Data Structures, Algorithms, and Web Engineering.",
        duration: "Present"
    }
];
