export type ServiceVisualId = 'cinema' | 'media' | 'geo' | 'webgl' | 'martech';
export type CaseVisualId = 'aero' | 'kronos' | 'nebula' | 'apex';

export interface ServiceItem {
  id: string;
  index: string;
  code: string;
  shortTitle: string;
  title: string;
  tagline: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  secondaryMetric: string;
  visualId: ServiceVisualId;
  accentColor: 'volt' | 'signal';
  tags: string[];
  deliverables: string[];
  techStack: string[];
  cadence: string;
  benchmark: {
    client: string;
    result: string;
    detail: string;
  };
}

export interface CaseMetricPoint {
  month: string;
  baseline: number;
  vanta: number;
  annotation?: string;
}

export interface CaseStudyItem {
  id: string;
  index: string;
  client: string;
  sector: string;
  year: string;
  location: string;
  headlineKpi: string;
  headlineKpiLabel: string;
  disciplines: string[];
  filterTags: string[];
  visualId: CaseVisualId;
  summary: string;
  challenge: string;
  strategy: string;
  stackDeployed: string[];
  secondaryKpis: {
    value: string;
    label: string;
  }[];
  chartLabel: string;
  chartUnit: string;
  chartData: CaseMetricPoint[];
  quote: {
    text: string;
    author: string;
    role: string;
  };
}

export interface ShowreelChapter {
  id: string;
  index: string;
  title: string;
  discipline: string;
  startSec: number;
  endSec: number;
  timecode: string;
  clients: string;
  spec: string;
  accent: '#CCFF00' | '#FF3B00';
}

export interface EnginePhase {
  id: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  tabLabel: string;
  windowLabel: string;
  title: string;
  directive: string;
  summary: string;
  curvePoints: number[]; // 10 normalized points (0 to 100) representing compounding revenue index
  efficiencyPoints: number[]; // 10 normalized points (0 to 100) representing CAC efficiency curve
  highlightRange: [number, number]; // Start and end index on 0..9 grid
  kpis: {
    label: string;
    prefix?: string;
    value: number;
    suffix: string;
    decimals?: number;
    delta: string;
  }[];
  modules: {
    code: string;
    name: string;
    status: string;
  }[];
  logs: {
    time: string;
    channel: string;
    message: string;
    level: 'volt' | 'signal' | 'neutral';
  }[];
}

export const MARQUEE_ITEMS = [
  'FILMMAKING',
  'PAID TRAFFIC',
  'TECHNICAL SEO',
  'WEBGL',
  'CRO',
  'GROWTH 365',
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'filmmaking',
    index: '01',
    code: '01 // FILMMAKING & MOTION',
    shortTitle: 'Filmmaking & Motion',
    title: 'FILMMAKING & MOTION',
    tagline: 'Commercial cinema engineered to arrest attention in under 1.2 seconds.',
    description:
      'Commercial cinematography, creative direction, FPV drone production, high-impact ad shoots, and 3D VFX post-production. Every frame is shot to convert across flagship brand launches and high-velocity performance feeds.',
    metricValue: '42M+',
    metricLabel: 'Campaign Views',
    secondaryMetric: '3.1x Hook Retention Rate',
    visualId: 'cinema',
    accentColor: 'signal',
    tags: ['8K RAW Cinema', 'FPV CineLifter', '3D VFX', 'Ad Sprints'],
    deliverables: [
      'Hero commercial films & brand manifestos (8K RAW Anamorphic)',
      'Modular performance ad shoots engineered with 24+ hook variations',
      'Precision indoor/outdoor FPV drone choreography & vehicle tracking',
      'Houdini & Cinema 4D CGI product visualization & compositing',
      'Full theatrical color grading, spatial sound design & master deliverables',
    ],
    techStack: [
      'RED V-RAPTOR 8K VV',
      'ARRI Alexa 35',
      'Custom FPV CineLifter',
      'Houdini / Cinema 4D',
      'DaVinci Resolve Studio',
      'Unreal Engine 5',
    ],
    cadence: '14-day concept-to-master sprint // Monthly creative refresh cycles',
    benchmark: {
      client: 'AERO MOTORS',
      result: '14.2M organic & paid views in 21 days',
      detail: '68% thumb-stop rate across Meta & YouTube vertical/widescreen cutdowns.',
    },
  },
  {
    id: 'paid-traffic',
    index: '02',
    code: '02 // PAID TRAFFIC & SCALE',
    shortTitle: 'Paid Traffic & Scale',
    title: 'PAID TRAFFIC & SCALE',
    tagline: 'Algorithmic media buying paired with relentless creative testing.',
    description:
      'Performance media engineering across Meta, Google, YouTube, and TikTok Ads. We combine server-side attribution, data-backed creative sprints, and contribution-margin bidding for predictable, aggressive scaling.',
    metricValue: '$45M+',
    metricLabel: 'Ad Spend Managed',
    secondaryMetric: '4.6x Blended MER',
    visualId: 'media',
    accentColor: 'volt',
    tags: ['Meta & TikTok', 'Google / YouTube', 'Creative Sprints', 'Server-Side CAPI'],
    deliverables: [
      'Multi-channel paid acquisition architecture (Meta, Google, YouTube, TikTok)',
      'Weekly data-backed creative sprint production & hook-rate diagnostics',
      'Server-side conversion APIs (CAPI) & offline CRM revenue signal sync',
      'Contribution-margin pacing, incrementality holdout tests & media mix modeling',
      'Real-time executive telemetry dashboard updated every 15 minutes',
    ],
    techStack: [
      'Meta Conversions API',
      'Google Ads & PMax',
      'YouTube Direct Response',
      'TikTok Spark & Smart+',
      'Northbeam / Triple Whale',
      'BigQuery Bid Feeds',
    ],
    cadence: 'Daily algorithmic pacing // Weekly creative iteration deployment',
    benchmark: {
      client: 'NEBULA WEAR',
      result: '$9.2M Q4 revenue at 5.2x blended ROAS',
      detail: 'Scaled daily spend from $4.5k to $38k/day without eroding net margin.',
    },
  },
  {
    id: 'seo-geo',
    index: '03',
    code: '03 // SEO & AI SEARCH (GEO)',
    shortTitle: 'SEO & AI Search (GEO)',
    title: 'SEO & AI SEARCH (GEO)',
    tagline: 'Own traditional SERPs and become the default citation inside AI engines.',
    description:
      'Advanced technical SEO, programmatic content architecture, and Generative Engine Optimization (GEO) for next-gen AI search visibility across ChatGPT, Perplexity, Claude, and Google AI Overviews.',
    metricValue: '+340%',
    metricLabel: 'Avg. Organic Growth',
    secondaryMetric: '74% AI Citation Share',
    visualId: 'geo',
    accentColor: 'volt',
    tags: ['Technical SEO', 'GEO / AI Search', 'Programmatic Architecture', 'Entity Graph'],
    deliverables: [
      'Deep technical crawl architecture, Core Web Vitals & edge rendering optimization',
      'Generative Engine Optimization (GEO) targeting LLM retrieval & citation share',
      'Programmatic landing-page engines built for high-intent commercial capture',
      'Structured JSON-LD knowledge graphs & authoritative digital PR velocity',
      'Live share-of-model telemetry across ChatGPT, Perplexity & Google AI Overviews',
    ],
    techStack: [
      'Next.js Edge SSR',
      'JSON-LD Entity Graphs',
      'Ahrefs / Screaming Frog',
      'GSC BigQuery Bulk Export',
      'AI Citation Trackers',
      'Programmatic CMS Pipelines',
    ],
    cadence: 'Bi-weekly technical releases // Continuous LLM citation audits',
    benchmark: {
      client: 'KRONOS FINTECH',
      result: '+410% non-branded organic pipeline in 9 months',
      detail: 'Captured #1 brand citation across 68 high-value B2B treasury LLM prompts.',
    },
  },
  {
    id: 'branding-webgl',
    index: '04',
    code: '04 // BRANDING & WEBGL EXPERIENCES',
    shortTitle: 'Branding & WebGL',
    title: 'BRANDING & WEBGL EXPERIENCES',
    tagline: 'Category-defining digital flagships engineered to convert authority.',
    description:
      'High-impact visual identities, scalable design systems, and interactive 3D WebGL web experiences engineered to turn fleeting attention into unmistakable market authority and measurable conversion velocity.',
    metricValue: '3.8x',
    metricLabel: 'Avg. Session Duration',
    secondaryMetric: '98+ Lighthouse Perf',
    visualId: 'webgl',
    accentColor: 'volt',
    tags: ['Visual Identity', 'Three.js / GLSL', 'Design Systems', 'Flagship Web'],
    deliverables: [
      'Brutalist-luxury visual identity systems, typography hierarchy & motion guidelines',
      'Interactive Three.js / React Three Fiber 3D product configurators & shaders',
      'Awwwards-grade Next.js flagship websites with GSAP & Lenis choreography',
      'Tokenized multi-brand Figma & React component libraries built to scale',
      '60fps GPU-budget optimization ensuring instant load on desktop & mobile',
    ],
    techStack: [
      'Next.js / TypeScript',
      'Three.js / R3F',
      'Custom GLSL Shaders',
      'GSAP ScrollTrigger',
      'Framer Motion',
      'Figma Design Tokens',
    ],
    cadence: '6–10 week flagship launch // Ongoing kinetic design system evolution',
    benchmark: {
      client: 'NEBULA WEAR',
      result: '4.2x conversion lift after WebGL flagship relaunch',
      detail: 'Interactive 3D garment inspection boosted average session time to 4m 42s.',
    },
  },
  {
    id: 'martech-cro',
    index: '05',
    code: '05 // MARTECH, CRO & DATA 365',
    shortTitle: 'MarTech, CRO & Data',
    title: 'MARTECH, CRO & DATA 365',
    tagline: 'Turn leaky funnels into self-optimizing revenue machines.',
    description:
      'Full-funnel marketing automation, CRM revenue architecture, real-time multi-touch attribution dashboards, and continuous high-velocity CRO experimentation designed to systematically compress CAC.',
    metricValue: '-47%',
    metricLabel: 'Avg. CAC Reduction',
    secondaryMetric: '112+ Tests / Year',
    visualId: 'martech',
    accentColor: 'signal',
    tags: ['CRO Sprints', 'CRM & RevOps', 'Attribution BI', 'Lifecycle Automation'],
    deliverables: [
      'End-to-end event taxonomy, Segment CDP & server-side tracking infrastructure',
      'High-velocity A/B & multivariate experimentation across landing pages & checkout',
      'CRM pipeline automation, predictive lead scoring & lifecycle retention flows',
      'Unified BigQuery + Looker / Custom React executive attribution cockpit',
      'Behavioral heatmap, session replay & cohort LTV-to-CAC modeling',
    ],
    techStack: [
      'Segment CDP',
      'Google BigQuery',
      'Server-Side GTM',
      'PostHog / VWO',
      'HubSpot / Salesforce',
      'Klaviyo / Customer.io',
    ],
    cadence: '4–8 live CRO experiments monthly // 24/7 telemetry anomaly alerts',
    benchmark: {
      client: 'APEX LOGISTICS',
      result: '+290% qualified enterprise pipeline & -44% sales cycle',
      detail: 'Re-engineered interactive ROI calculator + automated Salesforce routing.',
    },
  },
];

export const CASE_STUDIES_DATA: CaseStudyItem[] = [
  {
    id: 'aero-motors',
    index: '01',
    client: 'AERO MOTORS',
    sector: 'Electric Hyper-Mobility',
    year: '2026',
    location: 'Los Angeles, CA',
    headlineKpi: '+520% ROAS',
    headlineKpiLabel: 'Launch Media Return',
    disciplines: ['FILMMAKING', 'PAID TRAFFIC', 'WEBGL'],
    filterTags: ['FILMMAKING', 'PAID MEDIA', 'WEBGL'],
    visualId: 'aero',
    summary:
      'Full-throttle global launch campaign and real-time 3D WebGL reservation flagship for an electric hyper-GT platform.',
    challenge:
      'Aero Motors needed to generate $15M+ in refundable $2,500 reservations within 60 days against legacy automotive giants—without relying on traditional dealership networks or bloated agency retainers.',
    strategy:
      'We produced an 8K anamorphic desert launch film using custom high-speed FPV drones, paired it with a live Three.js aerodynamic configurator, and deployed 36 modular paid creative hooks across YouTube, Meta, and programmatic CTV tied directly to server-side reservation events.',
    stackDeployed: [
      'RED V-RAPTOR 8K + FPV',
      'Three.js / R3F Configurator',
      'Meta & YouTube Direct Response',
      'Server-Side CAPI + Stripe',
      'BigQuery Attribution',
    ],
    secondaryKpis: [
      { value: '$18.4M', label: 'Pre-Order Pipeline' },
      { value: '14.2M', label: 'Campaign Views' },
      { value: '4.8%', label: 'Configurator-to-Deposit CVR' },
    ],
    chartLabel: 'Cumulative Reservation Velocity ($M)',
    chartUnit: '$M',
    chartData: [
      { month: 'M1', baseline: 1.1, vanta: 2.4, annotation: 'Film Drop' },
      { month: 'M2', baseline: 1.8, vanta: 5.9 },
      { month: 'M3', baseline: 2.3, vanta: 9.8, annotation: 'WebGL Config' },
      { month: 'M4', baseline: 2.9, vanta: 13.4 },
      { month: 'M5', baseline: 3.4, vanta: 16.1 },
      { month: 'M6', baseline: 3.9, vanta: 18.4, annotation: 'Sell-Out' },
    ],
    quote: {
      text: 'VANTA 365 replaced three separate agencies and delivered our entire Year 1 production allocation in nine weeks.',
      author: 'Marcus Vance',
      role: 'VP of Growth, Aero Motors',
    },
  },
  {
    id: 'kronos-fintech',
    index: '02',
    client: 'KRONOS FINTECH',
    sector: 'Institutional Treasury & AI Finance',
    year: '2026',
    location: 'New York, NY',
    headlineKpi: '12.8M Views',
    headlineKpiLabel: 'Flagship Campaign Reach',
    disciplines: ['FILMMAKING', 'SEO & GEO', 'BRANDING'],
    filterTags: ['FILMMAKING', 'SEO & GEO'],
    visualId: 'kronos',
    summary:
      'Category repositioning, cinema-grade brand manifesto, and Generative Engine Optimization (GEO) dominating CFO AI search.',
    challenge:
      'Following a $140M Series C, Kronos struggled with high enterprise CAC ($14k+) and near-zero visibility when finance leaders researched treasury automation inside ChatGPT, Perplexity, and Google.',
    strategy:
      'We stripped away stale fintech templates, launched a stark monochrome visual identity and cinematic documentary campaign, and engineered a 420-page programmatic entity hub structured specifically for LLM retrieval and institutional search authority.',
    stackDeployed: [
      'Cinema Manifesto & Docu-Ads',
      'Next.js Edge Programmatic SEO',
      'JSON-LD Entity Graph (GEO)',
      'LinkedIn & YouTube ABM',
      'HubSpot RevOps Sync',
    ],
    secondaryKpis: [
      { value: '+410%', label: 'Organic SQL Pipeline' },
      { value: '74%', label: 'AI Search Citation Share' },
      { value: '-51%', label: 'Blended Enterprise CAC' },
    ],
    chartLabel: 'Qualified Organic & AI-Assisted Pipeline Index',
    chartUnit: 'idx',
    chartData: [
      { month: 'M1', baseline: 100, vanta: 118 },
      { month: 'M2', baseline: 108, vanta: 174, annotation: 'GEO Schema' },
      { month: 'M3', baseline: 112, vanta: 245 },
      { month: 'M4', baseline: 119, vanta: 332, annotation: 'Film Launch' },
      { month: 'M5', baseline: 124, vanta: 428 },
      { month: 'M6', baseline: 131, vanta: 510, annotation: '#1 AI Cite' },
    ],
    quote: {
      text: 'Prospects now walk into boardrooms quoting our research directly from Perplexity and ChatGPT. That moat is priceless.',
      author: 'Elena Rostova',
      role: 'Chief Marketing Officer, Kronos Fintech',
    },
  },
  {
    id: 'nebula-wear',
    index: '03',
    client: 'NEBULA WEAR',
    sector: 'Technical Luxury Streetwear D2C',
    year: '2025',
    location: 'Miami, FL // Tokyo',
    headlineKpi: '4.2x Conversion Lift',
    headlineKpiLabel: 'Flagship Checkout Performance',
    disciplines: ['WEBGL', 'PAID TRAFFIC', 'CRO'],
    filterTags: ['WEBGL', 'PAID MEDIA', 'CRO'],
    visualId: 'nebula',
    summary:
      'Spatial WebGL lookbook, high-frequency paid creative engine, and continuous checkout CRO for a global D2C flagship.',
    challenge:
      'Nebula Wear had cult social hype but suffered from a sluggish legacy storefront (1.1% CVR) and rapidly fatiguing ad creatives that stalled scaling past $300k/month.',
    strategy:
      'We re-architected the storefront on Next.js + custom GLSL textile shaders with sub-second edge caching, instituted weekly 18-variant paid creative sprints across Meta and TikTok, and ran 44 sequential CRO experiments across PDP and cart flows.',
    stackDeployed: [
      'Next.js + Custom GLSL Shaders',
      'Shopify Headless Storefront',
      'Meta & TikTok Creative Sprints',
      'PostHog + VWO CRO Suite',
      'Klaviyo Predictive Flows',
    ],
    secondaryKpis: [
      { value: '$9.2M', label: 'Q4 Net Revenue' },
      { value: '3.9x', label: 'Avg. Session Duration' },
      { value: '+68%', label: '90-Day Repeat LTV' },
    ],
    chartLabel: 'Storefront Conversion Rate Progression (%)',
    chartUnit: '%',
    chartData: [
      { month: 'M1', baseline: 1.1, vanta: 1.4 },
      { month: 'M2', baseline: 1.15, vanta: 2.2, annotation: 'WebGL Launch' },
      { month: 'M3', baseline: 1.2, vanta: 3.1 },
      { month: 'M4', baseline: 1.18, vanta: 3.7, annotation: 'Cart CRO v4' },
      { month: 'M5', baseline: 1.22, vanta: 4.3 },
      { month: 'M6', baseline: 1.25, vanta: 4.6, annotation: '4.2x Lift' },
    ],
    quote: {
      text: 'Our site finally feels like a flagship store in Shibuya—and converts like a Wall Street trading terminal.',
      author: 'Devon Kade',
      role: 'Founder & Creative Director, Nebula Wear',
    },
  },
  {
    id: 'apex-logistics',
    index: '04',
    client: 'APEX LOGISTICS',
    sector: 'Autonomous Freight & Supply Chain',
    year: '2026',
    location: 'Austin, TX // London',
    headlineKpi: '+290% B2B Leads',
    headlineKpiLabel: 'Qualified Enterprise Demand',
    disciplines: ['SEO & GEO', 'MARTECH', 'CRO'],
    filterTags: ['SEO & GEO', 'CRO'],
    visualId: 'apex',
    summary:
      'Full-funnel revenue telemetry, interactive freight ROI engine, and technical search authority for autonomous corridor logistics.',
    challenge:
      'Apex Logistics relied entirely on cold outbound sales with a 9-month cycle and fragmented attribution across Salesforce, spreadsheets, and disconnected regional websites.',
    strategy:
      'We unified their global digital footprint into an interactive route-simulation web app, deployed Segment + BigQuery closed-loop revenue attribution, and launched an aggressive technical SEO + CRO funnel converting supply-chain VPs directly into booked architecture demos.',
    stackDeployed: [
      'Segment CDP + BigQuery',
      'Interactive Route ROI Engine',
      'Technical SEO & Corridor Pages',
      'Salesforce RevOps Automation',
      'Server-Side LinkedIn CAPI',
    ],
    secondaryKpis: [
      { value: '$31M', label: 'Qualified Enterprise ACV' },
      { value: '-44%', label: 'Sales Cycle Compression' },
      { value: '+380%', label: 'Organic Domain Authority' },
    ],
    chartLabel: 'Monthly Qualified Enterprise Leads (SQLs)',
    chartUnit: 'SQLs',
    chartData: [
      { month: 'M1', baseline: 34, vanta: 46 },
      { month: 'M2', baseline: 36, vanta: 69, annotation: 'ROI Tool Live' },
      { month: 'M3', baseline: 38, vanta: 94 },
      { month: 'M4', baseline: 37, vanta: 118, annotation: 'RevOps Sync' },
      { month: 'M5', baseline: 40, vanta: 136 },
      { month: 'M6', baseline: 41, vanta: 159, annotation: '+290% Peak' },
    ],
    quote: {
      text: 'For the first time in company history, every marketing dollar maps to signed enterprise freight contracts in real time.',
      author: 'Sloane Mercer',
      role: 'Chief Revenue Officer, Apex Logistics',
    },
  },
];

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'ch-01',
    index: '01',
    title: 'CINEMATIC MOTION & FPV',
    discipline: 'FILMMAKING // 8K RAW',
    startSec: 0,
    endSec: 27,
    timecode: '00:00 — 00:27',
    clients: 'AERO MOTORS • KRONOS • PULSE AUDIO',
    spec: 'RED V-RAPTOR 8K // 60FPS // ANAMORPHIC 2.39:1',
    accent: '#FF3B00',
  },
  {
    id: 'ch-02',
    index: '02',
    title: 'ALGORITHMIC PAID SCALE',
    discipline: 'PERFORMANCE MEDIA // CREATIVE SPRINTS',
    startSec: 27,
    endSec: 54,
    timecode: '00:27 — 00:54',
    clients: 'NEBULA WEAR • AERO MOTORS • SOLIS LABS',
    spec: 'MULTI-CHANNEL CAPI // +520% PEAK ROAS',
    accent: '#CCFF00',
  },
  {
    id: 'ch-03',
    index: '03',
    title: 'SPATIAL WEBGL & IDENTITY',
    discipline: 'BRANDING // REAL-TIME 3D SHADERS',
    startSec: 54,
    endSec: 81,
    timecode: '00:54 — 01:21',
    clients: 'NEBULA WEAR • KRONOS FINTECH • VERTEX AI',
    spec: 'THREE.JS / GLSL // 60FPS GPU PIPELINE',
    accent: '#CCFF00',
  },
  {
    id: 'ch-04',
    index: '04',
    title: 'ENGINE 365 TELEMETRY',
    discipline: 'SEO / GEO // MARTECH & CRO',
    startSec: 81,
    endSec: 108,
    timecode: '01:21 — 01:48',
    clients: 'APEX LOGISTICS • KRONOS • GLOBAL PARTNERS',
    spec: 'LIVE ATTRIBUTION // CONTINUOUS COMPOUNDING',
    accent: '#FF3B00',
  },
];

export const ENGINE_365_PHASES: EnginePhase[] = [
  {
    id: 'Q1',
    tabLabel: 'Q1: DIAGNOSTICS & TRACTION',
    windowLabel: 'DAYS 001 — 090',
    title: 'TELEMETRY CALIBRATION & RAPID TRACTION',
    directive: 'Eliminate blind spend. Lock tracking accuracy. Launch first winning creative cohorts.',
    summary:
      'We dismantle legacy attribution blindspots within the first 14 days, deploy server-side telemetry across every touchpoint, audit your conversion funnel, and ship rapid-iteration creative and landing page tests to establish immediate positive payback.',
    curvePoints: [10, 16, 25, 31, 35, 39, 44, 50, 56, 62],
    efficiencyPoints: [24, 34, 46, 52, 55, 58, 61, 64, 67, 70],
    highlightRange: [0, 3],
    kpis: [
      { label: 'Tracking Signal Accuracy', value: 99.4, suffix: '%', decimals: 1, delta: '+34% vs legacy' },
      { label: 'First-Wave CAC Compression', prefix: '-', value: 22, suffix: '%', delta: 'within 60 days' },
      { label: 'Creative Angles Validated', value: 48, suffix: '+', delta: 'rapid sprint matrix' },
    ],
    modules: [
      { code: 'MOD-01', name: 'Server-Side CAPI & BigQuery Data Warehouse', status: 'ACTIVE' },
      { code: 'MOD-02', name: 'Full-Funnel CRO Friction & Drop-Off Audit', status: 'ACTIVE' },
      { code: 'MOD-03', name: 'High-Velocity Paid Creative Hook Matrix', status: 'DEPLOYED' },
      { code: 'MOD-04', name: 'Technical SEO & GEO Baseline Indexing', status: 'CALIBRATED' },
    ],
    logs: [
      { time: '09:04:11', channel: 'DATA', message: 'Server-side GTM + Meta CAPI match score verified at 9.4/10.', level: 'volt' },
      { time: '09:12:47', channel: 'CRO', message: 'Checkout friction heatmap isolated 31% mobile drop at step 02.', level: 'signal' },
      { time: '09:28:03', channel: 'MEDIA', message: 'Batch #01 deployed: 16 modular creative hooks live across Meta/YT.', level: 'neutral' },
      { time: '09:45:19', channel: 'GEO', message: 'Crawl diagnostics completed: 142 canonical & schema defects patched.', level: 'volt' },
      { time: '10:02:55', channel: 'REVOPS', message: 'CRM closed-won revenue webhooks piped to bid optimization engine.', level: 'neutral' },
      { time: '10:19:40', channel: 'SYS', message: 'Q1 Traction threshold cleared — greenlight for aggressive scale.', level: 'volt' },
    ],
  },
  {
    id: 'Q2',
    tabLabel: 'Q2: PRODUCTION & SCALE',
    windowLabel: 'DAYS 091 — 180',
    title: 'CINEMATIC PRODUCTION & ALGORITHMIC SCALE',
    directive: 'Pour cinema-grade fuel onto validated acquisition economics and WebGL conversion flagships.',
    summary:
      'With unit economics locked, our cinema unit shoots flagship commercial assets and modular ad sprints while our engineering team launches high-converting WebGL landing experiences—allowing paid media budgets to scale 3x–5x without ROAS decay.',
    curvePoints: [10, 17, 26, 39, 54, 65, 72, 78, 84, 88],
    efficiencyPoints: [24, 34, 48, 60, 71, 76, 79, 82, 85, 87],
    highlightRange: [2, 5],
    kpis: [
      { label: 'Paid Acquisition Velocity', value: 3.4, suffix: 'x', decimals: 1, delta: 'profitable scale' },
      { label: 'Thumb-Stop Hook Rate', value: 64, suffix: '%', delta: '8K cinema assets' },
      { label: 'Landing Page CVR Lift', prefix: '+', value: 148, suffix: '%', delta: 'WebGL + CRO v3' },
    ],
    modules: [
      { code: 'MOD-05', name: '8K Anamorphic + FPV Commercial Production', status: 'LOCKED' },
      { code: 'MOD-06', name: 'Interactive WebGL Flagship & PDP Architecture', status: 'LIVE' },
      { code: 'MOD-07', name: 'Cross-Channel Budget Scaling (Meta/GOOG/YT/TT)', status: 'SCALING' },
      { code: 'MOD-08', name: 'Bi-Weekly Multivariate CRO Split Engine', status: 'RUNNING' },
    ],
    logs: [
      { time: '11:08:22', channel: 'FILM', message: 'Master 8K RAW hero cut + 32 vertical performance cutdowns ingested.', level: 'signal' },
      { time: '11:24:09', channel: 'WEBGL', message: 'Interactive 3D showcase deployed to edge // 60fps mobile budget passed.', level: 'volt' },
      { time: '11:41:50', channel: 'MEDIA', message: 'Daily spend scaled +240% while holding blended MER above 4.8x.', level: 'volt' },
      { time: '12:03:17', channel: 'CRO', message: 'Variant B dynamic social-proof drawer won with +28.4% checkout lift.', level: 'neutral' },
      { time: '12:18:44', channel: 'DATA', message: 'Incrementality holdout test confirmed 91% net-new incremental revenue.', level: 'volt' },
      { time: '12:35:01', channel: 'SYS', message: 'Q2 Scale velocity sustained — compounding creative library at 120+ assets.', level: 'neutral' },
    ],
  },
  {
    id: 'Q3',
    tabLabel: 'Q3: ORGANIC DOMINANCE',
    windowLabel: 'DAYS 181 — 270',
    title: 'SEARCH AUTHORITY & GENERATIVE AI MOAT',
    directive: 'Capture non-paid category demand across traditional SERPs and AI answer engines.',
    summary:
      'Paid traffic builds immediate cashflow; Q3 cements an unassailable organic moat. We scale programmatic commercial pages, deploy structured entity knowledge graphs for Generative Engine Optimization (GEO), and push your brand to the #1 cited authority in AI search.',
    curvePoints: [10, 17, 26, 40, 56, 71, 82, 89, 93, 96],
    efficiencyPoints: [24, 34, 48, 61, 72, 81, 88, 91, 93, 95],
    highlightRange: [5, 7],
    kpis: [
      { label: 'Organic Non-Brand Growth', prefix: '+', value: 340, suffix: '%', delta: 'compounding traffic' },
      { label: 'AI Search Citation Share', value: 74, suffix: '%', delta: 'ChatGPT & Perplexity' },
      { label: 'Blended CAC Reduction', prefix: '-', value: 47, suffix: '%', delta: 'organic subsidy effect' },
    ],
    modules: [
      { code: 'MOD-09', name: 'Programmatic Commercial Intent Cluster Engine', status: 'INDEXED' },
      { code: 'MOD-10', name: 'Generative Engine Optimization (GEO) Graph', status: 'DOMINANT' },
      { code: 'MOD-11', name: 'Digital PR & High-Authority Citation Network', status: 'ACTIVE' },
      { code: 'MOD-12', name: 'Organic-to-Pipeline Interactive Tool Funnels', status: 'CONVERTING' },
    ],
    logs: [
      { time: '14:02:18', channel: 'GEO', message: 'Perplexity & ChatGPT audit: Brand cited #1 across 64/80 buying prompts.', level: 'volt' },
      { time: '14:17:42', channel: 'SEO', message: '380 programmatic comparison & corridor pages indexed with 99 Lighthouse.', level: 'volt' },
      { time: '14:33:09', channel: 'DATA', message: 'Organic assisted revenue surpassed 44% of total monthly closed pipeline.', level: 'neutral' },
      { time: '14:49:51', channel: 'MEDIA', message: 'Retargeting pool surged +310% from high-intent organic search cohorts.', level: 'signal' },
      { time: '15:06:14', channel: 'CRO', message: 'Interactive ROI estimator captured 1,420 enterprise SQLs this cycle.', level: 'volt' },
      { time: '15:21:30', channel: 'SYS', message: 'Q3 Organic moat established — blended acquisition cost at all-time low.', level: 'neutral' },
    ],
  },
  {
    id: 'Q4',
    tabLabel: 'Q4: EXPANSION & RETENTION',
    windowLabel: 'DAYS 271 — 365',
    title: 'LTV COMPOUNDING & CATEGORY LOCK-IN',
    directive: 'Maximize lifetime value, automate retention loops, and dominate new markets.',
    summary:
      'In Q4 the full 365 flywheel spins autonomously. Predictive lifecycle automation, VIP retention cinema drops, international market expansion, and continuous CRO turn acquired customers into a compounding high-margin revenue engine entering Year 2.',
    curvePoints: [10, 18, 28, 42, 58, 73, 84, 92, 97, 100],
    efficiencyPoints: [24, 35, 49, 62, 74, 83, 90, 94, 97, 99],
    highlightRange: [7, 9],
    kpis: [
      { label: 'Net Revenue Multiplier', value: 4.8, suffix: 'x', decimals: 1, delta: '365-day compound' },
      { label: 'Customer LTV Expansion', prefix: '+', value: 68, suffix: '%', delta: 'automated retention' },
      { label: 'Experiments Shipped / Yr', value: 118, suffix: '+', delta: 'continuous CRO' },
    ],
    modules: [
      { code: 'MOD-13', name: 'Predictive Churn & LTV Lifecycle Automation', status: 'AUTONOMOUS' },
      { code: 'MOD-14', name: 'Global Market & Multi-Region Creative Localization', status: 'EXPANDING' },
      { code: 'MOD-15', name: 'Executive MMM & Annual Capital Allocation Model', status: 'LOCKED' },
      { code: 'MOD-16', name: 'Flagship Brand Drop & Category Authority Loop', status: 'PEAK' },
    ],
    logs: [
      { time: '16:05:33', channel: 'REVOPS', message: 'Predictive replenishment trigger lifted 90-day repeat purchase by +68%.', level: 'volt' },
      { time: '16:22:19', channel: 'MEDIA', message: 'Peak Q4 holiday & enterprise budget blitz scaled with 5.4x net ROAS.', level: 'volt' },
      { time: '16:38:04', channel: 'FILM', message: 'Flagship year-end commercial launch hit 18.6M impressions in 72 hours.', level: 'signal' },
      { time: '16:54:47', channel: 'DATA', message: 'Annual media mix model rebalanced +22% capital to highest marginal LTV.', level: 'neutral' },
      { time: '17:11:25', channel: 'CRO', message: 'Experiment #118 shipped — cumulative annual checkout lift reaches 4.2x.', level: 'volt' },
      { time: '17:29:00', channel: 'SYS', message: '365-DAY CYCLE COMPLETE // YEAR-2 COMPOUNDING FLYWHEEL PRIMED.', level: 'volt' },
    ],
  },
];

export const BRIEFING_SERVICES = [
  'Filmmaking & Motion',
  'Paid Traffic & Scale',
  'SEO & AI Search (GEO)',
  'Branding & WebGL',
  'MarTech, CRO & Data 365',
  'Full 365 Growth Retainer',
];

export const BRIEFING_BUDGETS = [
  { id: '15k-30k', label: '$15K – $30K / MO', note: 'Focused Sprint & Core Channel Scale' },
  { id: '30k-75k', label: '$30K – $75K / MO', note: 'Multi-Channel Production + Growth' },
  { id: '75k-150k', label: '$75K – $150K / MO', note: 'Full-Stack 365 Market Dominance' },
  { id: '150k-plus', label: '$150K+ / MO', note: 'Global Enterprise & Flagship Squad' },
];

export const BRIEFING_GOALS = [
  'Aggressive Revenue & ROAS Scaling',
  'Category-Defining Brand & WebGL Launch',
  'Organic Search & AI Citation (GEO) Dominance',
  'Full-Funnel Conversion & Attribution Overhaul',
];
