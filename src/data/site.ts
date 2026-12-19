// Single source of truth for profile content. Edit here, not in the pages.

export const site = {
  name: 'Shiva Khiyani',
  role: 'Crypto data engineer',
  tagline: ['From engine rooms', 'to order books'],
  description:
    'Marine engineer turned crypto data builder. I build data pipelines and trading systems for digital asset markets.',
  location: 'Boston, MA',
  email: 'khiyani.s@northeastern.edu',
  // Hero portrait (shown in black & white). Swap to /images/portrait.jpg once added.
  heroImage: { src: '/images/ship.jpg', alt: 'A crude oil tanker at anchor on calm water', caption: 'Fig. 01 · Where it started: the engine room' },
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/shivakhiyani' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shivakhiyani' },
  { label: 'X', href: 'https://x.com/SHIVA1508' },
  { label: 'Email', href: `mailto:${site.email}` },
];

export const nav = [
  { label: 'Work', href: '/projects/' },
  { label: 'Writing', href: '/blog/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

// Shown as chips in the hero. Keep these consistent with the rest of the site.
export const stats = [
  { value: '3+', label: 'years in digital assets' },
  { value: 'Sea → Code', label: 'marine engineer turned builder' },
  { value: 'BOS', label: 'based in Boston' },
];

// Milestone timeline. TODO: add years to each `when` once confirmed.
export const journey = [
  {
    when: 'Early days',
    title: 'Taking computers apart',
    body: 'Not always knowing how to put them back together, but always curious about how things worked.',
  },
  {
    when: 'At sea',
    title: 'Marine engineer',
    body: 'Kept massive ship engines running across international waters: complex systems, safety protocols, high-pressure problem solving.',
  },
  {
    when: 'The rabbit hole',
    title: 'Discovered Bitcoin',
    body: 'Fascinated not just by the asset but by the architecture. That led to trading, investing, and DeFi research.',
  },
  {
    when: 'The pivot',
    title: 'Studied computer science',
    body: 'Went back to school for CS, data systems and blockchain technology at Northeastern.',
  },
  {
    when: 'Now',
    title: 'Senior Data Specialist @ Lukka',
    body: 'Real-time market data ingestion with Python and Spark, ETL for crypto exchange data, dashboards in Apache Superset.',
  },
];

export type Project = {
  title: string;
  tag: 'Trading' | 'Data' | 'ML' | 'Research';
  summary: string;
  points: string[];
  stack: string[];
  href?: string;
  featured?: boolean;
};

// TODO: decide whether to feature newer work (Polymarket trader, Boros MM bot, geth wallet).
// Describe them at a high level only, with no strategy parameters, keys or wallet addresses.
export const projects: Project[] = [
  {
    title: 'Real-time crypto data pipeline',
    tag: 'Data',
    summary: 'Streaming ETL for exchange market data, with quality monitoring and automated reporting.',
    points: [
      'ETL pipelines for real-time exchange data',
      'Data quality monitoring and alerting',
      'Automated market-analysis dashboards',
    ],
    stack: ['Spark', 'Kafka', 'Docker', 'Kubernetes', 'Superset'],
    featured: true,
  },
  {
    title: 'Crypto research & investment platform',
    tag: 'Research',
    summary: 'A framework for analyzing DeFi protocols, staking and liquidity pools, with live portfolio risk monitoring.',
    points: [
      'Analysis framework for DeFi protocols, staking and liquidity pools',
      'Automated on-chain data analysis and trend detection',
      'Real-time portfolio performance and risk dashboard',
    ],
    stack: ['Python', 'Web3.py', 'Pandas', 'Plotly', 'React'],
    featured: true,
  },
  {
    title: 'Topic modeling & summarization engine',
    tag: 'ML',
    summary: 'Topic models and summarization over crypto news and social media, searchable in real time.',
    points: [
      'LDA topic model over large crypto text corpora',
      'Extractive and abstractive summarization',
      'ElasticSearch + Kibana for search and visualization',
    ],
    stack: ['Python', 'spaCy', 'NLTK', 'scikit-learn', 'ElasticSearch'],
    featured: true,
  },
  {
    title: 'Recommender for financial products',
    tag: 'ML',
    summary: 'Collaborative filtering to recommend investment products, validated with A/B tests.',
    points: [
      'KNN-based collaborative filtering, 20% lower RMSE',
      'A/B testing framework for model validation',
    ],
    stack: ['Python', 'scikit-learn', 'NumPy', 'Flask'],
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'JavaScript'] },
  { group: 'Data engineering', items: ['Spark', 'Kafka', 'Docker', 'Kubernetes', 'GitLab'] },
  { group: 'Analytics', items: ['Apache Superset', 'ElasticSearch', 'Kibana'] },
  { group: 'Domain', items: ['DeFi', 'Market structure', 'On-chain analysis', 'ML', 'AWS'] },
];

export const beyond = [
  { title: 'Life at sea', body: 'Years in ship engine rooms taught me to respect complex systems and stay calm when they fail.' },
  { title: 'Bitcoin, early', body: 'I came for the asset and stayed for the architecture. Decentralization is still what drives me.' },
  { title: 'Markets', body: 'Trading and investing are how I test ideas about market structure against reality.' },
];
