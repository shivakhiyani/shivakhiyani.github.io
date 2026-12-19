// Single source of truth for profile content. Edit here, not in the pages.
// Sourced from resume (Dec 2026). TODO: cross-check against LinkedIn.

export const site = {
  name: 'Shiva Khiyani',
  role: 'Data Product Manager @ Lukka',
  tagline: ['From engine rooms', 'to order books'],
  description:
    'Marine engineer turned data product manager. I build institutional crypto market-data products at Lukka.',
  location: 'Boston, MA',
  email: 'khiyani.s@northeastern.edu',
  heroImage: { src: '/images/portrait.jpg', alt: 'Shiva Khiyani outdoors under a blue sky' },
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/shivakhiyani' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shivakhiyani' },
  { label: 'X', href: 'https://x.com/SHIVA1508' },
  { label: 'Email', href: `mailto:${site.email}` },
];

export const nav = [
  { label: 'Work', href: '/projects/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

// Hero chips. Keep these consistent with the resume.
export const stats = [
  { value: '150+', label: 'exchanges in market data' },
  { value: '$100K', label: 'annual cloud savings' },
  { value: '2 wks → 6 hrs', label: 'delivery with AI agents' },
];

export const journey = [
  {
    when: 'Early days',
    title: 'Taking machines apart',
    body: 'Not always knowing how to put them back together, but always curious about how things worked.',
  },
  {
    when: '2016',
    title: 'Marine engineer',
    body: 'B.Tech in Marine Engineering from BIT Pilani, then years keeping ship engines running across international waters.',
  },
  {
    when: 'The rabbit hole',
    title: 'Discovered Bitcoin',
    body: 'Fascinated not just by the asset but by the architecture. That led to trading, investing and DeFi research.',
  },
  {
    when: '2022',
    title: 'MS Industrial Engineering, Northeastern',
    body: 'Made the pivot from ships to data.',
  },
  {
    when: '2022 – 2025',
    title: 'Technical Business Analyst @ Lukka',
    body: 'Turned business requirements into specs for institutional market-data products, and automated delivery end to end with AI agents.',
  },
  {
    when: 'Now',
    title: 'Data Product Manager @ Lukka',
    body: 'Leading institutional crypto market-data products, from requirements to scalable, reliable delivery.',
  },
];

export type Project = {
  title: string;
  tag: 'Product' | 'Data' | 'AI' | 'Analytics' | 'Research' | 'ML';
  summary: string;
  points: string[];
  stack: string[];
  href?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'AI-automated delivery lifecycle',
    tag: 'AI',
    summary: 'Automated the SDLC end to end with Claude Code and custom skills, cutting delivery time from two weeks to six hours.',
    points: [
      'Requirements and Jira tickets through GitLab development and merge requests',
      'Testing, QA deployment and log validation handled by agent workflows',
      'Delivery time cut from two weeks to six hours',
    ],
    stack: ['Claude Code', 'MCP', 'Jira', 'GitLab'],
    featured: true,
  },
  {
    title: 'Market-data infrastructure right-sizing',
    tag: 'Product',
    summary: 'A financial business case across 150+ exchanges that cut cloud costs 35% ($100K a year) with data-quality SLAs intact.',
    points: [
      'Analyzed AWS usage, storage, compute capacity and retention patterns',
      'Right-sizing and deduplication recommendations',
      '35% lower cloud costs, about $100K annually',
    ],
    stack: ['AWS', 'S3', 'Glue', 'SQL'],
    featured: true,
  },
  {
    title: 'Solana staking benchmark pipeline',
    tag: 'Data',
    summary: 'Daily benchmark staking yields computed from on-chain validator data and published to Kafka and downstream APIs.',
    points: [
      'Extracts validator rewards, stake balances and block data',
      'Normalizes epoch-level records and computes IQR-filtered annualized yields',
      'Publishes validated daily rates to Kafka and APIs',
    ],
    stack: ['Dagster', 'Python', 'Spark SQL', 'Kafka'],
    featured: true,
  },
  {
    title: 'RWA tokenized-fund dashboard',
    tag: 'Analytics',
    summary: 'KPI and reporting requirements for a consolidated view of tokenized real-world-asset funds.',
    points: ['Tracks NAV, token supply, market cap, pricing freshness and chain-level exposure'],
    stack: ['KPI design', 'Dashboards'],
  },
  {
    title: 'Market-data coverage map',
    tag: 'Analytics',
    summary: 'Coverage across 150+ exchanges and 3,800+ assets, used to find gaps and prioritize the product roadmap.',
    points: ['Surfaced coverage gaps that informed product prioritization', 'Sped up client onboarding'],
    stack: ['Excel', 'Pivot tables'],
  },
  {
    title: 'Feed monitoring & 99.9% accuracy SLA',
    tag: 'Data',
    summary: 'Automated anomaly detection and alerting across 150+ feeds, with Grafana dashboards for ops KPIs.',
    points: [
      'Tracks ingestion volume, lag, error rates, RPC latency and freshness',
      'Faster issue detection and release validation across QA and production',
    ],
    stack: ['Grafana', 'Python', 'SQL'],
  },
  {
    title: 'Crypto-index reporting workflows',
    tag: 'Data',
    summary: 'SQL workflows for VWAP, seven-day median prices and forward-filled market data.',
    points: ['Window functions, CTEs and complex joins across PostgreSQL and Iceberg'],
    stack: ['SQL', 'PostgreSQL', 'Iceberg', 'Trino'],
  },
  {
    title: 'Crypto research & investment platform',
    tag: 'Research',
    summary: 'A framework for analyzing DeFi protocols, staking and liquidity pools, with live portfolio risk monitoring.',
    points: [
      'Automated on-chain data analysis and trend detection',
      'Real-time portfolio performance and risk dashboard',
    ],
    stack: ['Python', 'Web3.py', 'Pandas', 'Plotly'],
  },
  {
    title: 'Topic modeling & summarization engine',
    tag: 'ML',
    summary: 'Topic models and summarization over crypto news and social media, searchable in real time.',
    points: ['LDA topic model over crypto text corpora', 'ElasticSearch + Kibana for search and visualization'],
    stack: ['Python', 'spaCy', 'scikit-learn', 'ElasticSearch'],
  },
  {
    title: 'Recommender for financial products',
    tag: 'ML',
    summary: 'Collaborative filtering to recommend investment products, validated with A/B tests.',
    points: ['KNN-based collaborative filtering, 20% lower RMSE', 'A/B testing framework for model validation'],
    stack: ['Python', 'scikit-learn', 'Flask'],
  },
];

export const skills = [
  { group: 'Product', items: ['Requirements & specs', 'KPI design', 'Business cases', 'Acceptance criteria', 'Stakeholder alignment'] },
  { group: 'Data engineering', items: ['Python', 'SQL', 'Spark', 'Trino', 'Iceberg', 'Dagster', 'Kafka'] },
  { group: 'Cloud', items: ['AWS S3', 'Glue', 'Lambda', 'Data lakes', 'Real-time & batch'] },
  { group: 'AI & agents', items: ['Claude Code', 'MCP servers', 'Prompt engineering', 'LLM validation', 'Agent workflows'] },
  { group: 'Analytics', items: ['Excel', 'Tableau', 'QuickSight', 'Grafana'] },
];

export const beyond = [
  { title: 'Life at sea', body: 'Years in ship engine rooms taught me to respect complex systems and stay calm when they fail.' },
  { title: 'Bitcoin, early', body: 'I came for the asset and stayed for the architecture. Decentralization is still what drives me.' },
  { title: 'Markets', body: 'Trading and investing are how I test ideas about market structure against reality.' },
];

// 2026 travel log. Add `image` to a stop to show a photo on its card.
export type Trip = { when: string; place: string; note: string; image?: { src: string; alt: string } };
export const travel: { year: string; trips: Trip[] } = {
  year: '2026',
  trips: [
    { when: 'Jan', place: 'Goa, India', note: 'Started the year in India, on the beaches of Goa.' },
    {
      when: 'Feb',
      place: 'Colorado',
      note: 'Denver, hot springs and snowshoeing in the Rockies.',
      image: { src: '/images/travel/colorado.jpg', alt: 'Shiva snowshoeing on a snowy ridge with mountains behind' },
    },
    {
      when: 'Apr',
      place: 'Europe',
      note: 'Spring in Europe, including the Atlantic coast of Portugal.',
      image: { src: '/images/travel/europe.jpg', alt: 'The Atlantic coastline of Portugal under a blue sky' },
    },
    { when: 'May', place: 'Maine & New York', note: 'New England coast, then the city.' },
    { when: 'Fall', place: 'Austin, Texas', note: 'Autumn in Austin.' },
    { when: 'Dec', place: 'San Diego', note: 'Closing out the year on the Pacific.' },
  ],
};
