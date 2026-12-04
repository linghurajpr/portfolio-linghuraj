/**
 * Central content source for the entire portfolio.
 * Edit values here to update the site. No component changes required.
 */

export const profile = {
  name: 'Linghuraj Periyaswamy Ramani',
  role: 'Aspiring AI Systems & Security Engineer',
  // Editable placeholder links — replace with your real URLs.
  email: 'linghurajpr@gmail.com',
  photo: '/profile.png',
  location: 'Paris, France',
  taglines: ['Artificial Intelligence', 'Computer Vision', 'AI Agents', 'Generative AI'],
  specialties: ['Computer Vision', 'Generative AI', 'Machine Learning'],
  socials: {
    github: 'https://github.com/linghurajpr', // TODO: replace with your GitHub URL
    linkedin: "https://www.linkedin.com/in/linghuraj-p-r", // TODO: replace with your LinkedIn URL
  },
  githubUsername: 'linghurajpr', 
} as const

export const about = {
  headline: 'Building practical AI at the intersection of vision, language, and human needs.',
  paragraphs: [
    'I’m an Information Technology graduate currently pursuing an MSc in Artificial Intelligence Systems at EPITA in Paris. I’m interested in turning advances in AI into thoughtful, useful systems.',
    'Across computer vision, generative AI, and intelligent automation, I’ve worked on projects ranging from assistive tools and traffic systems to interior design and edge-AI prototypes. I enjoy the full journey—from framing a problem and integrating models to shaping a clear, reliable user experience.',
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

export type Certification = {
  title: string
  issuer: string
  issued: string
  expires?: string
  credentialId: string
  credentialUrl: string
  description?: string
}

export const certifications: Certification[] = [
  {
    title: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
    issuer: 'Oracle',
    issued: 'November 2026',
    expires: 'November 2028',
    credentialId: 'E491C331E01E47D9E3AED16E422D3A619E5B856AC73FE6301F0C56504FCE49DD',
    credentialUrl:
      'https://catalog-education.oracle.com/pls/certview/sharebadge?id=E491C331E01E47D9E3AED16E422D3A619E5B856AC73FE6301F0C56504FCE49DD',
    description:
      'Scored 98%. Demonstrated foundational knowledge of AI, machine learning, deep learning, generative AI, LLMs, prompt engineering, RAG, and Oracle Cloud Infrastructure AI services.',
  },
  {
    title: 'Datadog API: Automation and Infrastructure as Code',
    issuer: 'Datadog',
    issued: 'November 2026',
    credentialId: '8xzoyuwnrb',
    credentialUrl: 'https://learn.datadoghq.com/certificates/8xzoyuwnrb',
  },
  {
    title: 'AI Agents 101: Building AI Agents with MCP and Open-Source Inference',
    issuer: 'AMD',
    issued: 'November 2026',
    credentialId: 'B11766A491AB42A8ADBFD40DC7278F95166281',
    credentialUrl:
      'https://academy.amd.com/certs/31042/B11766A491AB42A8ADBFD40DC7278F95166281.pdf',
  },
  {
    title: 'Agents and Workflows',
    issuer: 'OpenAI',
    issued: 'October 2026',
    expires: 'April 2027',
    credentialId: 'bd578ec311b17d4e8d9bf8caad8c734686ce0814e83503e6a8723b5903587c93',
    credentialUrl:
      'https://oaiacademy.credential.net/facedcbd-d6ac-4ef5-b705-72857aa9523c?key=bd578ec311b17d4e8d9bf8caad8c734686ce0814e83503e6a8723b5903587c93',
  },
  {
    title: 'Introduction to Deep Agents',
    issuer: 'LangChain',
    issued: 'October 2026',
    expires: 'October 2028',
    credentialId: 'keqif6xemo',
    credentialUrl: 'https://academy.langchain.com/certificates/keqif6xemo',
  },
  {
    title: 'The Agent on Docker',
    issuer: 'Datadog',
    issued: 'October 2026',
    credentialId: 'dwf0fxpqou',
    credentialUrl: 'https://learn.datadoghq.com/certificates/dwf0fxpqou',
  },
  {
    title: 'Introduction to Monitoring AWS',
    issuer: 'Datadog',
    issued: 'October 2026',
    credentialId: 'z5yplqozlp',
    credentialUrl: 'https://learn.datadoghq.com/certificates/z5yplqozlp',
  },
  {
    title: 'Introduction to Observability',
    issuer: 'Datadog',
    issued: 'October 2026',
    credentialId: 'iqhyau9qp2',
    credentialUrl: 'https://learn.datadoghq.com/certificates/iqhyau9qp2',
  },
]

export type Project = {
  slug: string
  title: string
  tagline: string
  image?: string
  period?: string
  context?: string
  badge?: string
  tags: string[]
  overview: string
  problem: string
  solution: string
  architecture: string[]
  techStack: string[]
  challenges: string[]
  results: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    slug: 'echosight',
    title: 'EchoSight',
    tagline: 'An offline edge-AI prototype built at a Paris defense-tech hackathon.',
    image: '/projects/echosight.svg',
    period: 'November 2026',
    context: 'European Defense Tech Hackathon · Paris',
    badge: '48-hour Hackathon Project',
    tags: ['Edge AI', 'Computer Vision', 'ONNX Runtime', 'Python'],
    overview:
      'A hackathon prototype exploring how on-device audio and visual sensing can support offline drone awareness in environments without cloud connectivity.',
    problem:
      'The project explored how an edge-AI prototype could provide local situational awareness when network access is unavailable or unsuitable.',
    solution:
      'Built a 48-hour demo combining on-device audio classification with camera-assisted computer vision, designed to operate locally without cloud dependencies.',
    architecture: [
      'Explored audio and visual sensing as complementary inputs for an edge-AI prototype',
      'Kept model inference and demo processing on-device',
      'Designed the prototype to continue operating without cloud connectivity',
    ],
    techStack: ['Python', 'ONNX Runtime', 'Ultralytics YOLO', 'OpenCV', 'Librosa', 'Flask'],
    challenges: [
      'Integrating multiple sensing modalities within a short hackathon timeframe',
      'Designing an offline-first prototype for constrained edge environments',
      'Maintaining useful behavior when visual input is limited',
    ],
    results: [
      'Completed a prototype during the 48-hour European Defense Tech Hackathon in Paris',
      'Demonstrated a local, offline edge-AI workflow',
    ],
  },
  {
    slug: 'pedestrian-aware-traffic-signal',
    title: 'AI-Powered Pedestrian-Aware Traffic Signal System',
    tagline: 'Adaptive traffic signals that prioritize pedestrian safety in real time.',
    image: '/projects/traffic-signal.png',
    period: 'February 2025 – May 2025',
    context: 'Sri Shakthi Institute of Engineering and Technology',
    badge: 'Patent · IN-202541053598-A',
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
      'Filed as patent application IN-202541053598-A',
      'Demonstrated reduced pedestrian wait times in simulation',
      'Robust detection across day and night test footage',
    ],
  },
  {
    slug: 'interior-diffusion',
    title: 'InteriorDiffusion',
    tagline: 'Generative AI that reimagines interior spaces from a single photo.',
    image: '/projects/interior-diffusion.png',
    period: 'January 2026 – April 2026',
    context: 'Sri Shakthi Institute of Engineering and Technology',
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
  },
  {
    slug: 'ai-blindassist',
    title: 'AI-BlindAssist',
    tagline: 'Wearable assistive AI that narrates the world for the visually impaired.',
    image: '/projects/blind-assist.png',
    period: 'November 2025 – December 2025',
    context: 'Sri Shakthi Institute of Engineering and Technology',
    badge: 'Patent · IN-202541123997-A',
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
  },
  {
    slug: 'cattle-behavior-detection',
    title: 'Cattle Behavior Detection System',
    tagline: 'A computer-vision platform for monitoring livestock behavior and welfare.',
    image: '/projects/cattle-behavior.svg',
    period: 'October 2024 – November 2024',
    context: 'Sri Shakthi Institute of Engineering and Technology',
    tags: ['Python', 'Flask', 'YOLOv5', 'OpenCV', 'AWS'],
    overview:
      'A real-time livestock monitoring system that uses computer vision to track cattle behavior, identify anomalies, and support animal welfare.',
    problem:
      'Manual livestock monitoring makes it difficult to continuously track movement and quickly notice behavior that may need attention.',
    solution:
      'Built a Flask-based platform using YOLOv5 to analyze cattle activity, provide live updates and alerts, and retain historical monitoring data.',
    architecture: [
      'Video input and image processing for livestock monitoring',
      'YOLOv5-based behavior and movement analysis',
      'Flask web application for live status and historical records',
      'AWS included in the project technology stack',
    ],
    techStack: ['Python', 'Flask', 'YOLOv5', 'OpenCV', 'AWS'],
    challenges: [
      'Monitoring animal movement continuously in changing environments',
      'Making behavior information accessible through a simple web interface',
      'Presenting live updates alongside historical observations',
    ],
    results: [
      'Delivered a monitoring platform with real-time updates and alerts',
      'Added historical data to support livestock behavior review',
    ],
    github: 'https://github.com/linghurajpr/stock-detection',
  },
  {
    slug: 'car-rental-management-system',
    title: 'Car Rental Management System',
    tagline: 'A web platform for car bookings, rental tracking, and administration.',
    image: '/projects/car-rental.svg',
    period: 'December 2023 – March 2024',
    context: 'Sri Shakthi Institute of Engineering and Technology',
    tags: ['PHP', 'HTML', 'CSS', 'MySQL', 'MongoDB'],
    overview:
      'A web-based car rental platform supporting customer bookings, user authentication, rental tracking, and administrative workflows.',
    problem:
      'Car rental bookings and operational records can be difficult to manage when customer, payment, and vehicle information is spread across separate processes.',
    solution:
      'Built a PHP web application with booking and rental tracking, supported by MySQL and MongoDB storage and an admin dashboard for rental, payment, and customer records.',
    architecture: [
      'PHP frontend for browsing and booking rental vehicles',
      'User authentication and rental tracking',
      'MySQL and MongoDB data storage',
      'Admin dashboard for rentals, payments, and customer records',
    ],
    techStack: ['PHP', 'HTML', 'CSS', 'MySQL', 'MongoDB'],
    challenges: [
      'Connecting booking workflows with rental and customer records',
      'Supporting administrative visibility into payments and rentals',
      'Keeping the customer booking experience straightforward',
    ],
    results: [
      'Implemented booking, authentication, and rental tracking workflows',
      'Provided an admin dashboard for operational records',
    ],
  },
  {
    slug: 'smart-classroom',
    title: 'Smart Classroom',
    tagline: 'A student management platform for tracking progress and supporting learners.',
    image: '/projects/smart-classroom.svg',
    period: 'June 2023 – August 2023',
    context: 'Sri Shakthi Institute of Engineering and Technology',
    tags: ['Python', 'Django', 'Student Management', 'Data Tracking'],
    overview:
      'A student management system designed to track academic progress, identify students who may need support, and help educators coordinate mentoring and counseling.',
    problem:
      'Educators need a clear way to follow student progress and identify opportunities for timely, personalized support.',
    solution:
      'Developed a Django platform for tracking progress and surfacing early indicators, with support workflows for mentoring, counseling, and peer support.',
    architecture: [
      'Django application for student and academic information',
      'Progress tracking and data-driven review',
      'Support workflows for mentoring, counseling, and peer support',
      'Personalized learning pathway coordination',
    ],
    techStack: ['Python', 'Django'],
    challenges: [
      'Making student progress visible in a useful and timely way',
      'Connecting academic tracking with support interventions',
      'Designing for inclusive and personalized learning support',
    ],
    results: [
      'Created a platform to track student progress and engagement',
      'Included workflows for early support and personalized learning',
    ],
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
    number: 'IN-202541053598-A',
    description:
      'A computer-vision system that adapts traffic signal timing in real time based on detected pedestrians and vehicles to improve safety and flow.',
    status: 'Filed',
  },
  {
    title: 'AI-BlindAssist: Intelligent Vision and Voice-Based Assistant for the Visually Impaired',
    number: 'IN-202541123997-A',
    description:
      'An AI-powered assistant integrating computer vision and speech processing to support real-time environmental awareness for visually impaired users.',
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
    location: 'Paris, France',
    note: 'Currently pursuing',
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
  'Three patent applications in applied AI (traffic systems, assistive vision, and generative interior design)',
  'Currently pursuing an MSc in Artificial Intelligence Systems at EPITA in Paris, France',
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

CERTIFICATIONS
${certifications.map((c) => `- ${c.title}, ${c.issuer} (${c.issued})`).join('\n')}

ACHIEVEMENTS
${achievements.map((a) => `- ${a}`).join('\n')}

CAREER GOAL
To grow as an Artificial Intelligence Engineer specializing in computer vision, generative AI, and intelligent automation, and to build production-grade AI systems.`
}
