// Single source of truth for profile content. Edit here, not in the pages.
// Sourced from resume (Dec 2026). TODO: cross-check against LinkedIn.

export const site = {
  name: 'Shiva Khiyani',
  role: 'Data Product Manager @ Lukka',
  tagline: ['Hard problems,', 'simple fixes'],
  description:
    'Hard problems, simple fixes. Marine engineer turned Data Product Manager at Lukka, building the market data institutions trade on.',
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

export const journey: { when: string; title: string; body: string; link?: { href: string; label: string } }[] = [
  {
    when: 'Early days',
    title: 'Taking machines apart',
    body: "Summers at my uncle's computer repair shop. At home, the bike, TV, microwave and washing machine were all fair game. My first arbitrage: buying cricket balls at ₹20 across town and selling them at ₹22, for ₹100 profit.",
    link: { href: '/about/#early-days', label: 'More early stories' },
  },
  {
    when: '2016',
    title: 'Marine engineer',
    body: 'B.Tech in Marine Engineering from BIT Pilani, then years keeping ship engines running across international waters.',
  },
  {
    when: 'The rabbit hole',
    title: 'Discovered blockchain',
    body: 'Started experimenting, fascinated by the security, speed and trustless nature of the technology. Went a little degen along the way: ICOs, NFTs and a lot of interesting stories.',
  },
  {
    when: '2022',
    title: 'MS Industrial Engineering, Northeastern',
    body: 'Came to Boston to learn and got involved with the Boston Blockchain Association. Industrial engineering felt easy, even a little boring, so I took on hard graduate CS classes: data mining, database management and algorithms.',
  },
  {
    when: '2022 – 2025',
    title: 'Technical Business Analyst @ Lukka',
    body: 'Solved complex data and engineering problems for institutional market-data products. Knowing trading and derivatives data helped me spot problems early, then learn and build: cloud workflows, automated monitoring and testing, and a streamlined SDLC with AI agents. Small steps, focused on continuous improvement.',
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

// Early-days anecdotes, shown as cards on the About page.
export const earlyDays = [
  { title: 'The repair shop', body: "Summer assistant at my uncle's computer and printer repair shop: fixing hardware and software problems and assembling PCs." },
  { title: 'Under the hood', body: 'Bike, computer, microwave, TV, washing machine. If it had screws, I opened it up to see how it worked.' },
  { title: 'Driving at 14', body: 'I spent hours in the parked car using the gear stick as a joystick, and watched my dad every time he drove. One day, at 14, I just drove.' },
  { title: 'First trades', body: "Logged into my dad's trading account and started trading stocks while I was still in school." },
  { title: 'First arbitrage', body: 'A shop near home sold cricket balls for ₹25; one 5 km away sold them for ₹20. I bought 50 at ₹20, sold them at ₹22 and made my first ₹100 profit.' },
  { title: 'The free pizza', body: 'Spotted a bug in a pizza website and ordered a free pizza. My first bug hunt.' },
];

export const beyond = [
  { title: 'Life at sea', body: 'I worked on 100+ machines, from firefighting systems and boiler plants to generators and pumps. Electrical or mechanical, mid-ocean you think fast, adapt and fix it yourself. Lots of DIY stories from those years.' },
  { title: 'Crypto, early', body: 'Security, speed and trustlessness hooked me, so I jumped in: arbitrage, yield farming, NFT trading and some wild conferences. Decentralization is still what drives me.' },
  { title: 'Lost keys, found owner', body: "A cyclist dropped their keys and rode off before I could catch up. The key holder had a library card, so I spent 30 minutes on the library's website finding the name behind the card number, found the owner on LinkedIn and reached out to return the keys." },
  { title: 'Thrill & adventure', body: 'F1, go-karting and surfing. Anything with speed, a little risk and something new to learn.' },
];

// Travel: places visited and a photo gallery. Photos are shown in this order.
export const travel = {
  places: ['Goa', 'Colorado', 'Europe', 'Maine', 'New York', 'Austin', 'San Diego'],
  photos: [
    { src: '/images/travel/europe-surf.jpg', place: 'Europe', alt: 'A group surf lesson on a beach beneath sandstone cliffs', feature: true },
    { src: '/images/travel/colorado.jpg', place: 'Colorado', alt: 'Shiva snowshoeing on a snowy ridge with mountains behind' },
    { src: '/images/travel/europe.jpg', place: 'Europe', alt: 'An Atlantic coastline under a blue sky' },
    { src: '/images/travel/europe-bowl.jpg', place: 'Europe', alt: 'A smoothie bowl with fruit on a wooden cafe table' },
    { src: '/images/travel/europe-cliffs.jpg', place: 'Europe', alt: 'Green clifftops above the ocean at golden hour' },
    { src: '/images/travel/europe-chess.jpg', place: 'Europe', alt: 'A wooden chess set mid-game on a cafe table' },
    { src: '/images/travel/boston-chocolate.jpg', place: 'Boston', alt: 'A cup of hot chocolate on a marble table in a cafe' },
  ],
};
