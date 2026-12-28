export const profile = {
  name: 'Yassir Amrani',
  firstName: 'Yassir',
  surname: 'AMRANI',
  email: 'amraniyassir04@gmail.com',
  phone: '+212 771 017 007',
  phoneHref: 'tel:+212771017007',
  location: 'Tangier, Morocco',
  portfolio: 'https://yassiramrani.xyz',
  portfolioHandle: 'yassiramrani.xyz',
  github: 'https://github.com/yassiramrani',
  githubHandle: 'github.com/yassiramrani',
  linkedin: 'https://www.linkedin.com/in/yaamrani/',
  linkedinHandle: 'linkedin.com/in/yaamrani',
};

// Keep the original French URL valid for existing bookmarks and applications.
export const resumes = [
  { language: 'fr', url: '/Yassir-Amrani-CV.pdf', filename: 'Yassir-Amrani-CV-FR.pdf' },
  { language: 'en', url: '/Yassir-Amrani-CV-EN.pdf', filename: 'Yassir-Amrani-CV-EN.pdf' },
] as const;
export type Resume = typeof resumes[number];

type Project = {
  id: string;
  title: string;
  stack: string[];
  repository?: string;
};

export const featuredProjects: Project[] = [
  { id: 'pulseops', title: 'PulseOps', stack: ['Java 21', 'Spring Boot', 'Angular', 'scikit-learn'] },
  { id: 'recruitai', title: 'RecruitAI', stack: ['Jakarta EE', 'Angular', 'FastAPI', 'Gemini'], repository: 'https://github.com/yassiramrani/CV_project_JEE' },
  { id: 'tangerscope', title: 'TangerScope', stack: ['Kafka', 'Spark SQL', 'HDFS', 'Hive'] },
];

export const categories = ['all', 'web', 'ai', 'iot'] as const;
export type Category = typeof categories[number];
type ArchiveProject = Project & { category: Exclude<Category, 'all'> };

export const archiveProjects: ArchiveProject[] = [
  { id: 'trauck', title: 'TrAuck', category: 'web', stack: ['C#', 'ASP.NET Core', 'MediatR'], repository: 'https://github.com/yassine-20042004/pfa_trauck' },
  { id: 'voicelegacy', title: 'VoiceLegacy', category: 'ai', stack: ['React', 'FastAPI', 'Coqui XTTS v2'] },
  { id: 'infraGuard', title: 'InfraGuard', category: 'ai', stack: ['YOLOv8', 'OpenCV', 'Folium'], repository: 'https://github.com/yassiramrani/infra_guard_part1' },
  { id: 'halfstep', title: 'Halfstep', category: 'web', stack: ['Node.js', 'JavaScript'], repository: 'https://github.com/yassiramrani/halfstep' },
  { id: 'gapweek', title: 'GapWeek', category: 'web', stack: ['JavaScript', 'CSS'], repository: 'https://github.com/yassiramrani/gapweek' },
  { id: 'petyplant', title: 'PetyPlant', category: 'iot', stack: ['IoT', 'AI'] },
  { id: 'wijha', title: 'Wijha', category: 'web', stack: ['Laravel', 'Tailwind CSS', 'MySQL'] },
  { id: 'diablife', title: 'DiaBLife', category: 'web', stack: ['React', 'JavaScript'], repository: 'https://github.com/yassiramrani/DIABLIFE' },
  { id: 'mhealth', title: 'mHealth', category: 'web', stack: ['Java'], repository: 'https://github.com/yassiramrani/mhealth' },
  { id: 'happlant', title: 'HapPlant', category: 'iot', stack: ['IoT', 'AI'] },
  { id: 'guidini', title: 'Guidini', category: 'web', stack: ['React'] },
  { id: 'taskManager', title: 'Task Manager', category: 'web', stack: ['HTML', 'CSS'], repository: 'https://github.com/yassiramrani/taskmanager-web' },
];

export const cvProjects = [
  ...featuredProjects,
  ...archiveProjects.filter(({ id }) => ['trauck', 'voicelegacy', 'infraGuard'].includes(id)),
];

export const internships = ['mubea', 'yazaki', 'lear'] as const;
export const highlights = {
  awards: ['merge', 'agorai', 'petyplant', 'happlant'],
  leadership: ['president', 'loop', 'cyber'],
} as const;

export const strengthIds = ['backend', 'frontend', 'data', 'delivery'] as const;
export const certificationIds = ['oracleJava', 'oracleDb', 'python', 'softwareDesign', 'cpp', 'english'] as const;

export const cvToolbox = [
  { id: 'backend', items: ['Java', 'Spring Boot', 'Jakarta EE', 'C#', 'ASP.NET Core', 'FastAPI', 'Node.js'] },
  { id: 'frontend', items: ['Angular', 'React', 'TypeScript', 'JavaScript'] },
  { id: 'data', items: ['Python', 'scikit-learn', 'OpenCV', 'Kafka', 'Spark SQL'] },
  { id: 'tools', items: ['PostgreSQL', 'Oracle', 'MySQL', 'MongoDB', 'SQLite', 'Git', 'Docker', 'Jenkins'] },
];

export const cvEducation = ['engineering', 'prepa'] as const;
export const cvLanguages = [
  { id: 'arabic', level: 'native' },
  { id: 'french', level: 'b2' },
  { id: 'english', level: 'c1' },
] as const;
