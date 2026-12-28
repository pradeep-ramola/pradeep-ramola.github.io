export interface Project {
  id: string;
  title: string;
  summary: string;
  technologies: string[];
  github?: string;
  context?: string;
}

const gh = 'https://github.com/pradeep-ramola';

export const flagship = {
  title: 'AI-Native Delivery Control Tower',
  summary:
    'A release pipeline run by AI agents, with a person in charge. Agents plan a change, write the patch, review it and score its risk. A policy gate then approves it, blocks it, or sends it to a human.',
  points: [
    'Six agents: planner, coder, reviewer, security, release and incident',
    'Every risk score is itemized, so you can see why a run was stopped',
    'Simulated canary telemetry, with rollback on a policy breach or by hand',
    'Runs offline with deterministic agents, or on local models through Ollama',
  ],
  technologies: ['Python', 'FastAPI', 'Streamlit', 'Ollama', 'SQLite'],
  github: `${gh}/ai-native-delivery-control-tower`,
};

export const copilot = {
  title: 'Customer Re-Engagement Copilot',
  summary:
    'An eight-step LangGraph workflow that picks which past customers to contact, drafts the email or SMS, and checks consent before anything is approved. Sending is mocked.',
  weights: [
    { label: 'Product similarity', value: 35 },
    { label: 'Purchase recency', value: 25 },
    { label: 'Purchase frequency', value: 20 },
    { label: 'Lifetime value', value: 10 },
    { label: 'Engagement', value: 10 },
  ],
  technologies: ['LangGraph', 'FastAPI', 'Next.js', 'Postgres', 'pgvector'],
  github: `${gh}/customer-reengagement-copilot`,
};

export const bert = {
  title: 'Hate Speech Classifier with LoRA',
  summary:
    'Fine-tuned BERTweet on the THOS Twitter dataset, raising test macro F1 from 0.6486 to 0.6848. The LoRA version keeps 98.3% of full fine-tuning performance.',
  technologies: ['PyTorch', 'Hugging Face', 'PEFT'],
  github: `${gh}/bert-fine-tuning-`,
};

export const moreProjects: Project[] = [
  {
    id: 'tinygpt',
    title: 'TinyGPT',
    summary:
      'A 145K-parameter GPT written from scratch and trained on TinyShakespeare, taking validation loss from 3.185 to 2.725.',
    technologies: ['PyTorch', 'Transformers'],
  },
  {
    id: 'vit',
    title: 'Vision Transformer',
    summary:
      'A Vision Transformer from scratch on CIFAR-10, with ablations over patch size, depth and positional encoding, plus attention-entropy analysis.',
    technologies: ['PyTorch', 'Computer vision'],
    github: `${gh}/vision-transformer`,
  },
  {
    id: 'braille-sense',
    title: 'BrailleSense',
    context: 'UB Hacking, November 2025',
    summary: 'An iOS app that turns speech and documents into Braille you can feel through the phone’s vibration.',
    technologies: ['Swift', 'SwiftUI', 'Speech framework'],
    github: `${gh}/BrailleSense`,
  },
  {
    id: 'victor-ai',
    title: 'Victor AI',
    context: 'IBM Hackathon, April 2026',
    summary:
      'A multi-agent assistant for international students, with email and calendar tools and web scraping across 50+ universities.',
    technologies: ['IBM watsonx Orchestrate', 'Web scraping'],
  },
  {
    id: 'nyc-taxi',
    title: 'NYC Taxi Analysis',
    summary:
      'Trip data on a Dockerized Hadoop cluster, with Spark ML models for fare, tip and payment type served through an API and dashboard.',
    technologies: ['Spark', 'Hadoop', 'Flask', 'Docker'],
    github: `${gh}/nyc-taxi-bigdata-analysis`,
  },
];

export const earlierProjects = [
  { title: 'Court Case Management', github: `${gh}/Court-Case-Management` },
  { title: 'Job Portal', github: `${gh}/JobPortal` },
  { title: 'Online Food Ordering', github: `${gh}/Online-Food-Ordering-Web-App` },
  { title: 'Machine learning notebooks', github: `${gh}/AI-ML` },
];
