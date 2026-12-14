export interface SkillItem {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend & Databases' | 'Tools';
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  responsibilities: string[];
  skillsLearned: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  detailedOverview: string;
  keyHighlights: string[];
  technologies: string[];
  imageUrl: string;
  imageAlt: string;
  githubUrl: string;
}

export interface AchievementItem {
  id: string;
  category: string;
  title: string;
  issuerOrContext: string;
  yearOrStatus: string;
  description: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  location: string;
  availabilityNote: string;
}

export interface PortfolioData {
  experience: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  contact: ContactInfo;
}

export const HERO_PORTRAIT_URL =
  '/assets/aistudio/Elegant_Maroon_Ribbon_Portrait_fad653e5.png';

export const SKILLS_DATA: SkillItem[] = [
  { name: 'C', category: 'Languages' },
  { name: 'C++', category: 'Languages' },
  { name: 'JavaScript', category: 'Languages' },
  { name: 'HTML', category: 'Frontend' },
  { name: 'CSS', category: 'Frontend' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'Flask', category: 'Backend & Databases' },
  { name: 'MySQL', category: 'Backend & Databases' },
  { name: 'MongoDB', category: 'Backend & Databases' },
  { name: 'VS Code', category: 'Tools' },
  { name: 'Git', category: 'Tools' },
  { name: 'GitHub', category: 'Tools' },
];

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  experience: [
    {
      id: 'exp-ideal-formatic',
      organization: 'Ideal Formatic Institute of Technology, Salem',
      role: 'Full Stack Web Development Intern',
      duration: 'June 2026 · 17-Day Intensive Internship',
      responsibilities: [
        'Completed a 17-day intensive internship, gaining practical exposure to frontend and backend web development workflows and the end-to-end process of building web-based applications.',
        'Applied core web fundamentals using HTML, CSS, JavaScript, and database integration concepts to structure responsive interfaces and handle application data.',
      ],
      skillsLearned: [
        'HTML',
        'CSS',
        'JavaScript',
        'Frontend & Backend Workflows',
        'Database Integration',
      ],
    },
  ],
  projects: [
    {
      id: 'foodbridge-ai',
      title: 'FoodBridge AI',
      subtitle: 'Smart Food Waste Management',
      description:
        'Developed a food donation platform concept designed to connect food donors with people in need and reduce avoidable food waste.',
      detailedOverview:
        'FoodBridge AI streamlines surplus food redistribution through dedicated donor and receiver workflows backed by a structured MongoDB and Flask architecture.',
      keyHighlights: [
        'Architected separate donor and receiver workflows covering food listing, donation details, and food-request handling across the user interface.',
        'Integrated a web application architecture backed by a MongoDB database and a Flask service component to support structured food management.',
        'Designed to connect food donors with people in need and reduce avoidable food waste.',
      ],
      technologies: ['React', 'MongoDB', 'Flask'],
      imageUrl: '/src/assets/images/foodbridge_ai_showcase_1797255752745.jpg',
      imageAlt: 'Overhead editorial photography of fresh produce and artisan bread baskets for FoodBridge AI',
      githubUrl: 'https://github.com/PoorvikaNatarajan',
    },
    {
      id: 'plant-disease-detection',
      title: 'Plant Disease Detection Using AI',
      subtitle: 'Deep Learning Leaf Image Classifier',
      description:
        'Developed an AI-based plant disease identification project that analyzes uploaded leaf images and classifies them into possible disease categories.',
      detailedOverview:
        'An automated plant health diagnostic tool powered by a Convolutional Neural Network (CNN) built with TensorFlow/Keras to help identify leaf diseases early alongside practical remediation guidance.',
      keyHighlights: [
        'Implemented an image-classification pipeline using a Convolutional Neural Network (CNN) built with TensorFlow/Keras.',
        'Analyzes uploaded leaf images and classifies them into possible disease categories.',
        'Designed the output presentation to simplify early disease identification by displaying the detected condition alongside likely causes and suggested remedies.',
      ],
      technologies: ['Deep Learning', 'CNN', 'TensorFlow/Keras'],
      imageUrl: '/src/assets/images/plant_disease_showcase_1797255753939.jpg',
      imageAlt: 'Macro botanical photography of lush green leaves for Plant Disease Detection Using AI',
      githubUrl: 'https://github.com/PoorvikaNatarajan',
    },
  ],
  achievements: [
    {
      id: 'ach-school-merit',
      category: 'Academic Achievement',
      title: 'Class 12 (91%) & Class 10 (92%) Academic Excellence',
      issuerOrContext: 'Sri Sarada Vidyalaya',
      yearOrStatus: '91% in Class 12 · 92% in Class 10',
      description:
        'Scored 91% in Class 12 Higher Secondary and 92% in Class 10 Secondary examinations at Sri Sarada Vidyalaya.',
    },
    {
      id: 'ach-internship-completion',
      category: 'Internship Milestone',
      title: '17-Day Full Stack Web Development Internship',
      issuerOrContext: 'Ideal Formatic Institute of Technology, Salem',
      yearOrStatus: 'June 2026',
      description:
        'Completed intensive hands-on training covering end-to-end frontend and backend web workflows, responsive UI design, and database integration.',
    },
  ],
  contact: {
    email: 'poorvikajeevan@gmail.com',
    phone: '+91 7550355300',
    linkedinUrl: 'https://www.linkedin.com/in/poorvika-natarajan-a83ba9383',
    githubUrl: 'https://github.com/PoorvikaNatarajan',
    location: 'Karpagam Institute of Technology, Coimbatore',
    availabilityNote:
      'Open to software development internships, full-stack web projects, and collaborative learning opportunities.',
  },
};

const STORAGE_KEY = 'poorvika_portfolio_data_v3';

export function loadPortfolioData(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      experience:
        Array.isArray(parsed.experience) && parsed.experience.length > 0
          ? parsed.experience
          : DEFAULT_PORTFOLIO_DATA.experience,
      projects:
        Array.isArray(parsed.projects) && parsed.projects.length > 0
          ? parsed.projects
          : DEFAULT_PORTFOLIO_DATA.projects,
      achievements:
        Array.isArray(parsed.achievements) && parsed.achievements.length > 0
          ? parsed.achievements
          : DEFAULT_PORTFOLIO_DATA.achievements,
      contact: parsed.contact
        ? { ...DEFAULT_PORTFOLIO_DATA.contact, ...parsed.contact }
        : DEFAULT_PORTFOLIO_DATA.contact,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export function savePortfolioData(data: PortfolioData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or private mode failures gracefully
  }
}

export function resetPortfolioData(): PortfolioData {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_PORTFOLIO_DATA;
}
