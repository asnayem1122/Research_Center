import { ResearchArea } from '../types';

export const mockResearchAreas: ResearchArea[] = [
  {
    id: 'ai-core',
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence & Foundations',
    shortDescription: 'Theoretical foundations, probabilistic reasoning, neuro-symbolic AI, and autonomous decision systems.',
    description: 'Our AI Foundations group explores the fundamental mathematics, architectures, and theoretical bounds of artificial intelligence. We focus on bridging deep learning with formal logic, explainable reasoning models, and verifiable algorithmic alignment for safety-critical applications.',
    iconName: 'Brain',
    leadResearcherId: 'mashkurul-alam-ohi',
    publicationCount: 1,
    projectCount: 14,
    technologies: ['Neuro-Symbolic Reasoning', 'Deep Learning', 'Transformers', 'Explainable AI', 'Multimodal Intelligence'],
    objectives: [
      'Establish provably robust neural architectures resistant to hallucinations and bias.',
      'Deploy localized healthcare and vector-borne outbreak early-warning AI platforms.',
      'Build inclusive digital learning and precision agricultural intelligence systems.'
    ],
    achievements: [
      'Published mental health transformer classification in IEEE ICCIT 2024.',
      'Constructed CardioRisk-BD multimodal longitudinal cardiovascular risk framework.',
      'Directing 14 active interdisciplinary applied research and innovation initiatives.'
    ],
    heroImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'healthcare-ai',
    slug: 'healthcare-ai',
    title: 'Healthcare AI & Precision Medicine',
    shortDescription: 'Longitudinal cardiovascular telemetry, smart health cards, and epidemiological outbreak prediction.',
    description: 'Developing proactive biomedical AI algorithms, non-invasive wearable sensors, and low-cost smart card electronic health record systems to transform emergency triage and patient care.',
    iconName: 'Activity',
    leadResearcherId: 'mashkurul-alam-ohi',
    publicationCount: 1,
    projectCount: 6,
    technologies: ['Multimodal Biomedical AI', 'Wearable MXene Sensors', 'Epidemiological Telemetry', 'Smart Card EMR'],
    objectives: [
      'Achieve real-time early warning for cardiac arrhythmia and acute cardiovascular events.',
      'Deploy ward-level dengue outbreak spatiotemporal predictive models.',
      'Democratize portable universal digital health card access in rural healthcare nodes.'
    ],
    achievements: [
      'Pioneered CardioRisk-BD and WearCardio-BD longitudinal patient registries.',
      'Engineered UHCard-BD microchip universal digital health card architecture.'
    ],
    heroImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
  },
];
