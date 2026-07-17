/**
 * Central content source for the entire portfolio.
 * Edit values here to update the site. No component changes required.
 */

export const profile = {
  name: 'LINGHURAJ P R',
  role: 'Aspiring AI Systems & Security Engineer',
  // Editable placeholder links — replace with your real URLs.
  email: 'linghurajpr@gmail.com',
  resumeUrl: '/resume.pdf',
  photo: '/profile.png',
  location: 'India → Paris, France',
  taglines: ['Artificial Intelligence', 'Computer Vision', 'AI Agents', 'Generative AI'],
  specialties: ['Computer Vision', 'Generative AI', 'Machine Learning'],
  socials: {
    github: 'https://github.com/linghurajpr', // TODO: replace with your GitHub URL
    linkedin: "https://www.linkedin.com/in/linghuraj-p-r", // TODO: replace with your LinkedIn URL
  },
  githubUsername: 'linghurajpr', 
} as const

export const about = {
  headline: 'Building intelligent systems that see, understand, and act.',
  paragraphs: [
    'I am an aspiring AI Systems & Security Engineer who completed a Bachelor of Technology in Information Technology, and I will pursue an MSc in Artificial Intelligence Systems at EPITA School of Engineering and Computer Science, France.',
    'My work sits at the intersection of computer vision, generative AI, and intelligent automation — from patent-backed traffic systems to diffusion-based design tools and assistive technology for the visually impaired.',
  ],
  interests: [
    'Artificial Intelligence',
    'Computer Vision',
    'Machine Learning',
    'Generative AI',
    'AI Agents',
    'Intelligent Automation',
  ],
} as const

export type SkillGroup = {
  category: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming',
    skills: ['Python', 'Java', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'Frameworks',
    skills: ['Django', 'Flask', 'FastAPI', 'React', 'Next.js'],
  },
  {
    category: 'AI & Machine Learning',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'YOLOv5',
      'YOLOv8',
      'PyTorch',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Scikit-learn',
    ],
  },
  {
    category: 'Generative AI',
    skills: ['Diffusion Models', 'Prompt Engineering', 'AI Agents', 'OpenAI API', 'n8n'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman', 'VS Code'],
  },
]

export type Project = {
  slug: string
  title: string
  tagline: string
  image: string
  badge?: string
  tags: string[]
  overview: string
  problem: string
  solution: string
  architecture: string[]
  techStack: string[]
  challenges: string[]
  results: string[]
  github: string
  demo: string
}

export const projects: Project[] = [
  {
    slug: 'pedestrian-aware-traffic-signal',
    title: 'AI-Powered Pedestrian-Aware Traffic Signal System',
    tagline: 'Adaptive traffic signals that prioritize pedestrian safety in real time.',
    image: '/projects/traffic-signal.png',
    badge: 'Patent · Docket No. 55345',
    tags: ['Python', 'YOLOv8', 'Flask', 'OpenCV'],
    overview:
      'A computer-vision system that detects pedestrians and vehicles at intersections and dynamically adapts signal timing to reduce wait times and improve pedestrian safety.',
    problem:
      'Fixed-timer traffic signals ignore real-world conditions, leaving pedestrians waiting at empty crossings and creating unsafe situations at busy ones.',
    solution:
      'Real-time detection of pedestrians and vehicles using YOLOv8, feeding an adaptive control policy that adjusts signal phases based on live demand while guaranteeing safe crossing windows.',
    architecture: [
      'Camera feed ingestion and frame pre-processing with OpenCV',
      'YOLOv8 object detection for pedestrians and vehicles',
      'Adaptive signal-timing decision engine',
      'Flask service exposing state and control endpoints',
      'Monitoring dashboard for live intersection status',
    ],
    techStack: ['Python', 'YOLOv8', 'OpenCV', 'Flask', 'NumPy'],
    challenges: [
      'Maintaining reliable detection under varying lighting and weather',
      'Balancing vehicle throughput with guaranteed pedestrian safety windows',
      'Keeping inference latency low enough for real-time control',
    ],
    results: [
      'Filed as a patent (Docket No. 55345)',
      'Demonstrated reduced pedestrian wait times in simulation',
      'Robust detection across day and night test footage',
    ],
    github: 'https://github.com/linghurajpr', // TODO: replace
    demo: '#', // TODO: replace with live demo URL
  },
  {
    slug: 'interior-diffusion',
    title: 'InteriorDiffusion',
    tagline: 'Generative AI that reimagines interior spaces from a single photo.',
    image: '/projects/interior-diffusion.png',
    badge: 'Patent · Docket No. 56302',
    tags: ['Next.js', 'FastAPI', 'PyTorch', 'Diffusers'],
    overview:
      'A generative interior-design tool that transforms a room photo into multiple redesigned variations using diffusion models, guided by user style prompts.',
    problem:
      'Interior redesign is slow and expensive, and most people cannot visualize how a space could look before committing to changes.',
    solution:
      'A diffusion-based pipeline that preserves room geometry while restyling surfaces, furniture, and lighting according to natural-language prompts, served through a fast web experience.',
    architecture: [
      'Next.js frontend for uploads, prompts, and results',
      'FastAPI inference gateway',
      'PyTorch + Diffusers generation pipeline with conditioning',
      'Structure-preserving guidance to retain room layout',
      'Asynchronous job handling for generation requests',
    ],
    techStack: ['Next.js', 'FastAPI', 'PyTorch', 'Diffusers', 'Python'],
    challenges: [
      'Preserving spatial structure while restyling surfaces',
      'Controlling generation quality and consistency across variations',
      'Optimizing inference throughput for a responsive UX',
    ],
    results: [
      'Filed as a patent (Docket No. 56302)',
      'Generates multiple coherent design variations per room',
      'End-to-end pipeline from photo upload to rendered results',
    ],
    github: 'https://github.com/linghurajpr', // TODO: replace
    demo: '#', // TODO: replace with live demo URL
  },
  {
    slug: 'ai-blindassist',
    title: 'AI-BlindAssist',
    tagline: 'Wearable assistive AI that narrates the world for the visually impaired.',
    image: '/projects/blind-assist.png',
    badge: 'Computer Vision · Speech',
    tags: ['Python', 'YOLO', 'OpenCV', 'Speech Processing'],
    overview:
      'An assistive system that detects obstacles and objects in a user\u2019s path and delivers spoken guidance to help visually impaired users navigate safely.',
    problem:
      'Visually impaired individuals face constant navigation risks and lack affordable, real-time environmental awareness tools.',
    solution:
      'A vision pipeline detects and localizes objects and obstacles, then a speech layer converts detections into concise, prioritized audio cues in real time.',
    architecture: [
      'Live camera capture and pre-processing with OpenCV',
      'YOLO object detection for obstacles and objects',
      'Priority logic to surface the most relevant hazards',
      'Text-to-speech feedback layer for spoken guidance',
    ],
    techStack: ['Python', 'YOLO', 'OpenCV', 'Speech Processing'],
    challenges: [
      'Prioritizing which detections to announce without overwhelming the user',
      'Keeping the full detect-to-speech loop low-latency',
      'Ensuring clarity of audio guidance in noisy environments',
    ],
    results: [
      'Real-time obstacle detection with spoken feedback',
      'Prioritized cue system focused on user safety',
      'Prototype validated on common indoor and outdoor objects',
    ],
    github: 'https://github.com/linghurajpr', // TODO: replace
    demo: '#', // TODO: replace with live demo URL
  },
  {
    slug: 'sentiment-analysis',
    title: 'Sentiment Analysis',
    tagline: 'NLP pipeline that classifies opinion and tone at scale.',
    image: '/projects/sentiment-analysis.png',
    badge: 'NLP',
    tags: ['Python', 'Django', 'VADER', 'NLP'],
    overview:
      'A natural-language processing application that analyzes text and classifies sentiment as positive, neutral, or negative, presented through a clean web interface.',
    problem:
      'Organizations struggle to quickly understand the sentiment behind large volumes of user feedback and text.',
    solution:
      'A VADER-based sentiment engine wrapped in a Django application that ingests text, scores it, and visualizes aggregated sentiment insights.',
    architecture: [
      'Text ingestion and cleaning pipeline',
      'VADER-based sentiment scoring',
      'Django backend and views',
      'Result visualization and aggregation layer',
    ],
    techStack: ['Python', 'Django', 'VADER', 'NLP'],
    challenges: [
      'Handling nuance such as sarcasm and mixed sentiment',
      'Normalizing noisy, informal text input',
      'Presenting aggregate insights clearly',
    ],
    results: [
      'Accurate three-class sentiment classification',
      'Interactive web interface for analysis',
      'Aggregated insights across text batches',
    ],
    github: 'https://github.com/linghurajpr', // TODO: replace
    demo: '#', // TODO: replace with live demo URL
  },
]

export type Patent = {
  title: string
  number: string
  description: string
  status: string
}

export const patents: Patent[] = [
  {
    title: 'AI-Powered Pedestrian-Aware Traffic Signal System',
    number: 'Docket No. 55345',
    description:
      'A computer-vision system that adapts traffic signal timing in real time based on detected pedestrians and vehicles to improve safety and flow.',
    status: 'Filed',
  },
  {
    title: 'InteriorDiffusion',
    number: 'Docket No. 56302',
    description:
      'A generative diffusion pipeline that redesigns interior spaces from a photograph while preserving room structure.',
    status: 'Filed',
  },
]

export type EducationItem = {
  degree: string
  field: string
  institution: string
  location?: string
  note?: string
  current?: boolean
}

export const education: EducationItem[] = [
  {
    degree: 'MSc, Artificial Intelligence Systems',
    field: 'Artificial Intelligence',
    institution: 'EPITA School of Engineering and Computer Science',
    location: 'France',
    note: 'Incoming Student',
    current: true,
  },
  {
    degree: 'Bachelor of Technology',
    field: 'Information Technology',
    institution: 'Sri Shakthi Institute of Engineering and Technology',
    location: 'India',
  },
]

export const achievements: string[] = [
  'Two patents filed in applied AI (traffic systems and generative interior design)',
  'Admitted to MSc in Artificial Intelligence Systems at EPITA, France',
  'Built end-to-end computer vision and generative AI systems from research to prototype',
]

/** Compact context used to ground the AI assistant. */
export function buildAssistantContext(): string {
  const projectSummaries = projects
    .map(
      (p) =>
        `- ${p.title}${p.badge ? ` (${p.badge})` : ''}: ${p.overview} Tech: ${p.techStack.join(', ')}.`,
    )
    .join('\n')

  const skillSummaries = skillGroups
    .map((g) => `- ${g.category}: ${g.skills.join(', ')}`)
    .join('\n')

  const educationSummaries = education
    .map((e) => `- ${e.degree} in ${e.field}, ${e.institution}${e.location ? `, ${e.location}` : ''}${e.note ? ` (${e.note})` : ''}`)
    .join('\n')

  const patentSummaries = patents
    .map((p) => `- ${p.title} (${p.number}) — ${p.status}: ${p.description}`)
    .join('\n')

  return `PROFILE
Name: ${profile.name}
Role: ${profile.role}
Specialties: ${profile.specialties.join(', ')}
Location: ${profile.location}

ABOUT
${about.paragraphs.join('\n')}
Interests: ${about.interests.join(', ')}

SKILLS
${skillSummaries}

PROJECTS
${projectSummaries}

PATENTS
${patentSummaries}

EDUCATION
${educationSummaries}

ACHIEVEMENTS
${achievements.map((a) => `- ${a}`).join('\n')}

CAREER GOAL
To grow as an Artificial Intelligence Engineer specializing in computer vision, generative AI, and intelligent automation, and to build production-grade AI systems.`
}
