import courseFullstackReactImg from '../assets/images/course-fullstack-react.jpg';
import courseAiDataImg from '../assets/images/course-ai-data.jpg';
import courseUiuxDesignImg from '../assets/images/course-uiux-design.jpg';
import courseCloudDevopsImg from '../assets/images/course-cloud-devops.jpg';

export type CourseCategory =
  | 'All'
  | 'Software Engineering'
  | 'Data & AI'
  | 'Product & Design'
  | 'Cloud & DevOps';

export interface CourseItem {
  id: string;
  title: string;
  category: Exclude<CourseCategory, 'All'>;
  duration: string;
  internshipLength: string;
  level: string;
  stipend: string;
  image: string;
  skills: string[];
}

export interface InternshipTrack {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  course: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COURSE_CATEGORIES: CourseCategory[] = [
  'All',
  'Software Engineering',
  'Data & AI',
  'Product & Design',
  'Cloud & DevOps',
];

export const COURSES: CourseItem[] = [
  {
    id: 'fullstack-react',
    title: 'Full-Stack React & TypeScript Engineering',
    category: 'Software Engineering',
    duration: '12 Weeks',
    internshipLength: '8-Week Live Internship',
    level: 'Beginner to Job-Ready',
    stipend: 'Performance Stipend',
    image: courseFullstackReactImg,
    skills: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'ai-data-science',
    title: 'Applied AI, Python & Data Analytics',
    category: 'Data & AI',
    duration: '10 Weeks',
    internshipLength: '8-Week Live Internship',
    level: 'Intermediate',
    stipend: 'Performance Stipend',
    image: courseAiDataImg,
    skills: ['Python', 'PyTorch', 'SQL', 'LLM Workflows'],
  },
  {
    id: 'uiux-brand',
    title: 'UI/UX Product Design & Brand Strategy',
    category: 'Product & Design',
    duration: '8 Weeks',
    internshipLength: '6-Week Studio Internship',
    level: 'All Levels',
    stipend: 'Portfolio + Stipend',
    image: courseUiuxDesignImg,
    skills: ['Figma', 'Design Systems', 'UX Research', 'Prototyping'],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Architecture & DevOps Automation',
    category: 'Cloud & DevOps',
    duration: '10 Weeks',
    internshipLength: '8-Week Live Internship',
    level: 'Intermediate',
    stipend: 'Performance Stipend',
    image: courseCloudDevopsImg,
    skills: ['Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Aarav Mehta',
    role: 'Frontend Engineer Intern -> Full-Time',
    company: 'FinStack Labs',
    course: 'Full-Stack React & TypeScript',
    quote:
      'The 8-week internship after certification made all the difference. I walked into interviews with real production PRs and a verified Code:HiveS credential.',
  },
  {
    id: 't2',
    name: 'Sneha Nair',
    role: 'Product Designer',
    company: 'PixelCraft Studio',
    course: 'UI/UX Product Design & Brand Strategy',
    quote:
      'Code:HiveS turned my class projects into a real client-ready portfolio. My mentor reviewed every component and helped me land my first offer.',
  },
  {
    id: 't3',
    name: 'Marcus Vance',
    role: 'Associate Cloud Engineer',
    company: 'Nimbus Systems',
    course: 'Cloud Architecture & DevOps',
    quote:
      'Instead of watching endless videos, we deployed live services in teams. Standing out in technical rounds was effortless.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Are internships guaranteed for every certified student?',
    answer:
      'Yes. Every student who completes their certification coursework and passes the capstone evaluation is placed into a 6-to-8 week mentored internship track with our partner startups or studio teams.',
  },
  {
    id: 'f2',
    question: 'Are the Code:HiveS certifications verifiable by employers?',
    answer:
      'Every graduate receives a tamper-evident digital certificate with a unique verification ID, project portfolio link, and mentor endorsement letter.',
  },
  {
    id: 'f3',
    question: 'Can college students join alongside their university classes?',
    answer:
      'Yes! Live mentorship sessions and sprint reviews are scheduled on evenings and weekends, with flexible asynchronous labs so you can balance university exams.',
  },
  {
    id: 'f4',
    question: 'Do internships offer stipends or remote flexibility?',
    answer:
      'All internship tracks are 100% remote-friendly (with optional hybrid hubs) and top-performing interns qualify for monthly stipends and pre-placement full-time offers.',
  },
];
