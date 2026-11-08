/**
 * Centralized Profile & Portfolio Data Configuration for Intzar Ali
 * Keep all personal information, links, and content here for easy modification.
 */

export const personalInfo = {
  name: "Intzar Ali",
  role: "BCA Student • MERN Stack Developer • Web Developer",
  subRole: "Aspiring Full Stack / MERN Stack Developer",
  tagline: "Building Modern Web Experiences That Actually Work.",
  heroBio:
    "I'm Intzar Ali, a BCA student and aspiring Full Stack Developer passionate about building modern, responsive and user-friendly web applications.",
  email: "aliintzar8896@gmail.com",
  phone: "+91 9368121012",
  enrollmentNo: "TCA2468220",
  currentSemester: "5th Semester",
  section: "Section E",
  university: "Teerthankar Mahaveer University, Moradabad",
  admissionYear: "2024",
  degree: "BCA – Full Stack",
  bio: "I'm a BCA student passionate about web development, modern technologies and building useful digital experiences. Continuously improving my skills and turning ideas into real-world projects.",
  aboutDetailed:
    "I'm Intzar Ali, currently pursuing my Bachelor of Computer Applications (BCA). I am focused on becoming a professional Full Stack / MERN Stack Developer. I enjoy creating responsive websites, solving problems and turning ideas into practical digital products.",
  vision:
    "My goal is to become a skilled Full Stack Developer, build impactful digital products and continuously grow with modern technologies.",
  resumeUrl: "#contact",
};

export const socialLinks = {
  github: "https://github.com/aliintzar8896-pixel",
  linkedin: "https://www.linkedin.com/in/intzar-ali-8b7b462b7/",
  instagram: "https://www.instagram.com/intzar_x",
  email: "mailto:aliintzar8896@gmail.com",
  phone: "tel:+919368121012",
};

export const statistics = [
  { value: "2020", label: "High School Milestone", suffix: "" },
  { value: "2022", label: "Intermediate Milestone", suffix: "" },
  { value: "2024", label: "BCA Journey Began", suffix: "" },
  { value: "5", label: "Current Semester", suffix: "th" },
  { value: "78.3", label: "Aggregate / CGPA", suffix: "%" },
];

export const academicPerformance = {
  cgpa: "78.3%",
  semesters: [
    { sem: "Sem 1", gpa: "7.57", status: "Completed" },
    { sem: "Sem 2", gpa: "6.95", status: "Completed" },
    { sem: "Sem 3", gpa: "8.30", status: "High Distinction" },
    { sem: "Sem 4", gpa: "8.48", status: "Peak Academic Record" },
  ],
};

export const techSetup = {
  laptop: "HP Laptop",
  processor: "AMD Ryzen 5 PRO 3500U",
  ram: "8GB DDR4 RAM",
  storage: "256GB NVMe SSD",
  os: "Windows 11 Home",
};

export const careerGoals = [
  "MERN Stack Developer",
  "Full Stack Web Developer",
  "Delhi NCR / Noida Tech Roles",
  "TMU CRC Placements",
  "Freelance Developer",
  "Build Impactful Digital Products",
];

export const interestsList = [
  { title: "Music", desc: "Focus beats, Lo-Fi & uplifting soundtracks while coding", icon: "Music" },
  { title: "Travelling", desc: "Exploring new places, perspectives & outdoor adventures", icon: "Compass" },
  { title: "Self Growth", desc: "Continuous discipline, fitness & personal development", icon: "TrendingUp" },
];

export const educationTimeline = [
  {
    year: "2020",
    title: "High School Examination",
    institution: "DSM Inter College, Bhainsora",
    grade: "73.67%",
    status: "Completed",
    description:
      "Built a solid academic foundation in science and mathematics, sparking an early interest in computing and technology.",
    highlight: "Scored 73.67% with academic excellence",
    color: "from-blue-500 to-cyan-400",
  },
  {
    year: "2022",
    title: "Intermediate (10+2)",
    institution: "M.M.S.S.V.M. Inter College, Madhan, Sambhal",
    grade: "79.20%",
    status: "Completed",
    description:
      "Deepened quantitative and analytical reasoning skills while preparing for higher education in Computer Applications.",
    highlight: "Achieved 79.20% distinction",
    color: "from-cyan-400 to-emerald-400",
  },
  {
    year: "2024",
    title: "BCA – Full Stack Specialization",
    institution: "Teerthankar Mahaveer University, Moradabad",
    grade: "5th Sem, Sec E",
    status: "In Progress (Active)",
    description:
      "Intensive training in Full Stack Software Development, modern web architectures, MERN stack, data structures, and database management.",
    highlight: "Enrollment No: TCA2468220 | Current: 5th Sem (Section E) | Expected: 2027",
    color: "from-purple-500 to-pink-500",
  },
  {
    year: "Present & Future",
    title: "Full Stack & Web Innovation",
    institution: "Continuous Evolution & Real-World Projects",
    grade: "Active Developer",
    status: "Forward Vision",
    description:
      "Designing end-to-end applications, solving real-world problems, and gearing up for impactful industry roles as a professional developer.",
    highlight: "Building scalable web platforms & modern UI architectures",
    color: "from-pink-500 to-amber-400",
  },
];

export const skillsData = [
  {
    category: "Frontend",
    description: "Designing responsive, animated, and accessible user interfaces",
    skills: [
      { name: "HTML5", icon: "Layout", level: "Intermediate" },
      { name: "CSS3", icon: "Palette", level: "Intermediate" },
      { name: "JavaScript", icon: "FileCode2", level: "Intermediate" },
      { name: "React.js", icon: "Code2", level: "Intermediate" },
    ],
  },
  {
    category: "Backend",
    description: "Building robust REST APIs and scalable server architectures",
    skills: [
      { name: "Node.js", icon: "Server", level: "Beginner – Currently Learning" },
      { name: "Express.js", icon: "Cpu", level: "Beginner – Currently Learning" },
    ],
  },
  {
    category: "Database",
    description: "Organizing and querying structured & NoSQL data",
    skills: [
      { name: "MongoDB", icon: "Database", level: "Beginner – Currently Learning" },
      { name: "SQL", icon: "Table2", level: "Beginner" },
    ],
  },
  {
    category: "Tools",
    description: "Modern developer workflow, version control, and collaboration",
    skills: [
      { name: "Git & GitHub", icon: "GitBranch", level: "Intermediate" },
      { name: "VS Code", icon: "Terminal", level: "Intermediate" },
      { name: "REST APIs", icon: "Network", level: "Currently Learning" },
      { name: "Vite", icon: "Zap", level: "Beginner" },
    ],
  },
];

export const projectsData = [
  {
    id: "motor-doctor",
    title: "Motor Doctor",
    subtitle: "Full Stack Web Application",
    badge: "Featured Full Stack Project",
    category: "Vehicle Assistance Platform",
    description:
      "Motor Doctor is a vehicle assistance platform designed to help users get support when their vehicle breaks down. The platform provides a structured way for users to submit vehicle-related problems and request assistance.",
    highlights: [
      "User-friendly interface for submitting vehicle breakdown requests",
      "Structured assistance request management system",
      "Decoupled React frontend with Node.js + Express backend",
      "MongoDB database for request and user data storage",
    ],
    techStack: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "REST API"],
    githubUrl: "https://github.com/sadikali67011-art/Motor-doctor",
    liveDemoUrl: null, // No live demo yet
    image: "/src/assets/motor-doctor/Screenshot 2026-09-15 225336.png",
    diagrams: [
      "/src/assets/motor-doctor/arch_diagram_motor_doctor.png",
      "/src/assets/motor-doctor/dfd_diagram_motor_doctor.png",
    ],
  },
  {
    id: "job-portal",
    title: "Job Portal",
    subtitle: "Student & Employee Recruitment Management System",
    badge: "Full Stack Project",
    category: "Career & Recruitment Platform",
    description:
      "A recruitment and job management platform connecting students, employees and organizations through a modern web interface. Empowers candidates to discover vacancies and recruiters to manage applicants seamlessly.",
    highlights: [
      "Role-based access for job seekers and recruiters",
      "Dynamic job search with filtering capabilities",
      "Resume submission and application tracking",
      "Clean responsive UI with RESTful backend",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST API"],
    githubUrl: "https://github.com/aliintzar8896-pixel",
    liveDemoUrl: null, // Coming Soon
    image: "/src/assets/job-portal/job-portal-preview.svg",
    diagrams: [],
  },
  {
    id: "ms-medical",
    title: "M S Medical Store",
    subtitle: "Medical Store Management / E-Commerce Concept",
    badge: "Web Project",
    category: "E-Commerce & Management System",
    description:
      "A medical store management and e-commerce concept application that helps manage inventory, products, and sales in a digital format. Designed to simplify medical store operations with a modern web interface.",
    highlights: [
      "Product catalog and inventory management",
      "E-commerce concept with order management",
      "Clean and accessible user interface",
      "Responsive design for all devices",
    ],
    techStack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/aliintzar8896-pixel",
    liveDemoUrl: null, // Coming Soon
    image: null,
    diagrams: [],
  },
];

export const journeyData = [
  {
    year: "2020",
    title: "High School",
    subtitle: "Academic Foundation",
    description: "Completed High School with 73.67% and discovered interest in technology and computers.",
    icon: "GraduationCap",
    color: "cyan",
    status: "Completed",
  },
  {
    year: "2022",
    title: "Intermediate (10+2)",
    subtitle: "Academic Excellence",
    description: "Completed Intermediate with 79.20% — deepened analytical thinking and problem-solving skills.",
    icon: "BookOpen",
    color: "blue",
    status: "Completed",
  },
  {
    year: "2024",
    title: "BCA – Currently Pursuing",
    subtitle: "Teerthankar Mahaveer University",
    description: "Enrolled in BCA Full Stack at TMU. Started learning web development seriously from ground up.",
    icon: "School",
    color: "purple",
    status: "In Progress",
  },
  {
    year: "2024–2025",
    title: "Web Development",
    subtitle: "HTML, CSS, JavaScript, React",
    description: "Learned frontend development — built responsive layouts, components, and interactive UIs.",
    icon: "Code2",
    color: "cyan",
    status: "In Progress",
  },
  {
    year: "2025",
    title: "MERN Stack Learning",
    subtitle: "Node.js, Express.js, MongoDB",
    description: "Started learning backend development with Node.js & Express. Built REST APIs and connected MongoDB.",
    icon: "Server",
    color: "emerald",
    status: "In Progress",
  },
  {
    year: "2025–2026",
    title: "Project Development",
    subtitle: "Motor Doctor & Job Portal",
    description: "Built real-world full stack projects — Motor Doctor vehicle assistance platform and Job Portal.",
    icon: "Layers",
    color: "pink",
    status: "Completed",
  },
  {
    year: "2025–2026",
    title: "Git & GitHub",
    subtitle: "Version Control & Collaboration",
    description: "Adopted Git workflows for project version control, branching, and open source contribution.",
    icon: "GitBranch",
    color: "amber",
    status: "In Progress",
  },
  {
    year: "2026",
    title: "API Development",
    subtitle: "REST API Architecture",
    description: "Designing and building RESTful APIs with proper endpoint structure and JSON data contracts.",
    icon: "Network",
    color: "purple",
    status: "In Progress",
  },
];

export const servicesData = [
  {
    title: "Web Development",
    description:
      "Building complete websites from scratch using modern technologies and clean, maintainable code.",
    icon: "Globe",
    color: "cyan",
  },
  {
    title: "Responsive Website Development",
    description:
      "Ensuring websites work beautifully across all devices — mobile, tablet, and desktop.",
    icon: "Monitor",
    color: "blue",
  },
  {
    title: "Frontend Development",
    description:
      "Creating engaging user interfaces with React.js, clean HTML/CSS, and smooth animations.",
    icon: "Layout",
    color: "purple",
  },
  {
    title: "Full Stack Development",
    description:
      "Developing both frontend and backend components using the MERN stack architecture.",
    icon: "Layers",
    color: "emerald",
  },
  {
    title: "UI Implementation",
    description:
      "Turning designs and ideas into pixel-perfect, interactive, and accessible web interfaces.",
    icon: "Palette",
    color: "pink",
  },
  {
    title: "Website Maintenance",
    description:
      "Updating, improving, and maintaining existing websites to keep them modern and functional.",
    icon: "Settings",
    color: "amber",
  },
];

export const whyMeData = [
  {
    title: "Problem Solver",
    description:
      "I approach challenges with a structured, logical mindset — breaking complex problems into manageable solutions.",
    icon: "Lightbulb",
    color: "cyan",
  },
  {
    title: "Clean & Responsive Design",
    description:
      "Every project I build is crafted with clean code, responsive layouts, and user-centric design principles.",
    icon: "Sparkles",
    color: "purple",
  },
  {
    title: "Continuous Learner",
    description:
      "I'm always learning, growing and adapting to new technologies, frameworks and industry best practices.",
    icon: "TrendingUp",
    color: "emerald",
  },
  {
    title: "Team Player",
    description:
      "I collaborate effectively, communicate clearly and contribute positively to team environments and projects.",
    icon: "Users",
    color: "pink",
  },
];

export const videoChapters = [
  {
    id: 1,
    title: "Hi, I'm Intzar Ali",
    subtitle: "BCA Student | Web Developer | MERN Stack",
    tag: "Scene 01 / Introduction",
    caption: "Welcome to my portfolio! I am a passionate developer creating modern digital solutions.",
    highlight: "MERN Stack • Full Stack Engineering",
    duration: 6,
  },
  {
    id: 2,
    title: "My Educational Journey",
    subtitle: "2020 High School (73.67%) → 2022 Intermediate (79.20%) → 2024 TMU Admission",
    tag: "Scene 02 / Foundations",
    caption: "Tracing my academic roots from school distinction to college computer science.",
    highlight: "Teerthankar Mahaveer University (TMU)",
    duration: 6,
  },
  {
    id: 3,
    title: "Current Status",
    subtitle: "BCA 5th Semester • Section E • Enr. TCA2468220",
    tag: "Scene 03 / Campus Life",
    caption: "Active full stack scholar at TMU Moradabad, sharpening core software fundamentals.",
    highlight: "BCA Full Stack Specialization",
    duration: 5,
  },
  {
    id: 4,
    title: "Academic Performance",
    subtitle: "Sem 1: 7.57 | Sem 2: 6.95 | Sem 3: 8.30 | Sem 4: 8.48 → 78.3% Aggregate",
    tag: "Scene 04 / Consistency",
    caption: "Demonstrated academic growth with peak 8.48 GPA in advanced semesters.",
    highlight: "78.3% CGPA / High Distinction",
    duration: 6,
  },
  {
    id: 5,
    title: "Technical Skills",
    subtitle: "HTML5, CSS3, JavaScript, React, Node.js, Express, MongoDB, Git",
    tag: "Scene 05 / Tech Arsenal",
    caption: "Hands-on expertise spanning frontend UI design, backend APIs, and database modeling.",
    highlight: "Full MERN Ecosystem & Database Design",
    duration: 6,
  },
  {
    id: 6,
    title: "Flagship Project: Motor Doctor",
    subtitle: "Vehicle Assistance Platform",
    tag: "Scene 06 / Featured Project",
    caption: "A vehicle assistance platform helping users submit problems and get support.",
    highlight: "React • Express • Node • MongoDB",
    duration: 7,
  },
  {
    id: 7,
    title: "Other Projects",
    subtitle: "Job Portal • M S Medical Store",
    tag: "Scene 07 / Innovation",
    caption: "Diversified project portfolio solving real recruitment and management challenges.",
    highlight: "Multiple Full Stack Applications",
    duration: 6,
  },
  {
    id: 8,
    title: "Career Goals & Vision",
    subtitle: "MERN Developer • Delhi NCR/Noida Roles • TMU Placements",
    tag: "Scene 08 / Ambition",
    caption: "Aiming for high-impact software engineering roles and building impactful digital products.",
    highlight: "Full Stack Developer • Internship Ready",
    duration: 6,
  },
  {
    id: 9,
    title: "Connect With Me",
    subtitle: "GitHub • LinkedIn • Email",
    tag: "Scene 09 / Network",
    caption: "Let's build something great together! Open to internships and collaborative projects.",
    highlight: "aliintzar8896@gmail.com",
    duration: 5,
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];
