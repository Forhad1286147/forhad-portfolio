export type ProjectCategory = 'All' | 'Angular & .NET' | 'React & .NET' | 'Flutter Apps' | 'Backend & APIs';

export interface CvItem {
  title: string;
  subtitle: string;
  badge: string;
  file: string;
  filename: string;
  description: string;
  primary?: boolean;
}

export interface SkillItem {
  name: string;
  icon?: string;
}

export interface SkillGroup {
  category: string;
  icon: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  secondaryCategories?: Exclude<ProjectCategory, 'All'>[];
  tech: string[];
  summary: string;
  highlights: string[];
  role: string;
  year: string;
  gradient: string;
}

export interface TimelineItem {
  title: string;
  org: string;
  period: string;
  type: 'Work' | 'Training' | 'Education';
  details: string[];
}

export const PROFILE = {
  name: 'Md. Forhad Hossain',
  initials: 'FH',
  headline: 'Flutter & Mobile App Developer',
  roles: [
    { name: 'Flutter App Developer', icon: 'devicon-flutter-plain colored' },
    { name: '.NET 10 & ASP.NET Core', icon: 'devicon-dotnetcore-plain colored' },
    { name: 'Angular 21 Developer', icon: 'devicon-angular-plain colored' },
    { name: 'React 19 Developer', icon: 'devicon-react-original colored' },
  ],
  bio: 'Results-focused Flutter & Mobile App Developer currently working at Banglar Alo IT, building cross-platform Android & iOS apps alongside scalable ASP.NET Core / .NET 10 APIs, Angular 21 & React 19 web apps, backed by SQL Server and PostgreSQL.',
  location: '31/1 Purana Paltan, Dhaka-1000, Bangladesh',
  phone: '+880 1747 944528',
  email: 'forhad121398@gmail.com',
  linkedin: 'https://linkedin.com/in/forhad-hossain-b56620343',
  github: 'https://github.com/Forhad1286147',
  codeforces: 'https://codeforces.com/profile/M_King',
  codeforcesHandle: 'M_King',
  photo: 'assets/forhad-photo.jpg',
  availability: 'Open to Software Developer Roles',
};

export const STATS = [
  { value: '1+', label: 'Years Experience' },
  { value: '10+', label: 'Real-World Projects' },
  { value: '4', label: 'Role Specializations' },
  { value: '1,148h', label: 'IsDB (788h) + NSDA (360h)' },
];

export const CV_DOWNLOADS: CvItem[] = [
  {
    title: 'Flutter App Developer',
    subtitle: 'Mobile App Developer CV',
    badge: 'Primary • Flutter',
    file: '/assets/cv/Md_Forhad_Hossain_Flutter_App_Developer_CV.pdf',
    filename: 'Md_Forhad_Hossain_Flutter_App_Developer_CV.pdf',
    description: 'Android & iOS apps, Provider, Firebase OTP, bKash/Nagad/COD & Play Store releases.',
    primary: true,
  },
  {
    title: '.NET & Angular 21',
    subtitle: 'Full-Stack Web Developer CV',
    badge: 'Angular 21',
    file: '/assets/cv/Md_Forhad_Hossain_DotNet_Angular21_Developer_CV.pdf',
    filename: 'Md_Forhad_Hossain_DotNet_Angular21_Developer_CV.pdf',
    description: 'ASP.NET Core / .NET 10, Angular 21, TypeScript, SignalR, SQL Server & PostgreSQL.',
  },
  {
    title: '.NET & React 19',
    subtitle: 'Full-Stack Web Developer CV',
    badge: 'React 19',
    file: '/assets/cv/Md_Forhad_Hossain_DotNet_React19_Developer_CV.pdf',
    filename: 'Md_Forhad_Hossain_DotNet_React19_Developer_CV.pdf',
    description: 'ASP.NET Core Web API, React 19, Vite 8, TypeScript, Clean Architecture & EF Core.',
  },
  {
    title: '.NET Backend Developer',
    subtitle: 'Backend & API Engineer CV',
    badge: 'Backend',
    file: '/assets/cv/Md_Forhad_Hossain_DotNet_Backend_Developer_CV.pdf',
    filename: 'Md_Forhad_Hossain_DotNet_Backend_Developer_CV.pdf',
    description: 'C#, Clean Architecture, REST APIs, SQL Server, PostgreSQL, Dapper, JWT & Docker.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Backend & APIs',
    icon: 'devicon-dotnetcore-plain colored',
    items: [
      { name: 'C#', icon: 'devicon-csharp-plain colored' },
      { name: 'ASP.NET Core', icon: 'devicon-dotnetcore-plain colored' },
      { name: '.NET 10 / 8', icon: 'devicon-dot-net-plain-wordmark colored' },
      { name: 'RESTful Web API' },
      { name: 'ASP.NET MVC', icon: 'devicon-dotnetcore-plain colored' },
      { name: 'SignalR' },
      { name: 'Background Services' },
      { name: 'Blazor', icon: 'devicon-blazor-original colored' },
    ],
  },
  {
    category: 'Frontend Web',
    icon: 'devicon-angular-plain colored',
    items: [
      { name: 'Angular 21', icon: 'devicon-angular-plain colored' },
      { name: 'React 19', icon: 'devicon-react-original colored' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
      { name: 'JavaScript (ES6+)', icon: 'devicon-javascript-plain colored' },
      { name: 'Vite 8', icon: 'devicon-vitejs-plain colored' },
      { name: 'RxJS & Signals', icon: 'devicon-rxjs-plain colored' },
      { name: 'HTML5 / CSS3', icon: 'devicon-html5-plain colored' },
      { name: 'Bootstrap', icon: 'devicon-bootstrap-plain colored' },
    ],
  },
  {
    category: 'Mobile Development',
    icon: 'devicon-flutter-plain colored',
    items: [
      { name: 'Flutter 3.47+', icon: 'devicon-flutter-plain colored' },
      { name: 'Dart', icon: 'devicon-dart-plain colored' },
      { name: 'Provider' },
      { name: 'Firebase OTP', icon: 'devicon-firebase-plain colored' },
      { name: 'REST Integration' },
      { name: 'Material UI', icon: 'devicon-materialui-plain colored' },
      { name: 'APK & Play Store Release', icon: 'devicon-android-plain colored' },
    ],
  },
  {
    category: 'Databases & ORM',
    icon: 'devicon-postgresql-plain colored',
    items: [
      { name: 'SQL Server', icon: 'devicon-microsoftsqlserver-plain colored' },
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
      { name: 'Entity Framework Core', icon: 'devicon-entityframeworkcore-plain colored' },
      { name: 'Dapper' },
      { name: 'LINQ' },
      { name: 'Stored Procedures' },
      { name: 'Views & Triggers' },
      { name: 'Code-First Migrations' },
    ],
  },
  {
    category: 'Architecture & Tools',
    icon: 'devicon-docker-plain colored',
    items: [
      { name: 'Clean Architecture' },
      { name: 'SOLID Principles' },
      { name: 'Repository Pattern' },
      { name: 'JWT & RBAC' },
      { name: 'Swagger / Scalar', icon: 'devicon-swagger-plain colored' },
      { name: 'Postman', icon: 'devicon-postman-plain colored' },
      { name: 'Docker', icon: 'devicon-docker-plain colored' },
      { name: 'Git & GitHub', icon: 'devicon-git-plain colored' },
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Angular & .NET',
  'React & .NET',
  'Flutter Apps',
  'Backend & APIs',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fds',
    title: 'FDS – Farm Direct Supply',
    tagline: '3-Tier Farm-to-Doorstep E-Commerce Platform',
    category: 'Angular & .NET',
    secondaryCategories: ['Flutter Apps', 'Backend & APIs'],
    tech: ['Angular 21', '.NET 10 Web API', 'Flutter 3.47+', 'PostgreSQL', 'Firebase OTP'],
    summary: 'Complete digital platform delivering fresh beef, pond fish, and raw milk directly from farms to customers with mobile app, web admin portal, and scalable backend.',
    highlights: [
      'Angular 21 operations portal paired with layered .NET 10 Web API (Domain, Application, API) and PostgreSQL.',
      'Cross-platform Flutter app with Provider state management, delivery zones, and order tracking.',
      'Firebase mobile OTP login plus bKash, Nagad, and Cash on Delivery (COD) checkout flows.',
    ],
    role: 'Full-Stack & Mobile Developer',
    year: '2026',
    gradient: 'linear-gradient(135deg, #1b365d 0%, #2563eb 100%)',
  },
  {
    id: 'banglar-alo-erp',
    title: 'Banglar Alo ERP System',
    tagline: '4-Layer Clean Architecture Enterprise Backend',
    category: 'Backend & APIs',
    secondaryCategories: ['Angular & .NET'],
    tech: ['.NET 10', 'Clean Architecture', 'EF Core', 'JWT Bearer', 'Swagger / OpenAPI'],
    summary: 'Modular enterprise resource planning backend architected across API, Application, Domain, and Infrastructure layers for maintainability and scale.',
    highlights: [
      'Strict separation of concerns following Clean Architecture, SOLID principles, and Repository Pattern.',
      'Secured with JWT Bearer authentication, role-based access control (RBAC), and OpenAPI/Swagger documentation.',
      'Supports SQL Server and PostgreSQL with centralized dependency injection and code-first migrations.',
    ],
    role: 'Backend Architect & Developer',
    year: '2026',
    gradient: 'linear-gradient(135deg, #0f2342 0%, #3b82f6 100%)',
  },
  {
    id: 'student-portal',
    title: 'Student Assignment & Submission Portal',
    tagline: 'Modern React 19 + ASP.NET Core Academic Platform',
    category: 'React & .NET',
    secondaryCategories: ['Backend & APIs'],
    tech: ['React 19', 'Vite 8', 'TypeScript', 'ASP.NET Core Web API', 'SQL Server'],
    summary: 'Fast, component-driven web application enabling assignment creation, submission tracking, and streamlined academic management.',
    highlights: [
      'Built with React 19, Vite 8, TypeScript, and Lucide icons for crisp, responsive user experience.',
      'Connected to an ASP.NET Core Web API backend with structured SQL Server database scripts.',
      'Clean modular UI components with strong type safety and intuitive submission workflows.',
    ],
    role: 'Full-Stack Developer',
    year: '2026',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #0ea5e9 100%)',
  },
  {
    id: 'support-ticket',
    title: 'Support Ticket Management System',
    tagline: 'Real-Time Ticketing with SignalR',
    category: 'Angular & .NET',
    secondaryCategories: ['Backend & APIs'],
    tech: ['Angular', 'ASP.NET Core Web API', 'SignalR', 'SQL Server', 'RBAC'],
    summary: 'Real-time customer support ticketing system with live status notifications between support agents and end users.',
    highlights: [
      'Integrated Microsoft SignalR hubs for instant ticket updates and real-time notifications.',
      'Role-based ticket assignment, secure CRUD workflows, and responsive Angular dashboards.',
      'Structured exception handling and clean REST API contracts documented via Swagger.',
    ],
    role: 'Full-Stack Developer',
    year: '2026',
    gradient: 'linear-gradient(135deg, #1b365d 0%, #0d9488 100%)',
  },
  {
    id: 'news-apps',
    title: 'Banglar Alo News & Barishal-er Pran 2.0',
    tagline: 'Live Bangla Digital Newspaper Mobile Apps',
    category: 'Flutter Apps',
    tech: ['Flutter', 'Dart', 'REST API', 'E-Paper', 'Play Store Assets'],
    summary: 'Production Bangla news portal mobile applications with live category feeds, article detail views, e-paper browsing, and release builds.',
    highlights: [
      'Built responsive reading experience with smooth navigation, rich media, and category filtering.',
      'Prepared production Android APKs, Play Store assets, and Postman API integration collections.',
    ],
    role: 'Flutter App Developer',
    year: '2026',
    gradient: 'linear-gradient(135deg, #14532d 0%, #16a34a 100%)',
  },
  {
    id: 'banglar-alo-it',
    title: 'Banglar Alo IT & Cattle Farm Systems',
    tagline: 'Institute ERP & Dockerized Farm Management',
    category: 'Backend & APIs',
    tech: ['ASP.NET Core MVC', 'C#', 'EF Core', 'SQL Server', 'Docker'],
    summary: 'Full-featured training institute management portal and containerized cattle farm web application deployed with Docker.',
    highlights: [
      'Covered Admissions, Attendance, Batches, Exams, Certificates, Payroll, Payments, and Audit Logs.',
      'Containerized the Cattle Farm MVC application using Docker and configured Render cloud deployment.',
    ],
    role: '.NET Full-Stack Developer',
    year: '2025–2026',
    gradient: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
  },
  {
    id: 'shop-pharmacy',
    title: 'Banglar Alo Shop & Pharmacy Apps',
    tagline: 'Mobile E-Commerce & Medicine Ordering Suite',
    category: 'Flutter Apps',
    tech: ['Flutter', 'Dart', 'REST API', 'Cart & Orders', 'Android APK'],
    summary: 'Dedicated mobile shopping and online pharmacy ordering apps designed for smooth product discovery and fast checkout.',
    highlights: [
      'Implemented product cataloging, search, shopping cart, and streamlined order placement.',
      'Engineered reusable UI components for consistent experience across e-commerce and pharmacy flows.',
    ],
    role: 'Flutter App Developer',
    year: '2026',
    gradient: 'linear-gradient(135deg, #312e81 0%, #4f46e5 100%)',
  },
  {
    id: 'healthcare-apps',
    title: 'Hospital, Patient & Doctor Appointment Apps',
    tagline: 'Healthcare Workflow & Booking Applications',
    category: 'Flutter Apps',
    tech: ['Flutter', 'Dart', 'Form Validation', 'Multi-Screen UI'],
    summary: 'Suite of healthcare mobile applications supporting doctor appointment booking, patient records, and hospital workflow navigation.',
    highlights: [
      'Clean multi-screen navigation designed for patients and clinic staff.',
      'Structured scheduling and validated intake forms for reliable appointment management.',
    ],
    role: 'Flutter App Developer',
    year: '2026',
    gradient: 'linear-gradient(135deg, #0c4a6e 0%, #0284c7 100%)',
  },
  {
    id: 'student-wedding',
    title: 'Student Management & Mahmudul-er Biye Apps',
    tagline: 'Academic Sync & Bengali Event Management Apps',
    category: 'Flutter Apps',
    tech: ['Flutter', 'REST API', 'Google Apps Script', 'Google Sheets'],
    summary: 'Cross-platform student management app synced with a custom backend plus a Bengali wedding event & guest app powered by Google Sheets.',
    highlights: [
      'Connected Flutter student app to a dedicated REST backend for records and management.',
      'Leveraged Google Apps Script & Google Sheets for a zero-server event management workflow.',
    ],
    role: 'Flutter App Developer',
    year: '2025–2026',
    gradient: 'linear-gradient(135deg, #7c2d12 0%, #d97706 100%)',
  },
  {
    id: 'customer-result-apis',
    title: 'Customer Management & Student Result Portals',
    tagline: 'RESTful CRUD APIs & Angular Frontends',
    category: 'Angular & .NET',
    secondaryCategories: ['Backend & APIs'],
    tech: ['ASP.NET Core Web API', 'Angular', 'TypeScript', 'SQL Server', 'Postman'],
    summary: 'End-to-end customer management and student result platforms showcasing clean REST API design and reactive Angular UIs.',
    highlights: [
      'Implemented DTO validation, filtering, pagination, and SQL Server database scripts.',
      'Built reactive Angular forms paired with Swagger and Postman API collections.',
    ],
    role: 'Full-Stack Developer',
    year: '2025–2026',
    gradient: 'linear-gradient(135deg, #1b365d 0%, #1d4ed8 100%)',
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    title: 'Junior Software Developer (Full-Stack & App)',
    org: 'Banglar Alo IT',
    period: 'Oct 2025 – Present',
    type: 'Work',
    details: [
      'Developing and maintaining full-stack web applications, ERP modules, E-Commerce platforms, and cross-platform Flutter mobile apps using ASP.NET Core / .NET 10, Angular 21, React 19, SQL Server, and PostgreSQL.',
      'Building secure RESTful APIs with JWT authentication, role-based access control, Entity Framework Core migrations, SignalR real-time features, and payment gateway workflows.',
      'Collaborating in an Agile environment across requirements, database design, UI development, testing, and production deployment.',
    ],
  },
];

export const TRAINING: TimelineItem[] = [
  {
    title: 'Web Application Development with ASP.Net, Level-4',
    org: 'NSDA (National Skills Development Authority)',
    period: 'Feb 2026 – Jul 2026  •  360 Hours',
    type: 'Training',
    details: [
      'National Skills Certificate (BNQF Level-4, 360 hours) covering C#, OOP, ASP.NET MVC, relational databases, web design, and project work.',
    ],
  },
  {
    title: 'ASP.NET (Cross-Platform) – C#.NET',
    org: 'IsDB-BISEW / PeopleNTech',
    period: 'Oct 2024 – Aug 2025  •  788 Hours',
    type: 'Training',
    details: [
      'Comprehensive 788-hour scholarship program covering C#, ASP.NET Core, SQL Server, Entity Framework Core, Angular, and enterprise software practices.',
    ],
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    title: 'MBA, Management',
    org: 'National University',
    period: '2019',
    type: 'Education',
    details: [],
  },
  {
    title: 'BBA, Management',
    org: 'National University',
    period: '2017',
    type: 'Education',
    details: [],
  },
  {
    title: 'HSC, Business Administration',
    org: 'Abdullah Al-Mahmud Degree College',
    period: '2013',
    type: 'Education',
    details: [],
  },
  {
    title: 'SSC, Business Administration',
    org: 'K.C.R Adarsha High School',
    period: '2010',
    type: 'Education',
    details: [],
  },
];

export const REFERENCE = {
  name: 'Munshi Faysal Ahmed',
  role: 'Sr. Software Engineer',
  company: 'Tech One Global (Pvt.) Limited',
  email: 'faysal@techoneglobal.com',
  phone: '+880 1303 132459',
};
