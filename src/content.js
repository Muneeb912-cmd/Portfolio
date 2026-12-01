// Single source of truth for the page, the terminal, and the structured data.
// Project descriptions are based on each repository's code or README.

export const site = {
  url: 'https://muneeb912-cmd.github.io/Portfolio/',
  title: 'Eman Muneeb | Mobile Software Engineer in Lahore',
  description:
    'Eman Muneeb is a mobile software engineer at Devsinc in Lahore, building Android, iOS, React Native and Flutter apps. Explore projects and get in touch.',
};

export const profile = {
  name: 'Eman Muneeb',
  role: 'Mobile Software Engineer',
  employer: { name: 'Devsinc', url: 'https://devsinc.com' },
  location: 'Lahore, Pakistan',
  email: 'emanmuneeb1@gmail.com',
  // Put a photo in public/ and set its file name here (for example 'profile.jpg') to show it.
  photo: null,
  tagline: 'I build Android, iOS and cross-platform apps with clean architecture and automated release pipelines.',
  about: [
    'I am a mobile application developer at Devsinc and a Computer Science graduate of UET Lahore.',
    'My focus is native Android and iOS alongside React Native and Flutter, with maintainable architecture and CI/CD behind them.',
  ],
};

export const organization = {
  name: 'DukoDevs',
  summary: 'I also have my own organization, DukoDevs, where we develop multiple applications across multiple domains.',
};

export const socials = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/Muneeb912-cmd' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/eman-muneeb-363440225/' },
  { id: 'youtube', label: 'YouTube', url: 'https://youtube.com/@CODINGisFUN-xz2em' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/skittleclicks/' },
];

const repo = (name) => `https://github.com/Muneeb912-cmd/${name}`;

export const featuredProjects = [
  {
    name: 'AI Engineering Playbook',
    kind: 'Open source',
    summary: 'Tool-agnostic rules, agent roles and skills that guide AI coding assistants through planning, security, testing and releases.',
    tech: ['Markdown', 'Agent skills', 'GitHub Actions'],
    repo: repo('ai-engineering-playbook'),
    live: 'https://muneeb912-cmd.github.io/ai-engineering-playbook/',
  },
  {
    name: 'Hotel Management',
    kind: 'Android and iOS',
    summary: 'A hotel management app covering hotels, rooms, bookings, check-in and check-out.',
    tech: ['React Native', 'Expo', 'Redux Toolkit'],
    repo: repo('hotel-management'),
  },
  {
    name: 'Swift Stock',
    kind: 'Flutter app',
    summary: 'Inventory, sales and purchase management with a dashboard and invite codes for team members.',
    tech: ['Flutter', 'Dart', 'Firebase'],
    repo: repo('InventoryManagement'),
  },
  {
    name: 'Planit',
    kind: 'Android app',
    summary: 'Event organizer with admin and attendee roles, event maps, reminders and local data synced to Firestore.',
    tech: ['Kotlin', 'MVVM', 'Room', 'Firebase'],
    repo: repo('Planit'),
  },
  {
    name: 'Data Synchronizer',
    kind: 'Android app',
    summary: 'Offline-first demo that caches generated data locally and uploads it to Firestore when the connection returns.',
    tech: ['Jetpack Compose', 'MVI', 'Room', 'Hilt'],
    repo: repo('Data_Synchronizer'),
  },
  {
    name: 'ChattyBuzz',
    kind: 'Flutter app',
    summary: 'A social app with chat, posts and profiles, built on Firebase with Google sign-in and push messaging.',
    tech: ['Flutter', 'Firestore', 'Cloud Messaging'],
    repo: repo('chattyBuzz'),
  },
];

export const moreProjects = [
  { name: 'School Management System', note: 'C# desktop app for students, staff, fees and salaries', repo: repo('SchoolManagementSystem') },
  { name: 'Inventory Management KMP', note: 'Multiplatform inventory app', repo: repo('Inventory-Management-KMP') },
  { name: 'News API with Dagger Hilt', note: 'Android dependency injection in Kotlin', repo: repo('NewsAPI-DI-Dagger-Hilt') },
  { name: 'Android REST API with MVVM', note: 'Kotlin networking with MVVM', repo: repo('Android-Restful-API-MVVM') },
  { name: 'React Native CRUD with Redux', note: 'Client and server CRUD app', repo: repo('React-Native-CRUD-Redux') },
  { name: 'Task Management', note: 'Flutter task app with Firebase', repo: repo('Task-Management') },
  { name: 'REST API CRUD', note: 'Flutter CRUD over a REST API', repo: repo('Rest_API_CRUD') },
  { name: 'Modern Dashboard', note: 'React dashboard interface', repo: repo('Modren-DashBoard_MERN') },
];

export const focusAreas = [
  { title: 'Mobile apps', text: 'Native Android and iOS, plus React Native and Flutter.' },
  { title: 'Architecture', text: 'Clean Architecture and MVVM that keep codebases maintainable.' },
  { title: 'Backend and cloud', text: 'REST APIs, Firebase, Node.js and relational or document databases.' },
  { title: 'Delivery', text: 'CI/CD, release automation and performance tuning.' },
];

export const skills = [
  { group: 'Mobile', items: ['Kotlin', 'Java', 'Android Jetpack', 'Swift foundations', 'React Native', 'Expo', 'Flutter', 'Dart'] },
  { group: 'Architecture', items: ['Clean Architecture', 'MVVM', 'Repository pattern', 'Redux', 'BLoC'] },
  { group: 'Backend and data', items: ['REST APIs', 'Node.js', 'Express', 'Firebase', 'PostgreSQL', 'SQL Server', 'SQLite and Room', 'MongoDB'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'CI/CD', 'C# and .NET', 'Python', 'JavaScript'] },
];

export const experience = [
  {
    role: 'Mobile Application Developer',
    organization: 'Devsinc',
    period: 'May 2024 to present',
    points: [
      'Build mobile applications on native and cross-platform stacks',
      'Apply Clean Architecture and MVVM',
      'Set up CI/CD build, test and release workflows',
    ],
  },
  {
    role: 'Freelance Mobile and Full-Stack Developer',
    organization: 'Independent',
    period: '2022 to present',
    points: ['Deliver mobile, web and desktop software for clients and independent projects'],
  },
  {
    role: 'MERN Stack Engineering Intern',
    organization: 'Apex Space Ltd.',
    period: 'June to August 2023',
    points: ['Built REST endpoints and React interfaces in an agile team', 'Received a certificate of completion'],
  },
];

export const education = {
  degree: 'BS Computer Science',
  institution: 'University of Engineering and Technology (UET) Lahore',
  period: '2020 to 2024',
  earlier: 'Earlier: Intermediate (Pre-Engineering), Unique College Lahore; Matriculation, Adabistan-e-Soophia School Lahore.',
};
