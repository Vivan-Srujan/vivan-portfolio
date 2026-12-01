export type SkillCategory = 'all' | 'languages' | 'web-data' | 'tools';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: string;
  technologies: string[];
  imageUrl: string;
  imageAlt: string;
  projectUrl: string;
  urlLabel: string;
  isPlaceholderUrl: boolean;
}

export const PORTFOLIO_PROFILE = {
  name: 'Vivan Srujan',
  role: 'B.Tech Artificial Intelligence and Machine Learning Student',
  college: 'REVA University',
  graduationYearPlaceholder: 'Expected Graduation: [20XX]',
  heroImageUrl: '/src/assets/images/hero_neural_abstract_1796142662165.jpg',
  heroImageAlt: 'Abstract dark navy and obsidian geometric architectural sculpture',
  introduction:
    'I am an engineering student pursuing a B.Tech in Artificial Intelligence and Machine Learning at REVA University. I enjoy software development, learning core programming concepts, and turning ideas into practical web applications.',
  aboutExtended:
    'Through coursework and hands-on coding, I focus on building clear, functional software with attention to structure, usability, and clean code. I am continually strengthening my foundation across programming languages, relational databases, and modern web development.',
  resume: {
    fileName: 'Vivan_Srujan_Resume_Placeholder.pdf',
    hrefPlaceholder: '#resume-pdf-placeholder',
    note: 'Placeholder link — replace with your actual PDF resume file or URL.',
  },
  contact: {
    emailPlaceholder: 'your.email@example.com',
    githubHandlePlaceholder: 'github.com/your-username',
    githubUrlPlaceholder: 'https://github.com/your-username',
    linkedinHandlePlaceholder: 'linkedin.com/in/your-profile',
    linkedinUrlPlaceholder: 'https://www.linkedin.com/in/your-profile',
  },
};

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    categoryLabel: 'Programming Language',
    summary: 'Problem solving, scripting, and foundational AI/ML coursework.',
  },
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'languages',
    categoryLabel: 'Programming Language',
    summary: 'Structured programming, memory fundamentals, and algorithms.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'web-data',
    categoryLabel: 'Web Markup',
    summary: 'Semantic document structure and accessible web layouts.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'web-data',
    categoryLabel: 'Web Styling',
    summary: 'Responsive grids, visual hierarchy, and clean UI styling.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages',
    categoryLabel: 'Web Scripting',
    summary: 'Interactive client-side logic, DOM updates, and app state.',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'web-data',
    categoryLabel: 'Database Querying',
    summary: 'Relational schemas, structured queries, and data management.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    categoryLabel: 'Version Control',
    summary: 'Tracking code changes, branching, and project history.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    categoryLabel: 'Collaboration',
    summary: 'Hosting repositories, documentation, and project workflows.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'student-marks-calculator',
    index: '01',
    title: 'Student Marks Calculator',
    summary:
      'Calculates student marks, totals, percentages, and final results through a straightforward browser interface.',
    details:
      'Built using HTML, CSS, and JavaScript, this web application takes subject scores as input, validates values, and computes total marks, percentage, and pass/grade outcomes immediately in the browser.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    imageUrl: '/src/assets/images/project_marks_calculator_1796142662406.jpg',
    imageAlt: 'Isometric dark navy grid tiles representing the Student Marks Calculator project',
    projectUrl: 'https://github.com/your-username/student-marks-calculator',
    urlLabel: 'Project Link (Placeholder)',
    isPlaceholderUrl: true,
  },
  {
    id: 'online-quiz-website',
    index: '02',
    title: 'Online Quiz Website',
    summary:
      'A web-based quiz application that presents questions, evaluates responses, and connects with Supabase.',
    details:
      'Built using HTML, CSS, JavaScript, and Supabase, this interactive quiz platform handles question rendering, answer selection, score calculation, and backend data storage.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    imageUrl: '/src/assets/images/project_online_quiz_1796142663061.jpg',
    imageAlt: 'Layered slate interface panels with subtle blue connection lines representing the Online Quiz Website',
    projectUrl: 'https://github.com/your-username/online-quiz-website',
    urlLabel: 'Project Link (Placeholder)',
    isPlaceholderUrl: true,
  },
  {
    id: 'study-planner',
    index: '03',
    title: 'Study Planner',
    summary:
      'A web application for organizing study tasks, tracking upcoming deadlines, and setting priorities.',
    details:
      'Designed to help students keep coursework organized in one place, allowing tasks to be added with due dates and priority levels so daily study schedules stay clear and manageable.',
    technologies: ['Web Application', 'Task Management', 'Frontend'],
    imageUrl: '/src/assets/images/project_study_planner_1796142663238.jpg',
    imageAlt: 'Dark navy geometric schedule blocks representing the Study Planner project',
    projectUrl: 'https://github.com/your-username/study-planner',
    urlLabel: 'Project Link (Placeholder)',
    isPlaceholderUrl: true,
  },
];
