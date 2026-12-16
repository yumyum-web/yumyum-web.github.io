export const projects = [
  {
    id: 'embedflow', title: 'EmbedFlow', category: 'Research', featured: true,
    description: 'Developing a method that combines contrastive code embeddings and dependency-graph clustering to identify microservice boundaries in Java monoliths. Built a benchmarking pipeline covering 13 monoliths and seven modularity metrics.',
    tech: ['Java', 'PolyLang', 'Python', 'Docker', 'LLM2Vec', 'Leiden'],
    repo_url: 'https://github.com/EmbedFlow-MicroserviceDecomposition/sota-benchmarking',
  },
  {
    id: 'dy-pos', title: 'DY POS', category: 'Commercial software', featured: true,
    description: 'Built and maintain a commercial desktop point-of-sale system for billing, inventory, HR, and reporting. Automated backend deployment to Kamatera Cloud.',
    tech: ['Electron', 'React', 'NestJS', 'Docker', 'GitHub Actions'],
  },
  {
    id: 'living-iou', title: 'Living IOU', category: 'UniHack 2026', featured: true,
    description: 'Built the buyer workspace and Cardano transaction flows for a team project that helps suppliers transfer payment claims or seek early financing.',
    tech: ['Next.js', 'TypeScript', 'Cardano', 'Mesh'],
    repo_url: 'https://github.com/CoinCeylon/nexus-living-iou',
    live_url: 'https://github.com/CoinCeylon/nexus-living-iou/blob/main/docs/Living-IOU-Walkthrough.mp4',
  },
  {
    id: 'rl-nbv', title: 'RL-NBV', category: 'Research', featured: false,
    description: 'Tuned a reinforcement learning policy for viewpoint selection in 3D reconstruction. Evaluated coverage and decision latency against baseline planners.',
    tech: ['Python', 'PyTorch', 'Stable-Baselines3'],
    repo_url: 'https://github.com/trinithvihanga2/RL-NBV',
  },
  {
    id: 'financial-security', title: 'Financial Security System', category: 'Distributed systems', featured: false,
    description: 'Built event-driven microservices for fraud, credit risk, and anomaly detection, with streaming and analytics dashboards.',
    tech: ['FastAPI', 'Kafka', 'ClickHouse', 'Superset'],
    repo_url: 'https://github.com/Financial-Fraud-Detection-System/financial-security-system',
  },
  {
    id: 'pathoassist', title: 'PathoAssist', category: 'Computer vision', featured: false,
    description: 'Built an image overlay pipeline and WebSocket backend that stream microscope video to a React interface.',
    tech: ['OpenCV', 'FastAPI', 'WebSockets', 'React', 'TypeScript'],
    repo_url: 'https://github.com/Mora-NeuroTech/pathoassist',
  },
];
