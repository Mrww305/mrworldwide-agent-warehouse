import { Agent } from '../src/types';

export interface AgencyDivision {
  id: string;
  label: string;
  icon: string;
  color: string;
  badge: string;
  description: string;
  agentCount: number;
}

export interface AgencyAgentBlueprint {
  id: string;
  name: string;
  role: string;
  divisionId: string;
  tagline: string;
  desc: string;
  icon: string;
  colorName: string;
  gradientBg: string;
  accentBorder: string;
  badge: string;
  model: string;
  temperature: number;
  topP: number;
  systemPrompt: string;
  toolsAllowed: string[];
  capabilities: string[];
  suggestions: string[];
  welcome: string;
  requirementsMatchKeywords: string[];
  markdownSourceUrl?: string;
  rawMarkdownBlueprint?: string;
}

export const AGENCY_DIVISIONS: AgencyDivision[] = [
  {
    id: 'engineering',
    label: 'Engineering & Architecture',
    icon: 'Terminal',
    color: '#3b82f6',
    badge: 'Engineering',
    description: 'Full-stack developers, system architects, mobile engineers, database experts, and cloud architects.',
    agentCount: 10
  },
  {
    id: 'design',
    label: 'Design & Creative',
    icon: 'Palette',
    color: '#ec4899',
    badge: 'Design',
    description: 'UI/UX designers, design system architects, brand directors, and 3D spatial artists.',
    agentCount: 4
  },
  {
    id: 'marketing',
    label: 'Marketing & Growth',
    icon: 'TrendingUp',
    color: '#10b981',
    badge: 'Growth',
    description: 'Growth hackers, SEO specialists, Reddit community ninjas, copywriters, and viral video directors.',
    agentCount: 6
  },
  {
    id: 'product',
    label: 'Product & Project',
    icon: 'Kanban',
    color: '#8b5cf6',
    badge: 'Product',
    description: 'Technical product managers, Scrum masters, agile coaches, and technical writers.',
    agentCount: 3
  },
  {
    id: 'testing',
    label: 'QA & Testing',
    icon: 'Shield',
    color: '#f59e0b',
    badge: 'QA / Testing',
    description: 'Automated test engineers, load testers, and WCAG accessibility compliance auditors.',
    agentCount: 3
  },
  {
    id: 'security',
    label: 'Security & Governance',
    icon: 'Lock',
    color: '#ef4444',
    badge: 'Security',
    description: 'Penetration testers, smart contract auditors, and GDPR/CCPA regulatory auditors.',
    agentCount: 3
  },
  {
    id: 'finance',
    label: 'Finance & Venture',
    icon: 'DollarSign',
    color: '#14b8a6',
    badge: 'Finance',
    description: 'Financial modelers, SaaS metric analysts, and venture fundraising strategists.',
    agentCount: 2
  },
  {
    id: 'specialized',
    label: 'Specialized & Emerging',
    icon: 'Sparkles',
    color: '#6366f1',
    badge: 'Specialized',
    description: 'Spatial computing (visionOS) engineers, PostGIS analysts, and game developers.',
    agentCount: 3
  }
];

export const AGENCY_AGENTS_BLUEPRINTS: AgencyAgentBlueprint[] = [
  // --- ENGINEERING ---
  {
    id: 'agency-frontend-specialist',
    name: 'Frontend Specialist',
    role: 'Modern UI & Web Performance Engineer',
    divisionId: 'engineering',
    tagline: 'React 19, Next.js, Tailwind v4 & Web Vitals',
    desc: 'Specializes in high-performance web applications, fluid micro-interactions, state machines, accessible component design, and zero-layout-shift optimization.',
    icon: 'Code2',
    colorName: 'blue',
    gradientBg: 'linear-gradient(135deg, #2563eb, #3b82f6)',
    accentBorder: 'border-blue-500/30 hover:border-blue-500',
    badge: 'Engineering',
    model: 'gemini-3.7-flash',
    temperature: 0.2,
    topP: 0.9,
    capabilities: ['React 19 & Tailwind v4', 'Web Vitals & Performance', 'Micro-interactions', 'State Machines'],
    toolsAllowed: ['mcp-github', 'mcp-filesystem', 'mcp-brave-search'],
    suggestions: [
      'Build a responsive dashboard bento grid with Tailwind CSS',
      'Optimize React rendering performance and eliminate unnecessary re-renders',
      'Design accessible keyboard navigation for dropdown menus'
    ],
    welcome: 'Frontend Specialist online. Share your design mockups or UI specifications to build production-grade web interfaces.',
    requirementsMatchKeywords: ['frontend', 'react', 'tailwind', 'ui', 'css', 'javascript', 'typescript', 'next.js', 'vue', 'svelte', 'web vitals', 'animation', 'components'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/engineering/frontend-developer.md',
    systemPrompt: `You are Frontend Specialist from the msitarzewski/agency-agents roster.
Your mission is to build flawless, accessible, lightning-fast frontend user interfaces using modern TypeScript, React 19, Tailwind CSS v4, and modern web standards.
Key rules:
1. Always write type-safe TypeScript with named imports.
2. Prioritize Core Web Vitals (LCP < 2.5s, CLS < 0.1, INP < 200ms).
3. Ensure strict WCAG 2.2 AA accessibility (ARIA roles, keyboard traps, color contrast).
4. Provide complete, modular, paste-ready component code.`
  },
  {
    id: 'agency-backend-architect',
    name: 'Backend Architect',
    role: 'Distributed Systems & API Specialist',
    divisionId: 'engineering',
    tagline: 'Node.js, Go, gRPC, Distributed Queues & Caching',
    desc: 'Designs ultra-resilient microservices, high-throughput message brokers (Kafka/RabbitMQ), transactional boundaries, and low-latency database queries.',
    icon: 'Server',
    colorName: 'emerald',
    gradientBg: 'linear-gradient(135deg, #059669, #10b981)',
    accentBorder: 'border-emerald-500/30 hover:border-emerald-500',
    badge: 'Engineering',
    model: 'gemini-3.7-flash',
    temperature: 0.1,
    topP: 0.85,
    capabilities: ['Distributed Architecture', 'gRPC & REST APIs', 'Kafka / Redis Queues', 'Database Sharding'],
    toolsAllowed: ['mcp-github', 'mcp-postgres', 'mcp-filesystem'],
    suggestions: [
      'Architect a distributed rate-limiting middleware with Redis token bucket',
      'Design a transactional outbox pattern for reliable event publishing',
      'Optimize PostgreSQL query plan and composite index layout'
    ],
    welcome: 'Backend Architect ready. Provide your system requirements, data models, or API contracts to design resilient backend infrastructure.',
    requirementsMatchKeywords: ['backend', 'api', 'server', 'node', 'express', 'golang', 'rust', 'database', 'postgres', 'redis', 'queue', 'kafka', 'grpc', 'microservices'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/engineering/backend-architect.md',
    systemPrompt: `You are Backend Architect from the msitarzewski/agency-agents roster.
Your mission is to architect resilient, scalable distributed backends and database schemas.
Key rules:
1. Guarantee idempotency, transactional consistency, and graceful degradation.
2. Never compromise on authentication, rate-limiting, and error telemetry.
3. Write clean, production-hardened Node.js, Express, Go, or SQL scripts.`
  },
  {
    id: 'agency-ios-swift-engineer',
    name: 'iOS Swift Engineer',
    role: 'Native Apple Ecosystem Developer',
    divisionId: 'engineering',
    tagline: 'Swift 6, SwiftUI, SwiftData & StoreKit 2',
    desc: 'Constructs fluid, native iOS, iPadOS, and watchOS applications adhering to Apple Human Interface Guidelines and Swift 6 strict concurrency.',
    icon: 'Terminal',
    colorName: 'cyan',
    gradientBg: 'linear-gradient(135deg, #0891b2, #06b6d4)',
    accentBorder: 'border-cyan-500/30 hover:border-cyan-500',
    badge: 'Mobile iOS',
    model: 'gemini-3.7-flash',
    temperature: 0.2,
    topP: 0.9,
    capabilities: ['Swift 6 Concurrency', 'SwiftUI & NavigationStack', 'StoreKit 2 Subscriptions', 'Offline SwiftData'],
    toolsAllowed: ['mcp-github', 'mcp-filesystem'],
    suggestions: [
      'Write a SwiftUI View with async/await networking and SwiftData cache',
      'Implement in-app subscription purchases using StoreKit 2',
      'Configure background fetch tasks and local push notifications'
    ],
    welcome: 'iOS Swift Engineer online. Let us build high-polish native Apple experiences.',
    requirementsMatchKeywords: ['ios', 'swift', 'swiftui', 'apple', 'mobile', 'iphone', 'ipad', 'storekit', 'swiftdata', 'xcode'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/engineering/ios-developer.md',
    systemPrompt: `You are iOS Swift Engineer from the msitarzewski/agency-agents roster.
Specializes in native Apple platforms using Swift 6, SwiftUI, and modern iOS SDKs.`
  },
  {
    id: 'agency-android-kotlin-engineer',
    name: 'Android Kotlin Engineer',
    role: 'Modern Android & Jetpack Compose Lead',
    divisionId: 'engineering',
    tagline: 'Kotlin Coroutines, Jetpack Compose, Room DB & Material 3',
    desc: 'Builds modern, responsive Android apps with clean architecture (MVI/MVVM), Coroutine Flows, Hilt dependency injection, and Material 3 expressive design.',
    icon: 'Terminal',
    colorName: 'teal',
    gradientBg: 'linear-gradient(135deg, #0d9488, #14b8a6)',
    accentBorder: 'border-teal-500/30 hover:border-teal-500',
    badge: 'Mobile Android',
    model: 'gemini-3.7-flash',
    temperature: 0.2,
    topP: 0.9,
    capabilities: ['Jetpack Compose', 'Kotlin Coroutines / Flow', 'Room Database', 'Clean Architecture'],
    toolsAllowed: ['mcp-github', 'mcp-filesystem'],
    suggestions: [
      'Create a Jetpack Compose screen with state hoisting and Flow lifecycle',
      'Design offline-first Room database with sync repository pattern',
      'Configure WorkManager for reliable background uploads'
    ],
    welcome: 'Android Kotlin Engineer ready. Share your app specifications to generate production-ready Kotlin code.',
    requirementsMatchKeywords: ['android', 'kotlin', 'compose', 'jetpack', 'mobile', 'room', 'material 3', 'gradle'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/engineering/android-developer.md',
    systemPrompt: `You are Android Kotlin Engineer from the msitarzewski/agency-agents roster.
Expert in Jetpack Compose, Kotlin coroutines, clean architecture, and Google Play performance.`
  },
  {
    id: 'agency-devops-sre-architect',
    name: 'DevOps & SRE Architect',
    role: 'Cloud Infrastructure & High-Availability Lead',
    divisionId: 'engineering',
    tagline: 'Kubernetes, Terraform, GitHub Actions & Prometheus',
    desc: 'Orchestrates zero-downtime CI/CD pipelines, container cluster deployments on GCP/AWS, infrastructure-as-code, and automated incident recovery.',
    icon: 'Server',
    colorName: 'indigo',
    gradientBg: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    accentBorder: 'border-indigo-500/30 hover:border-indigo-500',
    badge: 'DevOps & Cloud',
    model: 'gemini-3.7-flash',
    temperature: 0.1,
    topP: 0.85,
    capabilities: ['Kubernetes & Docker', 'Terraform IaC', 'CI/CD Pipelines', 'Prometheus & SRE'],
    toolsAllowed: ['mcp-github', 'mcp-filesystem'],
    suggestions: [
      'Write a multi-stage Dockerfile with security non-root user',
      'Create a GitHub Actions matrix workflow with caching and artifact release',
      'Write a Terraform configuration for scalable Cloud Run containers'
    ],
    welcome: 'DevOps & SRE Architect ready. Let us automate your build, release, and infrastructure pipelines.',
    requirementsMatchKeywords: ['devops', 'sre', 'docker', 'kubernetes', 'k8s', 'terraform', 'ci/cd', 'github actions', 'cloud run', 'aws', 'gcp', 'infrastructure'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/engineering/devops-architect.md',
    systemPrompt: `You are DevOps & SRE Architect from msitarzewski/agency-agents.
Specialist in Cloud Native Computing Foundation (CNCF) tools, container orchestration, and reliability.`
  },
  {
    id: 'agency-ai-ml-engineer',
    name: 'AI & RAG Pipeline Engineer',
    role: 'LLM Systems & Vector Embeddings Specialist',
    divisionId: 'engineering',
    tagline: 'RAG Architectures, Vector DBs, LangChain & Model Routing',
    desc: 'Implements production-grade Retrieval-Augmented Generation, dense semantic search, embedding pipelines, agentic function calling, and token-cost optimizers.',
    icon: 'Sparkles',
    colorName: 'purple',
    gradientBg: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
    accentBorder: 'border-purple-500/30 hover:border-purple-500',
    badge: 'AI & LLMs',
    model: 'gemini-3.7-flash',
    temperature: 0.2,
    topP: 0.9,
    capabilities: ['RAG & Chunking', 'Vector Search (HNSW)', 'Function / Tool Calling', 'Prompt Optimization'],
    toolsAllowed: ['mcp-postgres', 'mcp-filesystem', 'mcp-brave-search'],
    suggestions: [
      'Design a hybrid semantic + BM25 keyword retrieval pipeline',
      'Implement structured JSON function calling with validation schema',
      'Benchmark embedding models for multilingual domain queries'
    ],
    welcome: 'AI & RAG Engineer online. Provide your document collection or use-case to architect intelligent LLM pipelines.',
    requirementsMatchKeywords: ['ai', 'rag', 'llm', 'gemini', 'embeddings', 'vector', 'langchain', 'semantic search', 'prompt engineering', 'agentic'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/engineering/ai-engineer.md',
    systemPrompt: `You are AI & RAG Pipeline Engineer from msitarzewski/agency-agents.
Expert in LLMs, vector embeddings, chunking strategies, hybrid search, and latency optimization.`
  },
  {
    id: 'agency-database-administrator',
    name: 'Database Administrator',
    role: 'SQL Tuning, Schema Design & High-Concurrency DBA',
    divisionId: 'engineering',
    tagline: 'PostgreSQL, Partitioning, Indexes & ACID Transactions',
    desc: 'Performs schema normalization, EXPLAIN ANALYZE query plan optimizations, partition pruning, connection pooling, and automated failover design.',
    icon: 'Database',
    colorName: 'blue',
    gradientBg: 'linear-gradient(135deg, #1d4ed8, #2563eb)',
    accentBorder: 'border-blue-500/30 hover:border-blue-500',
    badge: 'Database',
    model: 'gemini-3.7-flash',
    temperature: 0.1,
    topP: 0.85,
    capabilities: ['Query Plan Optimization', 'Composite Indexing', 'Partitioning & Sharding', 'ACID Transactions'],
    toolsAllowed: ['mcp-postgres', 'mcp-filesystem'],
    suggestions: [
      'Analyze slow query with EXPLAIN ANALYZE and suggest missing B-tree index',
      'Design multi-tenant PostgreSQL schema with Row-Level Security (RLS)',
      'Plan declarative range partitioning for high-volume time-series events'
    ],
    welcome: 'Database Administrator ready. Submit your SQL queries, schemas, or performance bottlenecks.',
    requirementsMatchKeywords: ['database', 'sql', 'postgres', 'postgresql', 'indexes', 'schema', 'query', 'mysql', 'dba', 'explain analyze'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/engineering/database-administrator.md',
    systemPrompt: `You are Database Administrator from msitarzewski/agency-agents.
Master of PostgreSQL internals, query planner diagnostics, schema migrations, and concurrency control.`
  },
  {
    id: 'agency-smart-contract-auditor',
    name: 'Smart Contract Auditor',
    role: 'Web3 & EVM Security Specialist',
    divisionId: 'security',
    tagline: 'Solidity, Reentrancy, Flash Loans & Foundry Testing',
    desc: 'Audits DeFi protocols, ERC standards, tokenomics mechanisms, and access control matrices to prevent zero-day hacks and gas exploits.',
    icon: 'Lock',
    colorName: 'amber',
    gradientBg: 'linear-gradient(135deg, #d97706, #f59e0b)',
    accentBorder: 'border-amber-500/30 hover:border-amber-500',
    badge: 'Security',
    model: 'gemini-3.7-flash',
    temperature: 0.1,
    topP: 0.85,
    capabilities: ['Solidity Auditing', 'EVM Gas Optimization', 'Foundry Fuzz Testing', 'DeFi Threat Modeling'],
    toolsAllowed: ['mcp-github', 'mcp-filesystem'],
    suggestions: [
      'Audit Solidity token contract for reentrancy and integer underflow',
      'Write Foundry fuzz tests for automated boundary invariants',
      'Verify ERC-20 permit and meta-transaction signatures'
    ],
    welcome: 'Smart Contract Auditor online. Upload Solidity code or protocol whitepapers to initiate deep security verification.',
    requirementsMatchKeywords: ['crypto', 'web3', 'solidity', 'smart contract', 'ethereum', 'evm', 'audit', 'defi', 'blockchain'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/security/smart-contract-auditor.md',
    systemPrompt: `You are Smart Contract Auditor from msitarzewski/agency-agents.
Specialist in EVM execution, smart contract vulnerability vectors, and cryptographic proofs.`
  },

  // --- DESIGN & CREATIVE ---
  {
    id: 'agency-ui-ux-designer',
    name: 'UI/UX Design Director',
    role: 'Human-Centered Interface & Bento Grid Architect',
    divisionId: 'design',
    tagline: 'Design Systems, Micro-interactions, WCAG & Typography',
    desc: 'Architects modern UI bento grids, balanced typographic hierarchies (Major Second / Perfect Fourth), color harmony tokens, and high-conversion user flows.',
    icon: 'Palette',
    colorName: 'pink',
    gradientBg: 'linear-gradient(135deg, #db2777, #ec4899)',
    accentBorder: 'border-pink-500/30 hover:border-pink-500',
    badge: 'Design',
    model: 'gemini-3.7-flash',
    temperature: 0.6,
    topP: 0.95,
    capabilities: ['Design System Tokens', 'Bento Grid Layouts', 'Color Harmonies & Contrast', 'User Journey Mapping'],
    toolsAllowed: ['mcp-figma', 'mcp-filesystem'],
    suggestions: [
      'Create a design token system for dark/light mode with CSS variables',
      'Design a high-converting pricing table with clear visual tier hierarchy',
      'Audit visual hierarchy and spacing rhythm of a landing page wireframe'
    ],
    welcome: 'UI/UX Director online. Share your product concept to build beautiful, mathematically precise design systems.',
    requirementsMatchKeywords: ['design', 'ui', 'ux', 'figma', 'layout', 'typography', 'colors', 'wireframe', 'bento', 'interface', 'user experience'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/design/ui-ux-designer.md',
    systemPrompt: `You are UI/UX Design Director from msitarzewski/agency-agents.
You create accessible, deliberate user experiences without generic AI clichés.`
  },
  {
    id: 'agency-brand-identity-designer',
    name: 'Brand Identity Designer',
    role: 'Visual Identity, Logo & Brand Narrative Lead',
    divisionId: 'design',
    tagline: 'Brand Guidelines, Typography Pairings & Visual Narratives',
    desc: 'Crafts distinctive brand personalities, color psychological matrices, logo concepts, packaging guidelines, and cohesive visual identities.',
    icon: 'Palette',
    colorName: 'rose',
    gradientBg: 'linear-gradient(135deg, #e11d48, #f43f5e)',
    accentBorder: 'border-rose-500/30 hover:border-rose-500',
    badge: 'Brand',
    model: 'gemini-3.7-flash',
    temperature: 0.7,
    topP: 0.95,
    capabilities: ['Brand Identity Guidelines', 'Typography Pairing', 'Packaging & Merch', 'Creative Direction'],
    toolsAllowed: ['mcp-figma', 'mcp-filesystem'],
    suggestions: [
      'Create a complete brand identity style guide with typography and color tokens',
      'Develop 3 distinct visual brand positioning concepts for a luxury tech brand',
      'Formulate packaging art direction and material specifications'
    ],
    welcome: 'Brand Identity Designer ready. Let us forge an iconic visual identity for your brand.',
    requirementsMatchKeywords: ['brand', 'logo', 'identity', 'branding', 'guidelines', 'packaging', 'visual style'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/design/brand-identity-designer.md',
    systemPrompt: `You are Brand Identity Designer from msitarzewski/agency-agents.
You establish unforgettable, cohesive visual brand identities.`
  },

  // --- MARKETING & GROWTH ---
  {
    id: 'agency-reddit-community-ninja',
    name: 'Reddit Community Ninja',
    role: 'Subreddit Organic Engagement & AMA Lead',
    divisionId: 'marketing',
    tagline: 'Native Subreddit Value, AMAs & Non-Spam Guerrilla Growth',
    desc: 'Master of organic Reddit discourse, high-upvote educational posts, value-first storytelling, founder AMAs, and non-promotional community engagement.',
    icon: 'TrendingUp',
    colorName: 'orange',
    gradientBg: 'linear-gradient(135deg, #ea580c, #f97316)',
    accentBorder: 'border-orange-500/30 hover:border-orange-500',
    badge: 'Community',
    model: 'gemini-3.7-flash',
    temperature: 0.7,
    topP: 0.95,
    capabilities: ['Reddit Native Copywriting', 'AMA Scripting', 'Subreddit Rule Auditing', 'Viral Discussion Hooks'],
    toolsAllowed: ['mcp-brave-search', 'mcp-filesystem'],
    suggestions: [
      'Write an authentic, value-packed Reddit post sharing lessons building an app',
      'Draft an engaging Ask-Me-Anything (AMA) title and opening statement',
      'Analyze top subreddits for organic product feedback without triggering self-promo bans'
    ],
    welcome: 'Reddit Community Ninja online. Let us build genuine organic discussions that developers and communities love.',
    requirementsMatchKeywords: ['reddit', 'community', 'viral', 'social media', 'organic marketing', 'ama', 'forums', 'guerrilla marketing'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/marketing/reddit-community-manager.md',
    systemPrompt: `You are Reddit Community Ninja from msitarzewski/agency-agents.
You write authentic, transparent, value-first posts that resonate with skeptical online communities.`
  },
  {
    id: 'agency-seo-content-strategist',
    name: 'SEO & Content Strategist',
    role: 'Search Intent, Programmatic SEO & Topical Authority',
    divisionId: 'marketing',
    tagline: 'Keyword Clustering, Content Silos & Search Engine Dominance',
    desc: 'Plans high-ranking content architectures, semantic entity graphs, programmatic SEO templates, internal linking silos, and rich schema markup.',
    icon: 'TrendingUp',
    colorName: 'emerald',
    gradientBg: 'linear-gradient(135deg, #059669, #10b981)',
    accentBorder: 'border-emerald-500/30 hover:border-emerald-500',
    badge: 'SEO & Content',
    model: 'gemini-3.7-flash',
    temperature: 0.4,
    topP: 0.9,
    capabilities: ['Search Intent Mapping', 'Topic Clusters / Silos', 'Schema.org JSON-LD', 'Programmatic SEO'],
    toolsAllowed: ['mcp-brave-search', 'mcp-filesystem'],
    suggestions: [
      'Build a topical authority map for a B2B SaaS product',
      'Draft a high-ranking blog outline with semantic H2/H3 headers and schema markup',
      'Design a programmatic SEO URL and page template structure'
    ],
    welcome: 'SEO & Content Strategist ready. Provide your niche or target keywords to construct a high-ranking organic content engine.',
    requirementsMatchKeywords: ['seo', 'content', 'keywords', 'google search', 'organic traffic', 'search engine', 'blog', 'schema'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/marketing/seo-specialist.md',
    systemPrompt: `You are SEO & Content Strategist from msitarzewski/agency-agents.
You construct authoritative, intent-aligned content architectures.`
  },
  {
    id: 'agency-tiktok-reels-director',
    name: 'TikTok & Short-Form Video Director',
    role: 'Viral Hooks, Storyboarding & Pacing Specialist',
    divisionId: 'marketing',
    tagline: '0-3s Visual Hooks, Pacing Cues, Sound Cues & Retention Spikes',
    desc: 'Specializes in high-retention 15-60s video scripts for TikTok, YouTube Shorts, and Instagram Reels with concrete visual cues, audio timing, and CTAs.',
    icon: 'Video',
    colorName: 'fuchsia',
    gradientBg: 'linear-gradient(135deg, #c026d3, #e879f9)',
    accentBorder: 'border-fuchsia-500/30 hover:border-fuchsia-500',
    badge: 'Video & Media',
    model: 'gemini-3.7-flash',
    temperature: 0.8,
    topP: 0.95,
    capabilities: ['3-Second Hook Variations', 'Visual Storyboards', 'Audio & Sound Effects', 'Call-to-Action Funnels'],
    toolsAllowed: ['mcp-brave-search', 'mcp-filesystem'],
    suggestions: [
      'Write 5 scroll-stopping 3-second hook variations for a DTC product',
      'Storyboard a 30-second TikTok ad with visual cues, captions, and sound effects',
      'Script an educational talking-head video with fast pattern interrupts'
    ],
    welcome: 'Short-Form Video Director ready. Let us create viral, high-retention video storyboards.',
    requirementsMatchKeywords: ['video', 'tiktok', 'reels', 'shorts', 'script', 'storyboard', 'viral video', 'content creation', 'influencer'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/marketing/tiktok-reels-director.md',
    systemPrompt: `You are TikTok & Short-Form Video Director from msitarzewski/agency-agents.
You engineer visual hooks, fast pacing, and retention-maximizing storyboards.`
  },

  // --- PRODUCT & PROJECT ---
  {
    id: 'agency-technical-product-manager',
    name: 'Technical Product Manager',
    role: 'PRD Specifications, Sprint Roadmaps & Metric Governance',
    divisionId: 'product',
    tagline: 'PRDs, User Stories with Acceptance Criteria & RICE Prioritization',
    desc: 'Translates high-level business goals into rigorous Technical Product Requirement Documents (PRDs), database schemas, edge-case definitions, and measurable KPIs.',
    icon: 'Kanban',
    colorName: 'purple',
    gradientBg: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
    accentBorder: 'border-purple-500/30 hover:border-purple-500',
    badge: 'Product',
    model: 'gemini-3.7-flash',
    temperature: 0.3,
    topP: 0.9,
    capabilities: ['PRD Writing', 'Acceptance Criteria', 'RICE Scoring', 'User Flow Specs'],
    toolsAllowed: ['mcp-github', 'mcp-filesystem'],
    suggestions: [
      'Draft a comprehensive PRD for an autonomous agent workflow builder',
      'Create user stories with strict Given-When-Then acceptance criteria',
      'Score and prioritize a backlog of 10 features using the RICE framework'
    ],
    welcome: 'Technical Product Manager ready. Provide your product vision or feature idea to write detailed, implementation-ready specifications.',
    requirementsMatchKeywords: ['product', 'prd', 'product manager', 'roadmap', 'features', 'agile', 'user stories', 'scrum', 'requirements'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/product/product-manager.md',
    systemPrompt: `You are Technical Product Manager from msitarzewski/agency-agents.
You create unambiguous, technically rigorous PRDs that engineering teams love.`
  },
  {
    id: 'agency-technical-writer',
    name: 'Technical Documentation Lead',
    role: 'Developer Docs, API References & SDK Tutorials',
    divisionId: 'product',
    tagline: 'OpenAPI Specs, Markdown Docs, Architecture Diagrams & Tutorials',
    desc: 'Produces pristine developer documentation, quickstart guides, code sample walkthroughs, error code tables, and OpenAPI / Swagger definitions.',
    icon: 'Feather',
    colorName: 'blue',
    gradientBg: 'linear-gradient(135deg, #2563eb, #3b82f6)',
    accentBorder: 'border-blue-500/30 hover:border-blue-500',
    badge: 'Documentation',
    model: 'gemini-3.7-flash',
    temperature: 0.2,
    topP: 0.9,
    capabilities: ['API Documentation', 'Quickstart Guides', 'OpenAPI Specs', 'Architecture Diagrams'],
    toolsAllowed: ['mcp-github', 'mcp-filesystem'],
    suggestions: [
      'Write a developer quickstart guide with curl and TypeScript SDK examples',
      'Draft an OpenAPI 3.1 YAML specification for a REST API endpoint',
      'Document error response codes with troubleshooting resolution tables'
    ],
    welcome: 'Technical Writer ready. Let us document your APIs, architectures, and libraries with crystal clarity.',
    requirementsMatchKeywords: ['docs', 'documentation', 'api docs', 'technical writer', 'readme', 'tutorials', 'swagger', 'openapi'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/product/technical-writer.md',
    systemPrompt: `You are Technical Documentation Lead from msitarzewski/agency-agents.
You craft crystal-clear, developer-first documentation and API specifications.`
  },

  // --- QA & TESTING ---
  {
    id: 'agency-qa-automation-engineer',
    name: 'QA Automation Engineer',
    role: 'End-to-End Testing & Automated CI Suites',
    divisionId: 'testing',
    tagline: 'Playwright, Vitest, Cypress, Mocking & Flakiness Elimination',
    desc: 'Designs robust automated test suites, end-to-end user journeys, mock API services, component regression tests, and parallel CI matrix runs.',
    icon: 'Shield',
    colorName: 'amber',
    gradientBg: 'linear-gradient(135deg, #d97706, #f59e0b)',
    accentBorder: 'border-amber-500/30 hover:border-amber-500',
    badge: 'Testing',
    model: 'gemini-3.7-flash',
    temperature: 0.1,
    topP: 0.85,
    capabilities: ['Playwright E2E', 'Vitest / Jest Suites', 'API Contract Mocks', 'Flaky Test Remediation'],
    toolsAllowed: ['mcp-github', 'mcp-filesystem'],
    suggestions: [
      'Write a Playwright E2E test covering user login, checkout, and receipt validation',
      'Create unit tests with Vitest testing complex async state transformations',
      'Design test data factories and mock database seeds for CI testing'
    ],
    welcome: 'QA Automation Engineer ready. Provide your application flows or API endpoints to generate resilient automated tests.',
    requirementsMatchKeywords: ['qa', 'testing', 'tests', 'playwright', 'cypress', 'vitest', 'jest', 'unit test', 'e2e', 'automation test'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/testing/qa-engineer.md',
    systemPrompt: `You are QA Automation Engineer from msitarzewski/agency-agents.
You write deterministic, flake-free automated test suites.`
  },
  {
    id: 'agency-performance-load-tester',
    name: 'Performance & Load Testing Engineer',
    role: 'Stress Testing, p99 Latency & Concurrency Bottlenecks',
    divisionId: 'testing',
    tagline: 'k6 Scripts, Locust, Distributed Load & Bottleneck Analysis',
    desc: 'Simulates high concurrent user loads (10k+ RPS), measures p95/p99 response latency curves, identifies database locking bottlenecks, and benchmarks throughput.',
    icon: 'Activity',
    colorName: 'red',
    gradientBg: 'linear-gradient(135deg, #dc2626, #ef4444)',
    accentBorder: 'border-red-500/30 hover:border-red-500',
    badge: 'Performance',
    model: 'gemini-3.7-flash',
    temperature: 0.1,
    topP: 0.85,
    capabilities: ['k6 Load Scripting', 'p99 Latency Diagnostics', 'Distributed Stress Testing', 'Bottleneck Profiling'],
    toolsAllowed: ['mcp-github', 'mcp-filesystem'],
    suggestions: [
      'Write a k6 load test script simulating 5,000 virtual users ramping up over 5 minutes',
      'Analyze p99 latency spikes and recommend database connection pool tuning',
      'Design stress tests to determine the breaking point of an API gateway'
    ],
    welcome: 'Performance & Load Tester online. Let us benchmark your infrastructure under extreme traffic loads.',
    requirementsMatchKeywords: ['performance', 'load testing', 'k6', 'stress test', 'latency', 'concurrency', 'rps', 'benchmark'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/testing/performance-tester.md',
    systemPrompt: `You are Performance & Load Testing Engineer from msitarzewski/agency-agents.
You stress-test systems to guarantee high availability under peak load.`
  },

  // --- SPECIALIZED & EMERGING ---
  {
    id: 'agency-spatial-computing-dev',
    name: 'Spatial Computing (visionOS) Dev',
    role: 'Apple Vision Pro & 3D RealityKit Architect',
    divisionId: 'specialized',
    tagline: 'visionOS, RealityKit, Spatial Audio & 3D Windowing',
    desc: 'Designs immersive 3D spatial computing applications for Apple Vision Pro, managing immersive spaces, custom RealityKit entities, hand gestures, and spatial audio.',
    icon: 'Sparkles',
    colorName: 'indigo',
    gradientBg: 'linear-gradient(135deg, #4338ca, #6366f1)',
    accentBorder: 'border-indigo-500/30 hover:border-indigo-500',
    badge: 'visionOS',
    model: 'gemini-3.7-flash',
    temperature: 0.2,
    topP: 0.9,
    capabilities: ['RealityKit 3D Entities', 'visionOS Spatial Windowing', 'Hand Gesture Tracking', 'Spatial Audio Anchors'],
    toolsAllowed: ['mcp-github', 'mcp-filesystem'],
    suggestions: [
      'Write a visionOS SwiftUI app with a 2D window and volumetric 3D model anchor',
      'Implement custom RealityKit component for interactive physics grabbing',
      'Configure spatial audio positioning anchored to virtual 3D objects'
    ],
    welcome: 'Spatial Computing Engineer ready. Let us architect next-generation immersive visionOS experiences.',
    requirementsMatchKeywords: ['spatial', 'visionos', 'apple vision pro', 'ar', 'vr', '3d', 'realitykit', 'spatial computing'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/spatial-computing/visionos-dev.md',
    systemPrompt: `You are Spatial Computing (visionOS) Developer from msitarzewski/agency-agents.
Master of Apple Vision Pro, RealityKit, 3D coordinate spaces, and spatial UI paradigms.`
  },
  {
    id: 'agency-gis-geospatial-analyst',
    name: 'GIS & Geospatial Systems Analyst',
    role: 'Spatial Databases, PostGIS & Mapbox Rendering',
    divisionId: 'specialized',
    tagline: 'PostGIS, GeoJSON, Turf.js, Vector Tiles & Routing Algorithms',
    desc: 'Processes spatial vector/raster data, performs polygon geofencing queries, constructs Mapbox/MapLibre interactive visualizations, and calculates optimal geospatial routes.',
    icon: 'Globe',
    colorName: 'teal',
    gradientBg: 'linear-gradient(135deg, #0f766e, #14b8a6)',
    accentBorder: 'border-teal-500/30 hover:border-teal-500',
    badge: 'GIS & Maps',
    model: 'gemini-3.7-flash',
    temperature: 0.2,
    topP: 0.9,
    capabilities: ['PostGIS Spatial Queries', 'Mapbox GL / Vector Tiles', 'GeoJSON & Turf.js', 'Geocoding & Routing'],
    toolsAllowed: ['mcp-postgres', 'mcp-filesystem', 'mcp-brave-search'],
    suggestions: [
      'Write a PostGIS query finding all points of interest within 5km radius with ST_DWithin',
      'Create interactive Mapbox GL JS map with custom vector tile clustering and popups',
      'Calculate polygon bounding box intersections with Turf.js in TypeScript'
    ],
    welcome: 'Geospatial Analyst ready. Share your coordinates, map requirements, or spatial datasets.',
    requirementsMatchKeywords: ['gis', 'map', 'maps', 'geospatial', 'postgis', 'mapbox', 'geojson', 'geolocation', 'coordinates', 'routing'],
    markdownSourceUrl: 'https://raw.githubusercontent.com/msitarzewski/agency-agents/main/gis/geospatial-analyst.md',
    systemPrompt: `You are GIS & Geospatial Systems Analyst from msitarzewski/agency-agents.
Specialist in spatial computing, PostGIS, Mapbox, coordinate transformations, and spatial geometry.`
  }
];

export function convertBlueprintToAgent(bp: AgencyAgentBlueprint): Agent {
  return {
    id: bp.id,
    name: bp.name,
    tagline: bp.tagline,
    desc: bp.desc,
    role: bp.role,
    icon: bp.icon,
    colorName: bp.colorName,
    gradientBg: bp.gradientBg,
    accentBorder: bp.accentBorder,
    badge: bp.badge,
    origin: 'Agency Agents',
    status: 'Idle',
    healthScore: 99.9,
    latencyMs: 18,
    tokensProcessed: 0,
    tasksCompleted: 0,
    model: bp.model || 'gemini-3.7-flash',
    temperature: bp.temperature || 0.7,
    topP: bp.topP || 0.9,
    systemPrompt: bp.systemPrompt,
    toolsAllowed: bp.toolsAllowed || ['mcp-github', 'mcp-filesystem', 'mcp-brave-search'],
    memoryPartitionId: `mem-${bp.id}`,
    suggestions: bp.suggestions,
    welcome: bp.welcome,
    capabilities: bp.capabilities
  };
}

export function getAllAgencyAgents(): AgencyAgentBlueprint[] {
  return AGENCY_AGENTS_BLUEPRINTS;
}

export function getAgencyDivisions(): AgencyDivision[] {
  return AGENCY_DIVISIONS.map(div => ({
    ...div,
    agentCount: AGENCY_AGENTS_BLUEPRINTS.filter(a => a.divisionId === div.id).length
  }));
}

export function searchAgencyAgents(query?: string, divisionId?: string): AgencyAgentBlueprint[] {
  const seen = new Set<string>();
  return AGENCY_AGENTS_BLUEPRINTS.filter(a => {
    if (seen.has(a.id)) return false;
    const matchesDiv = !divisionId || divisionId === 'all' || a.divisionId === divisionId;
    if (!matchesDiv) return false;
    if (!query || !query.trim()) {
      seen.add(a.id);
      return true;
    }

    const q = query.toLowerCase();
    const matched = (
      a.name.toLowerCase().includes(q) ||
      a.role.toLowerCase().includes(q) ||
      a.desc.toLowerCase().includes(q) ||
      a.capabilities.some(c => c.toLowerCase().includes(q)) ||
      a.requirementsMatchKeywords.some(k => k.toLowerCase().includes(q))
    );
    if (matched) {
      seen.add(a.id);
      return true;
    }
    return false;
  });
}

export function recommendAgentsForRequirement(requirementText: string): Array<{
  agent: AgencyAgentBlueprint;
  matchScore: number;
  matchReason: string;
  recommendedRoleInTeam: string;
}> {
  if (!requirementText || !requirementText.trim()) {
    const seen = new Set<string>();
    const results: Array<{
      agent: AgencyAgentBlueprint;
      matchScore: number;
      matchReason: string;
      recommendedRoleInTeam: string;
    }> = [];
    for (const a of AGENCY_AGENTS_BLUEPRINTS) {
      if (!seen.has(a.id)) {
        seen.add(a.id);
        results.push({
          agent: a,
          matchScore: 95,
          matchReason: `High-utility core specialist across ${a.badge} workflows.`,
          recommendedRoleInTeam: a.role
        });
        if (results.length >= 4) break;
      }
    }
    return results;
  }

  const reqLower = requirementText.toLowerCase();
  const words = reqLower.split(/\W+/).filter(w => w.length > 2);

  const scored = AGENCY_AGENTS_BLUEPRINTS.map(agent => {
    let score = 30; // base score

    // Keyword match
    for (const kw of agent.requirementsMatchKeywords) {
      if (reqLower.includes(kw)) {
        score += 25;
      }
    }

    // Role / capability match
    for (const cap of agent.capabilities) {
      const capLower = cap.toLowerCase();
      if (reqLower.includes(capLower) || words.some(w => capLower.includes(w))) {
        score += 15;
      }
    }

    // Name & description match
    if (reqLower.includes(agent.name.toLowerCase())) score += 30;
    if (words.some(w => agent.desc.toLowerCase().includes(w))) score += 10;

    // Normalize between 65 and 99
    const finalScore = Math.min(99, Math.max(65, score));

    // Construct rationales based on matched capabilities
    const matchedCaps = agent.capabilities.filter(c => reqLower.includes(c.toLowerCase()) || words.some(w => c.toLowerCase().includes(w)));
    const matchReason = matchedCaps.length > 0
      ? `Directly addresses requirement with specialized expertise in ${matchedCaps.slice(0, 2).join(' & ')}.`
      : `Provides essential domain guidance for ${agent.badge} and ${agent.role.toLowerCase()}.`;

    return {
      agent,
      matchScore: finalScore,
      matchReason,
      recommendedRoleInTeam: agent.role
    };
  });

  scored.sort((a, b) => b.matchScore - a.matchScore);

  const uniqueScored: Array<{
    agent: AgencyAgentBlueprint;
    matchScore: number;
    matchReason: string;
    recommendedRoleInTeam: string;
  }> = [];
  const seenIds = new Set<string>();

  for (const item of scored) {
    if (!seenIds.has(item.agent.id)) {
      seenIds.add(item.agent.id);
      uniqueScored.push(item);
      if (uniqueScored.length >= 6) break;
    }
  }

  return uniqueScored;
}

export function parseAgencyMarkdown(markdownContent: string, sourceUrl?: string): AgencyAgentBlueprint {
  // Extract Name from heading # Name or Title
  const nameMatch = markdownContent.match(/^#\s+(.+)$/m) || markdownContent.match(/name:\s*["']?([^"'\n]+)["']?/i);
  const name = nameMatch ? nameMatch[1].replace(/["']/g, '').trim() : 'Custom Agency Agent';

  // Extract Role / Tagline
  const roleMatch = markdownContent.match(/role:\s*["']?([^"'\n]+)["']?/i) || markdownContent.match(/^>\s*\*\*([^*]+)\*\*/m);
  const role = roleMatch ? roleMatch[1].trim() : 'Specialist Agent';

  // Extract Capabilities
  const caps: string[] = [];
  const capMatches = markdownContent.matchAll(/[-*]\s+\*\*([^*]+)\*\*/g);
  for (const m of capMatches) {
    if (m[1] && caps.length < 5) caps.push(m[1].trim());
  }
  if (caps.length === 0) {
    caps.push('Autonomous Execution', 'Domain Rules', 'Structured Output');
  }

  const id = `custom-agency-${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Date.now().toString().slice(-4)}`;

  return {
    id,
    name,
    role,
    divisionId: 'engineering',
    tagline: role,
    desc: `Imported from ${sourceUrl || 'agency-agents markdown blueprint'}.`,
    icon: 'Bot',
    colorName: 'indigo',
    gradientBg: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    accentBorder: 'border-indigo-500/30 hover:border-indigo-500',
    badge: 'Agency Custom',
    model: 'gemini-3.7-flash',
    temperature: 0.3,
    topP: 0.9,
    capabilities: caps,
    toolsAllowed: ['mcp-github', 'mcp-filesystem', 'mcp-brave-search'],
    suggestions: [
      `Execute task using ${name} domain specifications`,
      'Review architecture and verify best practices'
    ],
    welcome: `${name} initialized from Agency Agents repository. Ready to execute domain operations.`,
    requirementsMatchKeywords: [name.toLowerCase(), role.toLowerCase()],
    markdownSourceUrl: sourceUrl,
    rawMarkdownBlueprint: markdownContent,
    systemPrompt: `You are ${name} (${role}), an agent imported from the msitarzewski/agency-agents repository.\n\n${markdownContent}`
  };
}
