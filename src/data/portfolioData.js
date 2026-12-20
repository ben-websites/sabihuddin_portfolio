export const PROFILE = {
  firstName: 'Sabih',
  lastName: 'Uddin',
  fullName: 'Sabih Uddin Qureshi',
  headline: 'Full-Stack Web Developer, Website Manager & Graphic Designer',
  badgeText: 'Karachi, Pakistan · Web Dev & Graphic Design',
  location: 'Karachi, Pakistan',
  address: 'House# T-205, T Area, Korangi #2, Karachi, Pakistan',
  email: 'sabihuddin309@gmail.com',
  secondaryEmail: 'sabihuddin316@gmail.com',
  emails: ['sabihuddin309@gmail.com', 'sabihuddin316@gmail.com'],
  phoneDisplay: '03242244688',
  phoneRaw: '+923242244688',
  secondaryPhoneDisplay: '03167394042',
  secondaryPhoneRaw: '+923167394042',
  phones: [
    { display: '03242244688', href: 'tel:+923242244688' },
    { display: '03167394042', href: 'tel:+923167394042' },
  ],
  github: 'https://github.com/ben-websites',
  linkedin: 'https://www.linkedin.com/in/sabih-uddin-86aa4837a',
  cvPdfUrl: '/Sabih_Uddin_Qureshi_CV.pdf',
  portraitUrl:
    'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417846/sabih-portfolio/profile/sabih-portrait.jpg',
  shortBio:
    'Full-stack web developer, website manager, and visual graphic designer in Karachi, Pakistan. I architect production React, Firebase, Node.js, PostgreSQL, and PHP/Laravel web systems for real clients — alongside commercial posters, logos, highway billboards, and movie key art in Adobe Photoshop.',
  aboutExtended:
    'Currently pursuing a BS in Computer Science at Dawood University of Engineering & Technology alongside a Diploma in Software Engineering at Aptech Shahrah-e-Faisal. I handle projects end-to-end — from visual branding, responsive UI engineering, and database schema design to role-based authentication, Shopify/e-commerce workflows, accounts-aware business logic, testing, and cloud deployment.',
  stats: [
    '2 live client websites',
    '9 web systems & builds',
    '20+ graphic design works',
    'Full-stack + Photoshop',
  ],
};

export const EXPERTISE_PILLARS = [
  {
    code: '01',
    title: 'Full-Stack Web Engineering',
    summary:
      'Production React SPAs, multi-role admin/user portals, REST APIs, authentication, and database-backed CRUD systems engineered for real daily operations.',
    tags: ['React.js', 'Node.js', 'PHP / Laravel', 'REST APIs'],
  },
  {
    code: '02',
    title: 'Serverless Firebase & Databases',
    summary:
      'Zero-Express React + Firebase Auth + Cloud Firestore + Cloudinary pipelines alongside relational PostgreSQL/MySQL and MongoDB data modeling.',
    tags: ['Firebase', 'PostgreSQL', 'MongoDB', 'MySQL / SQL'],
  },
  {
    code: '03',
    title: 'Website Management & E-Commerce',
    summary:
      'End-to-end site management, Shopify store setup, catalog & order workflows, SEO structure, performance tuning, and business accounts understanding.',
    tags: ['Shopify', 'Store Ops', 'SEO & Speed', 'Accounts'],
  },
  {
    code: '04',
    title: 'Graphic Design & Photoshop',
    summary:
      'Commercial product campaigns, logo & monogram emblems, out-of-home highway billboard mockups, photo manipulation, and theatrical movie posters.',
    tags: ['Adobe Photoshop', 'Posters', 'Billboards', 'Movie Key Art'],
  },
];

export const PROGRAMMING_LANGUAGES = [
  { name: 'JavaScript (ES6+)', level: 'Primary', focus: 'React, Node.js, Async APIs, SPA Logic' },
  { name: 'HTML5 & CSS3', level: 'Primary', focus: 'Semantic Markup, Responsive Grids, Tailwind' },
  { name: 'SQL (MySQL / PostgreSQL)', level: 'Proficient', focus: 'Relational Schemas, Joins, Queries' },
  { name: 'PHP', level: 'Proficient', focus: 'Laravel MVC, Server-Side Web Apps' },
  { name: 'C# / ASP.NET', level: 'In Progress', focus: 'Enterprise Web & Backend Architecture' },
];

export const SPOKEN_LANGUAGES = [
  { name: 'Urdu', level: 'Native / Bilingual' },
  { name: 'English', level: 'Professional Working Proficiency' },
];

export const SKILLS_MATRIX = [
  {
    category: 'LANGUAGES',
    items: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'SQL', 'PHP', 'C# / ASP.NET (In Progress)'],
  },
  {
    category: 'FRONTEND',
    items: [
      'React.js',
      'Tailwind CSS',
      'Bootstrap',
      'Framer Motion',
      'Responsive UI',
      'Component Architecture',
      'i18next (EN / UR RTL)',
    ],
  },
  {
    category: 'BACKEND & APIs',
    items: [
      'Node.js',
      'Express.js',
      'Laravel',
      'REST APIs',
      'Firebase Auth & RBAC',
      'CRUD & Admin Systems',
    ],
  },
  {
    category: 'DATABASES & CLOUD',
    items: [
      'Cloud Firestore',
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Cloudinary CDN',
      'Vercel Hosting',
      'Database Design',
    ],
  },
  {
    category: 'GRAPHICS & VISUAL',
    items: [
      'Adobe Photoshop',
      'Product & Brand Posters',
      'Outdoor Billboards',
      'Movie Poster Key Art',
      'Logo & Visual Identity',
      'Photo Manipulation',
      'Typography & Compositing',
    ],
  },
  {
    category: 'E-COMMERCE & TOOLS',
    items: [
      'Shopify',
      'Online Store Management',
      'Catalog & Order Workflows',
      'Git & GitHub',
      'VS Code',
      'API Testing & Debugging',
      'AI-Assisted Development',
    ],
  },
  {
    category: 'PROFESSIONAL',
    items: [
      'Website Management',
      'MS Word, Excel & PowerPoint',
      'Accounts Knowledge',
      'Technical Documentation',
      'Project Coordination',
      'Problem Solving',
      'Team Collaboration',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'BS Computer Science (Undergraduate)',
    institution: 'Dawood University of Engineering and Technology',
    period: '2025 — Present',
    tag: 'Undergraduate',
  },
  {
    degree: 'Diploma in Software Engineering',
    institution: 'Aptech Shahrah-e-Faisal Center',
    period: '2024 — Present',
    tag: 'ACCP Diploma',
  },
  {
    degree: 'Intermediate in Computer Science',
    institution: 'Bahria College DHA',
    period: '2023 — 2025',
    tag: 'ICS',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'ASP.NET Programming',
    provider: 'Aptech Shahrah-e-Faisal Center',
    year: 'In Progress',
    tags: ['C#', 'ASP.NET'],
  },
  {
    title: 'Full-Stack Developer Course (React / Node.js)',
    provider: 'Aptech Shahrah-e-Faisal Center',
    year: '2025–26',
    tags: ['React', 'Node.js', 'REST APIs'],
  },
  {
    title: 'Database SQL Course',
    provider: 'Aptech Shahrah-e-Faisal Center',
    year: '2025',
    tags: ['SQL', 'MySQL', 'Schema Design'],
  },
  {
    title: 'Web Development Course (PHP / Laravel)',
    provider: 'Aptech Shahrah-e-Faisal Center',
    year: '2024',
    tags: ['PHP', 'Laravel', 'MVC'],
  },
  {
    title: 'Web Development Course (HTML / CSS / JS / Bootstrap)',
    provider: 'Aptech Shahrah-e-Faisal Center',
    year: '2024',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
];

export const STRENGTHS = [
  'Problem Solving',
  'Full-Stack Development',
  'Website Management',
  'Visual Graphic Design',
  'API Integration',
  'Database Management',
  'Responsive UI Design',
  'E-Commerce & Shopify',
  'AI-Assisted Development',
  'Technical Documentation',
  'Accounts Knowledge',
  'Communication & Teamwork',
];

export const DEFAULT_WEB_PROJECTS = [
  // === CLIENT-SERVED PRODUCTION PROJECTS (FIRST) ===
  {
    slug: 'tawakkal-engineering',
    title: 'Tawakkal Engineering',
    subtitle: 'Bilingual Construction, Petrol Pump, Electrical & Solar Platform',
    badge: 'Client Served · Live',
    status: 'Shipped',
    isClientProject: true,
    clientName: 'Tawakkal Engineering Company, Karachi',
    category: 'Client Production',
    year: '2026',
    featured: true,
    sortOrder: 1,
    coverUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797457355/sabih-portfolio/projects/live-tawakkal-engineering.png',
    summary:
      'Production corporate platform and zero-Express admin CMS delivered for a Karachi engineering contractor covering turnkey OMC petrol pump construction & calibration, civil residences, electrical power rooms, and Inverex lithium solar systems.',
    problem:
      'Engineering and contracting firms need a credible, fast-loading bilingual web presence showcasing real site photography and BOQ discipline, paired with an easy dashboard to upload project photos and manage quote requests without paying for backend servers.',
    solution:
      'Engineered an editorial bilingual (English + Urdu RTL) React website backed directly by Firebase Authentication, Cloud Firestore, and Cloudinary CDN — hosting 60+ authentic site photos and a private admin panel for projects, gallery uploads, and site-visit quotes.',
    architecture:
      'Zero-Express React 19 + Vite + Tailwind CSS v4 + Motion + i18next (EN/UR) frontend synced directly with Cloud Firestore collections and direct browser-to-Cloudinary unsigned media uploads.',
    techStack: ['React', 'Tailwind CSS', 'Firebase', 'Firestore', 'Cloudinary', 'i18next EN/UR'],
    roles: [
      'Public Bilingual Site — Interactive divisions showcase, 60+ real site photo gallery, FAQs & quote booking',
      'Private Admin Dashboard — Firebase Auth login, direct Cloudinary photo/project publishing & quote management',
    ],
    highlights: [
      'Real client delivery with full English & Urdu (RTL) bilingual interface and editorial typography',
      '60+ real construction, petrol pump, electrical & solar site photos optimized via Cloudinary CDN',
      'Zero-Express architecture powered purely by Firebase Auth + Cloud Firestore + Cloudinary',
      'Instant site-visit quote workflow and WhatsApp direct dispatch integration',
    ],
    githubUrl: 'https://github.com/ben-websites/tawakkal-engineering-frontend',
    liveUrl: 'https://tawakkalengineering.vercel.app',
  },
  {
    slug: 'pak-sheerazi',
    title: 'Pak Sheerazi',
    subtitle: '24/7 Water Tanker & Bulk Supply Logistics Platform',
    badge: 'Client Served · Live',
    status: 'Shipped',
    isClientProject: true,
    clientName: 'Pak Sheerazi & Sons, Karachi',
    category: 'Client Production',
    year: '2026',
    featured: true,
    sortOrder: 2,
    coverUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797457357/sabih-portfolio/projects/live-paksheerazi.png',
    summary:
      'Full-featured water tanker dispatch, rate-calculator, and fleet booking platform built for Pak Sheerazi & Sons — managing 40+ company-owned tankers (1,000 to 10,000 gallons) across Karachi with live order tracking and admin dispatch.',
    problem:
      'Bulk water tanker customers and industrial contractors across Karachi lacked transparent area-wise pricing, instant online bowser booking, and real-time dispatch tracking for urgent 24/7 water deliveries.',
    solution:
      'Developed a responsive React + Firebase web application featuring one-click tanker booking modals, area-by-area rate tables, fleet capacity specs, live tanker order tracking, customer order history, and an admin dispatch console.',
    architecture:
      'React 19 + Vite + Tailwind CSS frontend powered by Firebase Authentication and Cloud Firestore for real-time booking orders, dispatch status tracking, customer accounts, and WhatsApp instant confirmation.',
    techStack: ['React', 'Firebase', 'Firestore', 'Tailwind CSS', 'Live Tracking', 'Admin Dispatch'],
    roles: [
      'Customer Portal — Instant tanker booking modal, zone rate tables, live tanker tracking & order history',
      'Fleet & Services Showcase — 40+ rigid tanker specs (1,000–10,000 gal), water quality testing & KW&SB credentials',
      'Admin Dispatch Panel — Live incoming booking queue, tanker assignment & delivery status updates',
    ],
    highlights: [
      'Built for a real KW&SB-approved Karachi contractor serving Descon, Mari Petroleum & major industrial sites',
      'Live tanker booking modal, transparent Karachi zone rate tables, and real-time order tracking',
      'Complete customer authentication (Register/Login/My Orders) + Admin dispatch panel on Firebase',
      'Direct 24/7 WhatsApp and call dispatch integration across desktop and mobile',
    ],
    githubUrl: 'https://github.com/ben-websites/paksheerazi',
    liveUrl: 'https://paksheerazi.vercel.app',
  },

  // === FULL-STACK PLATFORMS & FEATURED BUILDS ===
  {
    slug: 'sports-hub',
    title: 'Sports Hub',
    subtitle: 'Multi-Club Sports Management Platform',
    badge: 'Live · Multi-Club',
    status: 'Shipped',
    isClientProject: false,
    category: 'Full-Stack Platform',
    year: '2026',
    featured: true,
    sortOrder: 3,
    coverUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797457354/sabih-portfolio/projects/live-sportshub.png',
    summary:
      'Connected multi-club sports management platform running memberships, monthly fee vouchers, payment receipt verification, coaching schedules, attendance, arenas, and tournaments — giving members one unified login across clubs.',
    problem:
      'Local sports clubs track monthly fees in paper books, verify bank receipts over scattered chats, and struggle to manage multi-sport memberships, coaching attendance, and tournament schedules under isolated club records.',
    solution:
      'Built a production full-stack platform with strict per-club data isolation, automated fee ledgers and receipt verification (stored durably on Cloudinary), role-based dashboards for Club Admins, Coaches, and Members, plus live public discovery across 47+ sports.',
    architecture:
      'React 19 + Tailwind CSS v4 frontend deployed on Vercel communicating with a relational PostgreSQL + Express REST API backend, JWT authentication, and Cloudinary receipt/club-logo storage.',
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Cloudinary', 'JWT Auth'],
    roles: [
      'Super Admin & Club Owner — Club onboarding, membership plan pricing, fee approval & arena scheduling',
      'Coach Workspace — Squad rosters, training attendance tracking & event coordination',
      'Member Portal — Club discovery, plan enrollment, fee voucher & receipt uploads, tournament registration',
    ],
    highlights: [
      'Multi-club architecture with isolated data per sports club and live public stats',
      'Complete fee voucher, fine, and Cloudinary-backed payment receipt verification ledger',
      'Covers 47+ sports offerings, memberships, coaching rosters, attendance, and upcoming events',
      'Full Light & Dark theme support with responsive mobile-first design',
    ],
    githubUrl: 'https://github.com/ben-websites/sports-club-management',
    liveUrl: 'https://sportshub-five.vercel.app',
  },
  {
    slug: 'smartsociety',
    title: 'SmartSociety',
    subtitle: 'Housing Society Management System',
    badge: 'Live · 4 Portals',
    status: 'Shipped',
    isClientProject: false,
    category: 'Full-Stack Platform',
    year: '2025',
    featured: true,
    sortOrder: 4,
    coverUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797457357/sabih-portfolio/projects/live-smartsociety.png',
    summary:
      'Connected residential management platform bringing Residents, Administration, Security Guards, and Maintenance Staff together across 4 dedicated portals and 8+ core operational modules.',
    problem:
      'Housing societies typically manage visitor gates on paper registers, broadcast notices in scattered WhatsApp groups, and lose track of resident maintenance complaints across shifts.',
    solution:
      'Engineered a unified role-based platform where Admins publish society notices and manage accounts, Guards log and verify visitors in real time, Staff resolve assigned maintenance tickets, and Residents submit complaints or view announcements from one connected dashboard.',
    architecture:
      'Modular React frontend segmented by role-protected routes, integrated with RESTful backend APIs and Firestore/Firebase collections for complaints, visitor passes, maintenance workflows, notices, and authentication.',
    techStack: ['React', 'Node.js', 'Firebase', 'Firestore', 'Role-Based Auth', 'Tailwind CSS'],
    roles: [
      'Admin Portal — Society oversight, resident onboarding, staff assignment, notices & analytics',
      'Staff Panel — Assigned maintenance requests, live status updates & resolution logs',
      'Guard Console — Gate visitor check-in/out, pass verification & security alerts',
      'Resident Dashboard — Complaint filing, maintenance history, visitor pre-approval & notices',
    ],
    highlights: [
      'Four distinct authenticated role portals with 8+ core residential management modules',
      'End-to-end complaint lifecycle from resident submission to staff resolution',
      'Digital visitor entry & gate security workflow replacing manual registers',
      'Live deployed production showcase with built-in interactive user guide',
    ],
    githubUrl: 'https://github.com/ben-websites/smart-society-management',
    liveUrl: 'https://smartsociety309.vercel.app',
  },
  {
    slug: 'bens-store',
    title: "Ben's Store",
    subtitle: 'Multipurpose E-Commerce & Store Management System',
    badge: 'Live · E-Commerce',
    status: 'Shipped',
    isClientProject: false,
    category: 'E-Commerce',
    year: '2025',
    featured: false,
    sortOrder: 5,
    coverUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797418456/sabih-portfolio/projects/project-bens-store.jpg',
    summary:
      'Multipurpose fashion & retail e-commerce storefront and role-based Admin management dashboard handling product catalogs, customer authentication, orders, and payment workflows end to end.',
    problem:
      'Small retail operators need both a fast storefront for shoppers and an organized back-office dashboard to track inventory, customer orders, and payment status without juggling spreadsheets.',
    solution:
      'Built a full-stack commerce application pairing an authenticated customer shopping flow (catalog browsing, search, cart, My Orders) with an Admin panel for product CRUD, order fulfillment, and payment management.',
    architecture:
      'React component-driven storefront and admin console communicating with Node.js/Express REST endpoints backed by MongoDB schemas for products, users, carts, orders, and payment records.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Admin Dashboard'],
    roles: [
      'Customer Storefront — Authenticated shopping, product discovery, cart management & order history',
      'Admin Management Panel — Product CRUD, stock tracking, user management & order fulfillment',
    ],
    highlights: [
      'Complete multipurpose product catalog with dynamic pricing and inventory states',
      'Role-based Admin panel organizing products, customer orders, and payment records',
      'Live deployed storefront with login/register flows and order tracking',
    ],
    githubUrl: 'https://github.com/ben-websites/Bens-Store',
    liveUrl: 'https://react-olive-three.vercel.app',
  },
  {
    slug: 'eventsphere',
    title: 'EventSphere',
    subtitle: 'Event & Expo Management System',
    badge: 'Live · Attendee & Organizer',
    status: 'Shipped',
    isClientProject: false,
    category: 'Full-Stack Platform',
    year: '2025',
    featured: false,
    sortOrder: 6,
    coverUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797418457/sabih-portfolio/projects/project-eventsphere.jpg',
    summary:
      'Comprehensive event and expo operations platform supporting organizer and attendee workflows — schedules, sessions, floor-plan booth coordination, notifications, messaging, and post-session feedback.',
    problem:
      'Multi-track expos and conferences suffer from disconnected schedules, confusing venue floor layouts, delayed announcements, and poor attendee-organizer communication.',
    solution:
      'Developed a centralized EventSphere web platform where organizers publish sessions, manage expo floor plans, and push real-time announcements while attendees personalize schedules, message contacts, and submit structured feedback.',
    architecture:
      'React SPA frontend structured around attendee and organizer workspaces, connected to Node.js & Express APIs with MongoDB collections for events, sessions, booths, messages, notifications, and feedback.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Scheduling', 'Floor Planning'],
    roles: [
      'Organizer Workspace — Event creation, session scheduling, expo floor planning & broadcast notifications',
      'Attendee Hub — Personal agenda builder, booth directory, messaging & session feedback forms',
    ],
    highlights: [
      'End-to-end multi-session timetable and speaker schedule management',
      'Interactive expo floor-planning module for booths and exhibitor zones',
      'Built-in attendee/organizer messaging, notifications, and feedback capture',
    ],
    githubUrl: 'https://github.com/ben-websites',
    liveUrl: 'https://eventsphere309.vercel.app',
  },
  {
    slug: 'techgrid',
    title: 'TechGrid',
    subtitle: 'Technology Hardware Store UI Template',
    badge: 'Live · Storefront UI',
    status: 'UI Template',
    isClientProject: false,
    category: 'Frontend & UI',
    year: '2025',
    featured: false,
    sortOrder: 7,
    coverUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797418458/sabih-portfolio/projects/project-techgrid.jpg',
    summary:
      'Crisp, high-contrast technology storefront UI showcasing modern consumer electronics — built as a clean, database-ready React & Firestore starter architecture for rapid full-stack launches.',
    problem:
      'Many tech stores bury flagship hardware beneath noisy promotions, slowing down product comparison and making the frontend difficult to wire into a real database later.',
    solution:
      'Crafted a minimalist, responsive product showcase template with disciplined typography, modular product cards, and clean data hooks pre-structured to connect directly to Cloud Firestore or any REST API.',
    architecture:
      'Reusable React component library styled with modern CSS3 grid/flexbox systems, structured around JSON/Firestore product models ready for full-stack expansion.',
    techStack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Cloud Firestore'],
    roles: [
      'Hardware Showcase — Structured hero highlights and aligned multi-column gadget grids',
      'Reusable Starter Kit — Clean component boundaries ready to wire into Firestore or MongoDB',
    ],
    highlights: [
      'Minimalist hardware showcase aesthetic with responsive multi-column grids',
      'Modular product card and detail primitives built for immediate backend binding',
      'Firestore-compatible catalog schema ready for full-stack expansion',
    ],
    githubUrl: 'https://github.com/ben-websites',
    liveUrl: 'https://techgrid-opal.vercel.app',
  },
  {
    slug: 'computer-lab-management',
    title: 'Computer Lab Management System',
    subtitle: 'Workstation Tracking, Scheduling & Hardware Inventory',
    badge: 'Coming Soon · Blueprint',
    status: 'Coming Soon',
    isClientProject: false,
    category: 'Upcoming Build',
    year: '2026',
    featured: false,
    sortOrder: 8,
    coverUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797418459/sabih-portfolio/projects/project-computer-lab.jpg',
    summary:
      'Upcoming university & institute computer lab operations suite designed to monitor live PC workstation availability, class lab timetables, hardware fault tickets, and student session logs.',
    problem:
      'Academic computer labs often rely on manual sign-in sheets and verbal fault reports, making it hard for lab instructors and technicians to know which PCs have broken peripherals, installed software, or scheduling conflicts.',
    solution:
      'Currently architecting an interactive React + Firebase system featuring a visual lab floor seating grid (Online / In-Use / Maintenance), automated timetable conflict checking, asset serial tracking, and instant student/faculty fault reporting.',
    architecture:
      'Planned serverless React + Cloud Firestore architecture with real-time workstation status listeners, role-based Lab Admin / Instructor / Technician views, and exportable lab utilization reports.',
    techStack: ['React', 'Firebase', 'Cloud Firestore', 'Tailwind CSS', 'Realtime Status'],
    roles: [
      'Lab Administrator — Workstation grid mapping, hardware asset ledger & utilization analytics',
      'Faculty / Instructor — Lab slot booking, software environment requests & attendance sessions',
      'Lab Technician — Maintenance queue, component repair logs & PC status toggling',
    ],
    highlights: [
      'Visual interactive lab seating map showing live PC status (Online, In-Use, Maintenance)',
      'Class schedule & lab timetable manager preventing double-bookings',
      'Per-workstation hardware specs, installed software list, and repair ticket history',
      'Student session sign-in logs with searchable date/course audit trails',
    ],
    roadmap: [
      'Phase 1: Firestore data model for Labs, Workstations, Timetables & Tickets',
      'Phase 2: Interactive live PC floor-grid UI and quick fault-reporting workflow',
      'Phase 3: Student check-in module, instructor bookings & CSV/PDF analytics export',
    ],
    githubUrl: 'https://github.com/ben-websites',
    liveUrl: '',
  },
  {
    slug: 'cricket-matches-record-simulation',
    title: 'Cricket Matches Record Simulation',
    subtitle: 'Ball-by-Ball Match Engine & Historical Statistics Suite',
    badge: 'Coming Soon · Blueprint',
    status: 'Coming Soon',
    isClientProject: false,
    category: 'Upcoming Build',
    year: '2026',
    featured: false,
    sortOrder: 9,
    coverUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797418460/sabih-portfolio/projects/project-cricket-simulation.jpg',
    summary:
      'Upcoming cricket match simulation and record-keeping web app combining probabilistic ball-by-ball engine logic, live scorecards, run-rate visualizations, and persistent career player statistics.',
    problem:
      'Local cricket leagues, university tournaments, and enthusiasts lack a sleek web simulator that both models realistic T20/ODI over-by-over outcomes and persists tournament tables, career averages, and match scorecards cleanly.',
    solution:
      'Designing a data-driven React + Firebase simulator that generates ball-by-ball commentary, dynamically adjusts win probability based on pitch/bowler/batter ratings, plots worm & Manhattan graphs, and archives every match into searchable player records.',
    architecture:
      'Pure JavaScript simulation engine running client-side with seeded probability tables, synced to Cloud Firestore for custom squads, tournament fixtures, career leaderboards, and shareable match scorecards.',
    techStack: ['React', 'JavaScript', 'Firebase', 'Cloud Firestore', 'Simulation Engine', 'Data Viz'],
    roles: [
      'Match Simulator — Ball-by-ball engine supporting T20, ODI & custom-over formats',
      'Record Book — Persistent batting/bowling career stats, strike rates, economy & head-to-head logs',
      'Tournament Hub — Points tables, Net Run Rate (NRR) calculator & knockout bracket generator',
    ],
    highlights: [
      'Live ball-by-ball scorecard with automated commentary and partnership tracking',
      'Interactive run-rate progression chart and real-time win probability indicator',
      'Complete career record engine storing runs, centuries, wickets, averages & best figures',
      'Custom team & player rating builder saved permanently in Cloud Firestore',
    ],
    roadmap: [
      'Phase 1: Probabilistic ball-by-ball match engine (T20 & ODI rules + pitch conditions)',
      'Phase 2: Live scorecard dashboard, worm chart, win-probability meter & commentary feed',
      'Phase 3: Persistent Firestore record book, tournament NRR standings & team builder',
    ],
    githubUrl: 'https://github.com/ben-websites',
    liveUrl: '',
  },
];

export const GRAPHICS_CATEGORIES = [
  'All',
  'Product & Brand Posters',
  'Outdoor Billboards',
  'Movie Posters',
];

export const DEFAULT_GRAPHICS_WORKS = [
  // === CINEMATIC MOVIE POSTERS (5) ===
  {
    slug: 'the-unseen-movie-poster',
    title: 'The Unseen',
    subtitle: 'Crime & Psychological Thriller Key Art',
    category: 'Movie Posters',
    format: 'Theatrical Poster (2:3)',
    year: '2026',
    featured: true,
    sortOrder: 1,
    width: 1081,
    height: 1600,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417861/sabih-portfolio/graphics/movie-the-unseen.jpg',
    tagline: 'Some secrets are better left hidden.',
    designBrief:
      'Atmospheric psychological thriller poster built through multi-layer Photoshop compositing — blending a menacing staircase silhouette, textured concrete grain, weathered crime-scene barrier tape, crimson graffiti, and distressed serif title typography.',
    techniques: ['Shadow Compositing', 'Color Grading', 'Texture Blending', 'Title Typography'],
    tools: ['Adobe Photoshop', 'Camera Raw', 'Custom Brushes'],
    palette: ['#1A1612', '#8B1E1E', '#C49A2C', '#F2EFE9'],
  },
  {
    slug: 'the-puppets-game-movie-poster',
    title: "The Puppet's Game",
    subtitle: 'Surreal Noir Thriller Key Art',
    category: 'Movie Posters',
    format: 'Theatrical Poster (2:3)',
    year: '2026',
    featured: true,
    sortOrder: 2,
    width: 1131,
    height: 1600,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417859/sabih-portfolio/graphics/movie-the-puppets-game.jpg',
    tagline: 'Control is an illusion.',
    designBrief:
      'High-contrast monochromatic thriller visual combining a puppet-master hand, suspended wooden marionette, weathered chessboard floor, floating motion-blurred playing cards, and stark crimson-and-white theatrical typography.',
    techniques: ['Surreal Manipulation', 'Depth-of-Field Blur', 'Atmospheric Mist', 'High-Contrast B&W'],
    tools: ['Adobe Photoshop', 'Layer Masking', 'Motion Blur'],
    palette: ['#0E0E0E', '#A81818', '#D9D9D9', '#5A5A5A'],
  },
  {
    slug: 'the-haunted-house-movie-poster',
    title: 'The Haunted House',
    subtitle: 'Supernatural Horror Key Art',
    category: 'Movie Posters',
    format: 'Theatrical Poster (2:3)',
    year: '2026',
    featured: true,
    sortOrder: 3,
    width: 1131,
    height: 1600,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417858/sabih-portfolio/graphics/movie-the-haunted-house.jpg',
    tagline: 'Some presences never leave...',
    designBrief:
      'Cold moonlit horror key art anchored by deep teal-blue corridor lighting, a blurred apparition framed in a doorway, foreground subject lighting match, and rugged distressed horror lettering accented in blood red.',
    techniques: ['Moonlight Grading', 'Foreground Lighting Match', 'Horror Typography', 'Depth Haze'],
    tools: ['Adobe Photoshop', 'Gradient Maps', 'Lighting Effects'],
    palette: ['#0B141B', '#284557', '#B31616', '#E5E7EB'],
  },
  {
    slug: 'the-last-departure-movie-poster',
    title: 'The Last Departure',
    subtitle: 'Double-Exposure Drama Key Art',
    category: 'Movie Posters',
    format: 'Theatrical Poster (2:3)',
    year: '2026',
    featured: false,
    sortOrder: 4,
    width: 1131,
    height: 1600,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417858/sabih-portfolio/graphics/movie-the-last-departure.jpg',
    tagline: 'Some goodbyes last forever.',
    designBrief:
      'Emotional drama movie poster crafted with seamless double-exposure silhouette masking — nesting a glowing departing figure inside the protagonist’s monochrome profile over subtle film grain and classic serif credits.',
    techniques: ['Double Exposure', 'Soft Glow Masking', 'Film Grain Overlay', 'Editorial Serif'],
    tools: ['Adobe Photoshop', 'Blend Modes', 'Mask Refinement'],
    palette: ['#151413', '#49453F', '#B69E82', '#9C2B1D'],
  },
  {
    slug: 'the-obsession-movie-poster',
    title: 'The Obsession',
    subtitle: 'Psychological Thriller Key Art',
    category: 'Movie Posters',
    format: 'Theatrical Poster (2:3)',
    year: '2026',
    featured: false,
    sortOrder: 5,
    width: 1078,
    height: 1600,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417860/sabih-portfolio/graphics/movie-the-obsession.jpg',
    tagline: 'Some obsessions never let go.',
    designBrief:
      'Dark psychological visual pairing shadowy hands behind frosted glass, crimson-lit portrait focus, a blood-speckled chessboard with a dark rose in the foreground, and custom bi-tone thriller titling.',
    techniques: ['Composite Blending', 'Shadow Silhouettes', 'Custom Title Kerning', 'Moody Color Grade'],
    tools: ['Adobe Photoshop', 'Curves & Color Balance'],
    palette: ['#0B0A0C', '#6B181A', '#D1CEC7', '#1E3A40'],
  },

  // === OUTDOOR BILLBOARDS (5) ===
  {
    slug: 'iphone-18-pro-billboard',
    title: 'iPhone 18 Pro — Deep Red',
    subtitle: 'Flagship Tech Launch Outdoor Billboard',
    category: 'Outdoor Billboards',
    format: 'OOH Highway Billboard (16:10)',
    year: '2026',
    featured: true,
    sortOrder: 6,
    width: 615,
    height: 408,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417856/sabih-portfolio/graphics/billboard-iphone-18-pro.jpg',
    tagline: 'A New Shade of Pro — Introducing the All-New Deep-Red.',
    designBrief:
      'Minimalist luxury hardware billboard concept designed for maximum legibility at highway speed — rich crimson radial lighting, macro camera-module showcase, crisp white hierarchy, and realistic daytime billboard perspective compositing.',
    techniques: ['OOH Perspective Mockup', 'Luxury Lighting', 'Minimal Hierarchy', 'Brand Styling'],
    tools: ['Adobe Photoshop', 'Smart Objects', 'Perspective Warp'],
    palette: ['#4B0407', '#9B111E', '#FFFFFF', '#F3A6A6'],
  },
  {
    slug: 'ferrari-488-pista-billboard',
    title: 'Ferrari 488 Pista',
    subtitle: 'Automotive Performance Outdoor Billboard',
    category: 'Outdoor Billboards',
    format: 'OOH Highway Billboard (16:9)',
    year: '2026',
    featured: true,
    sortOrder: 7,
    width: 1280,
    height: 720,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417853/sabih-portfolio/graphics/billboard-ferrari-488-pista.jpg',
    tagline: 'Build for Passion — 720 HP · 340 km/h · 2.85s.',
    designBrief:
      'Bold Italian supercar outdoor hoarding balancing clean white negative space, ghosted rear/front automotive silhouettes, racing-red geometric pedestal, and crisp telemetry specs below the profile shot.',
    techniques: ['Automotive Retouching', 'Geometric Layout', 'Spec Telemetry Grid', 'Billboard Mockup'],
    tools: ['Adobe Photoshop', 'Pen Tool Cutouts', 'Smart Objects'],
    palette: ['#B80D15', '#FFFFFF', '#1A1A1A', '#F4C900'],
  },
  {
    slug: 'alkaram-winter-collection-billboard',
    title: 'Alkaram Winter Collection',
    subtitle: 'Fashion Retail Campaign Billboard',
    category: 'Outdoor Billboards',
    format: 'OOH Retail Billboard (3:2)',
    year: '2026',
    featured: false,
    sortOrder: 8,
    width: 615,
    height: 412,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417855/sabih-portfolio/graphics/billboard-alkaram-winter.jpg',
    tagline: 'Winter Collection — Flat 25% Off.',
    designBrief:
      'Warm editorial Pakistani fashion billboard featuring triple-model composition, botanical leaf shadows across a sand-beige backdrop, signature Alkaram mark, handwritten script pairing, and punchy promotional discount lockup.',
    techniques: ['Fashion Cutout Retouch', 'Script + Sans Pairing', 'Botanical Shadow Layer', 'Retail OOH'],
    tools: ['Adobe Photoshop', 'Typography', 'Color Harmonization'],
    palette: ['#E9D5C3', '#D41920', '#184A5E', '#222222'],
  },
  {
    slug: 'mountain-dew-billboard',
    title: 'Mountain Dew — Alpine Chill',
    subtitle: 'Beverage Action Outdoor Billboard',
    category: 'Outdoor Billboards',
    format: 'OOH Highway Billboard (3:2)',
    year: '2026',
    featured: false,
    sortOrder: 9,
    width: 615,
    height: 408,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417857/sabih-portfolio/graphics/billboard-mountain-dew.jpg',
    tagline: 'Yaar Hain Tou Paar Hain.',
    designBrief:
      'High-energy beverage billboard fusing frozen alpine peaks, crystalline ice cubes, mint leaves, dynamic water splashes, glowing neon-lime tagline, and sharp product lighting.',
    techniques: ['Liquid & Ice Compositing', 'Neon Color Glow', 'Dynamic Splash Masking', 'OOH Mockup'],
    tools: ['Adobe Photoshop', 'Splash Brushes', 'Lighting Compositing'],
    palette: ['#76D61D', '#073B3A', '#8EE3F5', '#101417'],
  },
  {
    slug: 'lays-crunch-alert-billboard',
    title: "Lay's Crunch Alert",
    subtitle: 'FMCG High-Impact Snack Billboard',
    category: 'Outdoor Billboards',
    format: 'OOH Highway Billboard (3:2)',
    year: '2026',
    featured: false,
    sortOrder: 10,
    width: 615,
    height: 412,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417854/sabih-portfolio/graphics/billboard-lays-crunch-alert.jpg',
    tagline: 'Sour Cream, Big Dreams — 20% ExtrAAAA.',
    designBrief:
      'Vibrant lime-green snack campaign billboard using bold outline + solid display typography, flying ridged chips, sour-cream & onion ingredient cutouts, and high-visibility red promo callout.',
    techniques: ['Floating Ingredient Composition', 'Outline Display Type', 'FMCG Color Pop', 'OOH Mockup'],
    tools: ['Adobe Photoshop', 'Drop Shadows', 'Smart Objects'],
    palette: ['#79C000', '#E31E24', '#FFE600', '#FFFFFF'],
  },

  // === PRODUCT & BRAND POSTERS (10) ===
  {
    slug: 'cities-dubai-eau-de-parfum',
    title: 'Cities Dubai — Eau De Parfum',
    subtitle: 'Luxury Fragrance Poster & Brand Emblem',
    category: 'Product & Brand Posters',
    format: 'Brand & Logo Visual (1:1)',
    year: '2026',
    featured: true,
    sortOrder: 11,
    width: 1080,
    height: 1080,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417852/sabih-portfolio/graphics/poster-cities-dubai-parfum.jpg',
    tagline: 'Live the Luxury — Premium Long-Lasting Fragrance.',
    designBrief:
      'Luxury fragrance campaign featuring a custom "CITIES" skyline monogram logo integrated both as the header mark and bottle label, set against golden desert dunes and the Dubai skyline at dusk with realistic sand shadow casting.',
    techniques: ['Logo & Monogram Design', 'Product Label Integration', 'Golden Hour Grading', 'Shadow Casting'],
    tools: ['Adobe Photoshop', 'Custom Logo Mark', 'Perspective Blending'],
    palette: ['#F5C451', '#3B2314', '#D97824', '#4B4453'],
  },
  {
    slug: 'starbucks-caffe-latte',
    title: 'Starbucks Caffè Latte',
    subtitle: 'Splash Composite Beverage Ad',
    category: 'Product & Brand Posters',
    format: 'Social Campaign Poster (1:1)',
    year: '2026',
    featured: true,
    sortOrder: 12,
    width: 1080,
    height: 1080,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417849/sabih-portfolio/graphics/poster-starbucks-caffe-latte.jpg',
    tagline: 'Smooth · Bold · Creamy.',
    designBrief:
      'Crisp diagonal split-tone coffee ad pairing Starbucks emerald green and oat cream with dynamic milk splashes, floating roasted coffee beans, crystal ice cubes, and clean geometric sans-serif typography.',
    techniques: ['Liquid Splash Wrapping', 'Floating Element Depth', 'Diagonal Color Split', 'Brand Consistency'],
    tools: ['Adobe Photoshop', 'Layer Masking', 'Depth Blur'],
    palette: ['#006241', '#E9DFD3', '#4E2A14', '#FFFFFF'],
  },
  {
    slug: 'mood-hydrating-serum',
    title: 'MOOD Hydrating Serum',
    subtitle: 'Minimalist Skincare Editorial Poster',
    category: 'Product & Brand Posters',
    format: 'Editorial Product Ad (1:1)',
    year: '2026',
    featured: true,
    sortOrder: 13,
    width: 1080,
    height: 1080,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417853/sabih-portfolio/graphics/poster-mood-hydrating-serum.jpg',
    tagline: 'A Little More Hydration. A Lot More Glow.',
    designBrief:
      'Quiet-luxury skincare visual bathed in soft sunlit window-blind shadows, muted stone taupe monochrome palette, sculptural white pedestal, and refined high-contrast editorial serif typography.',
    techniques: ['Gobo Window Shadows', 'Minimalist Typography', 'Soft Studio Lighting', 'Monochrome Palette'],
    tools: ['Adobe Photoshop', 'Shadow Overlays', 'Editorial Layout'],
    palette: ['#C5C2BC', '#F5F4F1', '#3D3C39', '#9E9B95'],
  },
  {
    slug: 'dunkin-donuts-trio-dose',
    title: "Dunkin' Donuts — Trio Dose",
    subtitle: 'Interactive Typography & Food Manipulation',
    category: 'Product & Brand Posters',
    format: 'Social Campaign Poster (1:1)',
    year: '2026',
    featured: true,
    sortOrder: 14,
    width: 1080,
    height: 1080,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417848/sabih-portfolio/graphics/poster-dunkin-trio-dose.jpg',
    tagline: 'Trio Dose — Stacked Flavor Campaign.',
    designBrief:
      'Playful vertical stack ad weaving oversized orange-and-magenta typography behind and through floating glazed donuts using outline masking, surrounded by Oreo crumbs, chocolate squares, and fresh strawberries.',
    techniques: ['Text-Behind-Object Masking', 'Outline Type Interplay', 'Floating Particles', 'Vibrant Brand Palette'],
    tools: ['Adobe Photoshop', 'Clipping Masks', 'Motion Particles'],
    palette: ['#FF5328', '#F21D7C', '#FDE1EA', '#4A2B1D'],
  },
  {
    slug: 'sonic-core-smartwatch',
    title: 'Sonic Core Smartwatch',
    subtitle: 'Dark Studio Tech Product Poster',
    category: 'Product & Brand Posters',
    format: 'Tech Product Ad (1:1)',
    year: '2026',
    featured: false,
    sortOrder: 15,
    width: 1080,
    height: 1080,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417851/sabih-portfolio/graphics/poster-sonic-core-watch.jpg',
    tagline: 'Sleek Design Meets Smart Technology.',
    designBrief:
      'Moody monochrome hardware poster placing a matte-black smartwatch atop a dark monolithic plinth with directional studio spotlighting and balanced left/right feature copy.',
    techniques: ['Studio Spotlight Grading', 'Monolith Plinth Composite', 'Clean Tech Copy Grid'],
    tools: ['Adobe Photoshop', 'Radial Gradients', 'Shadow Sculpting'],
    palette: ['#181818', '#4A4A4A', '#FFFFFF', '#0A0A0A'],
  },
  {
    slug: 'italian-pasta-editorial',
    title: 'Taste of Italy — Pasta',
    subtitle: 'Editorial Split-Circle Food Poster',
    category: 'Product & Brand Posters',
    format: 'Restaurant Social Ad (1:1)',
    year: '2026',
    featured: false,
    sortOrder: 16,
    width: 1080,
    height: 1080,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417848/sabih-portfolio/graphics/poster-italian-pasta.jpg',
    tagline: 'The Taste of Italy — Twirl Into Flavors.',
    designBrief:
      'Italian culinary poster pairing Penne Arrabbiata and Creamy Alfredo inside opposing burgundy and olive-green circular frames with curved path typography and fresh basil accents on a warm cream canvas.',
    techniques: ['Circular Path Typography', 'Editorial Grid Balance', 'Color-Coded Food Frames'],
    tools: ['Adobe Photoshop', 'Type on Path', 'Color Grading'],
    palette: ['#6B2732', '#2F482D', '#F6ECD9', '#C84B31'],
  },
  {
    slug: 'fanta-fresh-orange',
    title: 'Fanta Fresh Orange',
    subtitle: 'Sliced-Can Photo Manipulation Ad',
    category: 'Product & Brand Posters',
    format: 'Social Campaign Poster (1:1)',
    year: '2026',
    featured: false,
    sortOrder: 17,
    width: 1080,
    height: 1080,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417852/sabih-portfolio/graphics/poster-fanta-fresh-orange.jpg',
    tagline: 'Pop the Fun with Fanta — Fresh Orange.',
    designBrief:
      'Creative photo manipulation slicing an aluminum soda can to reveal fresh citrus cross-sections inside, paired with dynamic juice splashes, condensation droplets, and tilted alternating outline/fill typography.',
    techniques: ['Object Slicing Manipulation', 'Citrus Interior Blending', 'Splash Integration', 'Tilted Kinetic Type'],
    tools: ['Adobe Photoshop', 'Warp & Masking', 'Liquid Overlays'],
    palette: ['#F29932', '#E0591F', '#184A90', '#589D32'],
  },
  {
    slug: 'sound-beyond-limits-headphones',
    title: 'Sound Beyond Limits',
    subtitle: 'Wireless Headphones Product Launch Ad',
    category: 'Product & Brand Posters',
    format: 'Tech Product Ad (1:1)',
    year: '2026',
    featured: false,
    sortOrder: 18,
    width: 1080,
    height: 1080,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417850/sabih-portfolio/graphics/poster-sound-beyond-limits.jpg',
    tagline: 'Premium Wireless Headphones — Deep Bass & Noise Cancelling.',
    designBrief:
      'Cobalt-blue audio product visual utilizing diagonal horizon perspective, subtle surface reflections beneath the earcups, vertical gradient condensed headline type, and glossy pill spec badges.',
    techniques: ['Product Reflection', 'Gradient Headline Mask', 'Feature Pill Architecture'],
    tools: ['Adobe Photoshop', 'Gradient Masks', 'UI Spec Pills'],
    palette: ['#1C4B94', '#D8EBFF', '#122959', '#FFFFFF'],
  },
  {
    slug: 'cheesy-pepperoni-pizza',
    title: 'Cheesy Pepperoni Pizza',
    subtitle: 'Food & Beverage Social Campaign',
    category: 'Product & Brand Posters',
    format: 'Social Ad Creative (1:1)',
    year: '2026',
    featured: false,
    sortOrder: 19,
    width: 1080,
    height: 1080,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417847/sabih-portfolio/graphics/poster-cheesy-pepperoni-pizza.jpg',
    tagline: 'Ultimate Combo of Cheese and Pepperoni.',
    designBrief:
      'Bold appetizing pizza campaign combining deep tomato-red backdrop, warm golden diagonal spotlight ribbon, overhead crispy pepperoni pie cutout, and chunky playful display typography.',
    techniques: ['Food Color Pop', 'Geometric Ribbon Framing', 'Bold Display Typography'],
    tools: ['Adobe Photoshop', 'Color Enhancement', 'Shadow Grounding'],
    palette: ['#9D0C06', '#DF8E1B', '#E9DEC8', '#4A120A'],
  },
  {
    slug: 'cheese-burger-promo',
    title: 'Cheese Burger Promo',
    subtitle: 'Fast-Food Commercial Poster & Logo Badge',
    category: 'Product & Brand Posters',
    format: 'Commercial Flyer / Social Ad (1:1)',
    year: '2026',
    featured: false,
    sortOrder: 20,
    width: 1080,
    height: 1080,
    imageUrl:
      'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797417850/sabih-portfolio/graphics/poster-cheese-burger.jpg',
    tagline: 'Get ready for a burst of cheesy goodness!',
    designBrief:
      'High-conversion commercial fast-food ad featuring a double-patty burger centerpiece with dynamic cheese-sauce splashes, repeating watermark typography background, starburst pricing seal, and custom corner burger logo mark.',
    techniques: ['Commercial Food Ad', 'Splash Composite', 'Promo Pricing Badge', 'Watermark Type Pattern'],
    tools: ['Adobe Photoshop', 'Logo Badge', 'Promotional Layout'],
    palette: ['#E9960A', '#F6C88A', '#B51714', '#FFFFFF'],
  },
];
