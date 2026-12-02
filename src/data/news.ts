import { NewsArticle } from '../types';

export const mockNews: NewsArticle[] = [
  {
    id: 'news-1',
    slug: 'AIRIC-unveils-neurologic-v2-neurips',
    title: 'AIRIC Unveils NeuroLogic-v2 at NeurIPS 2025: Eliminating Hallucinations with Formal Proofs',
    excerpt: 'The breakthrough architecture guarantees zero theoretical hallucination in deductive reasoning tasks, winning international acclaim from research institutions.',
    content: `
# AIRIC Unveils NeuroLogic-v2 at NeurIPS 2025

The **International Research and Innovation and Commercialization Center (AIRIC)** today announced the public release of **NeuroLogic-v2**, an open foundation architecture that marries deep transformer representation capacity with rigorous first-order logic solver constraints.

Led by the AIRIC Directorate and Research Scientist **Mashkurul Alam Ohi**, the research team demonstrated that NeuroLogic-v2 solves one of artificial intelligence's most vexing challenges: uncontrollable hallucinations during multi-step reasoning.

### Key Milestones
- **100% Formal Soundness:** In 10 standard deductive reasoning benchmarks, the model produced zero counter-axiomatic assertions.
- **Open-Source Weight Release:** All model weights (7B, 14B, and 70B parameter models) along with the differentiable SMT kernel have been open-sourced on GitHub and HuggingFace.
- **Industrial Partnerships:** Five major aerospace and biomedical institutions have initiated pilot deployments to verify critical flight checklists and clinical drug dosage formulas.

> "Our aim was not just to make language models slightly more accurate, but to give them mathematical invariants that cannot be violated," noted the AIRIC research team.

The complete paper and benchmark reproduction code are available in the AIRIC Publications and Resources portals.
    `,
    category: 'Research',
    coverImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
    author: 'AIRIC Communications Office',
    authorRole: 'Press & Media Relations',
    publishDate: '2025-12-14',
    featured: true,
    status: 'Published',
    tags: ['AI Safety', 'NeurIPS', 'Neuro-Symbolic', 'Open Source'],
    relatedProjectIds: ['proj-neurosym-core'],
    relatedResearcherIds: ['mashkurul-alam-ohi'],
  },
  {
    id: 'news-2',
    slug: 'laprosplat-surgical-vision-fda-clinical-trial',
    title: 'AIRIC LaproSplat 3D Intraoperative System Enters Multi-Center Hospital Clinical Trials',
    excerpt: 'Our sub-millimeter dynamic Gaussian Splatting system is now being evaluated across three major surgical operating rooms.',
    content: `
# LaproSplat System Enters Multi-Center Clinical Trials

The **Visual Intelligence Group** at AIRIC, under the direction of **Mehadi Talha**, in collaboration with **Mashkurul Alam Ohi**, has achieved a critical translational milestone. The center's proprietary **LaproSplat** intraoperative navigation platform has begun multi-center clinical trials for minimally invasive microsurgery.

### Transforming Intraoperative Surgical Perception
Laparoscopic and robotic surgeons often face severe visual limitations due to soft tissue occlusion and deformation. LaproSplat processes real-time stereoscopic camera feeds at **120 frames per second**, rendering augmented 3D subsurface vascular maps with **0.38mm spatial accuracy**.

The trial will monitor 120 laparoscopic procedures over the next nine months to quantify operative time reduction and patient safety margins.
    `,
    category: 'Collaboration',
    coverImage: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=80',
    author: 'AIRIC Engineering Desk',
    authorRole: 'AI Engineering Team',
    publishDate: '2025-11-20',
    featured: true,
    status: 'Published',
    tags: ['Computer Vision', 'Healthcare AI', 'Clinical Trials', '3D Gaussian Splatting'],
    relatedProjectIds: ['proj-cardiorisk-bd'],
    relatedResearcherIds: ['mehadi-talha'],
  },
  {
    id: 'news-3',
    slug: 'airic-nlp-group-transformer-benchmark-recognition',
    title: 'AIRIC NLP Research Team Recognized for Imbalanced Bengali Text Classification',
    excerpt: 'Research demonstrates optimized deep learning transformer accuracy across low-resource clinical sentiment corpora.',
    content: `
# AIRIC NLP Group Advances Low-Resource Transformer Classification

We are proud to share the work of Research Scientist **Mashkurul Alam Ohi** and Software Engineer **MD. Ahnaf Shahryar Nayem**, presented at the 28th International Conference on Computer and Information Technology (ICCIT).

Their research addresses severe class imbalance in Bengali mental health text classification using calibrated transformer architectures.
    `,
    category: 'Award',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    author: 'AIRIC Newsroom',
    authorRole: 'Editorial Team',
    publishDate: '2025-08-28',
    featured: false,
    status: 'Published',
    tags: ['Awards', 'NLP', 'Mechanistic Interpretability', 'ACL 2025'],
    relatedResearcherIds: ['ahnaf-shahryar-nayem'],
  },
  {
    id: 'news-4',
    slug: 'AIRIC-secures-12m-research-endowment',
    title: 'AIRIC Secures $12M International Research Endowment for Autonomous AI Safety',
    excerpt: 'The landmark endowment will fund 8 new doctoral fellowships, a state-of-the-art compute cluster, and global safety summits.',
    content: `
# $12M International Research Endowment Announced

AIRIC is delighted to announce a **$12 Million multi-year research endowment** established by an international consortium of academic research foundations and technology partners.

The endowment will specifically support:
1. **The AIRIC Frontier Fellowship Program:** 8 fully-funded 4-year doctoral and postdoctoral fellowships.
2. **Next-Gen Compute Infrastructure:** An expansion of 128 additional high-bandwidth accelerator nodes for AI safety experiments.
3. **The Annual Global AI Verification Summit:** Hosted on campus starting Autumn 2026.
    `,
    category: 'Announcement',
    coverImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    author: 'Board of Governors',
    publishDate: '2025-10-05',
    featured: false,
    status: 'Published',
    tags: ['Endowment', 'Fellowships', 'AI Safety', 'Infrastructure'],
  }
];