import {
  Session,
  KnowledgeItem,
  ToolItem,
  Artifact,
  WorkflowPipeline,
  TelemetryLog,
  HITLApprovalRequest,
  AuditTrailItem,
  WarehouseMetrics,
  AccessRule
} from '../types';

export const INITIAL_SESSIONS: Session[] = [
  {
    id: 'sess-global-launch-01',
    title: 'Enterprise Q4 Multi-Agent Product Launch',
    agentIds: ['assistant', 'agency-product-manager', 'agency-fullstack-dev', 'agency-growth-marketer'],
    project: 'Project Alpha 2026',
    createdAt: '2026-08-30 08:30',
    updatedAt: 'Just now',
    messageCount: 18,
    status: 'active',
    tags: ['E-Commerce', 'Full-Stack', 'Launch']
  },
  {
    id: 'sess-infra-ha-02',
    title: 'Cloud Run & Distributed PostgreSQL Cluster Setup',
    agentIds: ['agency-devops-sre', 'agency-fullstack-dev'],
    project: 'Core Infrastructure',
    createdAt: '2026-08-29 14:12',
    updatedAt: '2 hours ago',
    messageCount: 12,
    status: 'active',
    tags: ['DevOps', 'Cloud Run', 'Terraform']
  },
  {
    id: 'sess-alibaba-sourcing-03',
    title: '5,000 Units Custom Packaging Supplier Sourcing & RFQ',
    agentIds: ['sourcing', 'seller'],
    project: 'Supply Chain Q4',
    createdAt: '2026-08-28 11:05',
    updatedAt: 'Yesterday',
    messageCount: 24,
    status: 'archived',
    tags: ['Alibaba', 'Procurement', 'AQL']
  },
  {
    id: 'sess-conversion-audit-04',
    title: 'High-Converting DTC Checkout & Copywriting Rewrite',
    agentIds: ['shopify', 'agency-copywriter'],
    project: 'DTC Brand Scaling',
    createdAt: '2026-08-27 16:40',
    updatedAt: '3 days ago',
    messageCount: 15,
    status: 'archived',
    tags: ['Shopify', 'Copywriting', 'CRO']
  }
];

export const INITIAL_KNOWLEDGE_ITEMS: KnowledgeItem[] = [
  {
    id: 'kb-global-terms',
    name: 'Enterprise Incoterms & Freight Tariffs 2026',
    type: 'vector_db',
    size: '14.2 MB',
    agentBindings: ['sourcing', 'seller', 'assistant'],
    lastSync: '10m ago',
    content: 'Global trade guidelines covering FOB, CIF, DDP Incoterms 2020/2026, customs HS Code classifications, ocean freight LCL indices, and AQL 2.5 defect tolerances.',
    vectorEmbeddingsCount: 18450,
    status: 'ready'
  },
  {
    id: 'kb-fullstack-arch',
    name: 'Microservices & MCP Tool Schema Registry',
    type: 'memory_partition',
    size: '8.7 MB',
    agentBindings: ['agency-fullstack-dev', 'agency-devops-sre', 'builder'],
    lastSync: '1m ago',
    content: 'Standardized TypeScript schemas for Model Context Protocol (MCP) JSON-RPC 2.0 servers, database connection pooling configurations, and Docker build specifications.',
    vectorEmbeddingsCount: 12100,
    status: 'ready'
  },
  {
    id: 'kb-dtc-cro',
    name: 'Direct Response Copy & DTC Winning Angle Swipe File',
    type: 'document',
    size: '4.8 MB',
    agentBindings: ['agency-copywriter', 'shopify', 'agency-growth-marketer'],
    lastSync: '30m ago',
    content: 'A comprehensive swipe file of 500+ top-converting landing page headlines, email sales letters, TikTok hooks, and risk-reversal guarantee structures.',
    vectorEmbeddingsCount: 7600,
    status: 'ready'
  },
  {
    id: 'kb-legal-compliance',
    name: 'GDPR / CCPA / Commercial SaaS Legal Boilerplates',
    type: 'context_doc',
    size: '3.1 MB',
    agentBindings: ['agency-legal-analyst', 'assistant'],
    lastSync: '2h ago',
    content: 'Standardized mutual NDAs, independent contractor agreements, enterprise SLAs with 99.9% uptime commitments, and data privacy clauses.',
    vectorEmbeddingsCount: 4200,
    status: 'ready'
  }
];

export const INITIAL_TOOLS: ToolItem[] = [
  {
    id: 'mcp-github',
    name: 'GitHub Repository MCP',
    category: 'Developer Tools',
    description: 'File inspection, pull request automation, issue management, code search, and branch orchestration.',
    transport: 'stdio',
    commandExample: 'npx -y @modelcontextprotocol/server-github',
    capabilities: ['repo_search', 'pull_request_create', 'issue_tracker', 'branch_diff'],
    vendor: 'Model Context Protocol (Official)',
    verified: true,
    status: 'connected',
    latencyMs: 18,
    riskLevel: 'medium',
    requiresApproval: true
  },
  {
    id: 'mcp-postgres',
    name: 'PostgreSQL Database MCP',
    category: 'Database',
    description: 'Transactional schema querying, query planning, table profiling, and natural language SQL execution.',
    transport: 'stdio',
    commandExample: 'npx -y @modelcontextprotocol/server-postgres postgresql://user:pass@localhost:5432/db',
    capabilities: ['query_execution', 'schema_introspection', 'explain_plan', 'vector_search'],
    vendor: 'Postgres Ecosystem',
    verified: true,
    status: 'connected',
    latencyMs: 12,
    riskLevel: 'high',
    requiresApproval: true
  },
  {
    id: 'mcp-memory',
    name: 'Knowledge Graph Memory MCP',
    category: 'AI Tools & Memory',
    description: 'Episodic and semantic memory graph for persistent multi-agent knowledge and cross-session state.',
    transport: 'stdio',
    commandExample: 'npx -y @modelcontextprotocol/server-memory',
    capabilities: ['graph_add_relation', 'entity_query', 'semantic_recall', 'context_snapshot'],
    vendor: 'Anthropic & MCP Community',
    verified: true,
    status: 'connected',
    latencyMs: 8,
    riskLevel: 'low',
    requiresApproval: false
  },
  {
    id: 'mcp-brave-search',
    name: 'Brave Web Search MCP',
    category: 'SEO & Analytics',
    description: 'Real-time global web search, site crawling, news aggregation, and local place intelligence.',
    transport: 'stdio',
    commandExample: 'npx -y @modelcontextprotocol/server-brave-search',
    capabilities: ['web_search', 'local_search', 'news_extraction', 'competitor_intel'],
    vendor: 'Brave Software',
    verified: true,
    status: 'connected',
    latencyMs: 24,
    riskLevel: 'low',
    requiresApproval: false
  },
  {
    id: 'mcp-puppeteer',
    name: 'Puppeteer Browser Automation',
    category: 'Automation & Workflows',
    description: 'Headless browser navigation, e-commerce checkout emulation, screenshot captures, and PDF rendering.',
    transport: 'stdio',
    commandExample: 'npx -y @modelcontextprotocol/server-puppeteer',
    capabilities: ['scrape_page', 'take_screenshot', 'click_and_fill', 'pdf_generate'],
    vendor: 'Chrome DevTools Team',
    verified: true,
    status: 'ready',
    latencyMs: 45,
    riskLevel: 'medium',
    requiresApproval: false
  },
  {
    id: 'mcp-stripe',
    name: 'Stripe Payments MCP',
    category: 'Payments',
    description: 'Stripe invoice creation, payment intent tracking, subscription health analytics, and refund triggers.',
    transport: 'sse',
    commandExample: 'npx -y @stripe/mcp-server --api-key $STRIPE_KEY',
    capabilities: ['create_checkout', 'charge_inquiry', 'mrr_analytics', 'subscription_cancel'],
    vendor: 'Stripe Agent Toolkit',
    verified: true,
    status: 'ready',
    latencyMs: 32,
    riskLevel: 'critical' as any,
    requiresApproval: true
  },
  {
    id: 'mcp-slack',
    name: 'Slack Team Comms MCP',
    category: 'Productivity',
    description: 'Send proactive agent alerts, read dedicated channels, start threads, and synchronize team logs.',
    transport: 'stdio',
    commandExample: 'npx -y @modelcontextprotocol/server-slack',
    capabilities: ['post_message', 'channel_history', 'user_lookup', 'reaction_notify'],
    vendor: 'Slack Technologies',
    verified: true,
    status: 'connected',
    latencyMs: 22,
    riskLevel: 'low',
    requiresApproval: false
  },
  {
    id: 'mcp-cloudflare',
    name: 'Cloudflare Workers & KV MCP',
    category: 'Cloud & Infrastructure',
    description: 'Deploy edge functions, manage DNS records, query Vectorize embeddings, and configure KV storage.',
    transport: 'sse',
    commandExample: 'npx -y @cloudflare/mcp-server-cloudflare',
    capabilities: ['deploy_worker', 'kv_put_get', 'dns_manage', 'd1_sql_query'],
    vendor: 'Cloudflare, Inc.',
    verified: true,
    status: 'connected',
    latencyMs: 14,
    riskLevel: 'high',
    requiresApproval: true
  },
  {
    id: 'mcp-figma',
    name: 'Figma Design System MCP',
    category: 'Design & Creative',
    description: 'Inspect design tokens, extract auto-layout frames, convert Figma components to Tailwind CSS code.',
    transport: 'http',
    commandExample: 'npx -y figma-mcp-server --token $FIGMA_TOKEN',
    capabilities: ['inspect_node', 'export_svg', 'token_sync', 'layout_to_react'],
    vendor: 'Figma Community',
    verified: true,
    status: 'connected',
    latencyMs: 29,
    riskLevel: 'low',
    requiresApproval: false
  },
  {
    id: 'mcp-google-drive',
    name: 'Google Drive & Docs MCP',
    category: 'Remote HTTP Servers',
    description: 'Index spreadsheets, search Drive folders, auto-generate Google Docs drafts, and synchronize docs.',
    transport: 'stdio',
    commandExample: 'npx -y @modelcontextprotocol/server-gdrive',
    capabilities: ['file_search', 'document_read', 'sheet_append', 'folder_tree'],
    vendor: 'Google Cloud Platform',
    verified: true,
    status: 'ready',
    latencyMs: 25,
    riskLevel: 'medium',
    requiresApproval: false
  }
];

export const INITIAL_ARTIFACTS: Artifact[] = [
  {
    id: 'art-01',
    title: 'Enterprise Next.js / Cloud Run Architecture Spec',
    type: 'code',
    language: 'typescript',
    agentId: 'agency-fullstack-dev',
    timestamp: 'Just now',
    version: 1,
    description: 'Zero-latency WebSocket & SSE streaming handler with transactional safety lock.',
    content: `// Production-Grade Enterprise Agent Event Broker
import { EventEmitter } from 'events';

export interface AgentPayload {
  agentId: string;
  action: string;
  data: Record<string, unknown>;
  timestamp: number;
}

export class AgentEventBus extends EventEmitter {
  private static instance: AgentEventBus;

  private constructor() {
    super();
    this.setMaxListeners(50);
  }

  public static getInstance(): AgentEventBus {
    if (!AgentEventBus.instance) {
      AgentEventBus.instance = new AgentEventBus();
    }
    return AgentEventBus.instance;
  }

  public dispatch(event: string, payload: AgentPayload): boolean {
    console.log(\`[Warehouse EventBus] Event: \${event} from Agent: \${payload.agentId}\`);
    return this.emit(event, payload);
  }
}`
  },
  {
    id: 'art-02',
    title: 'Live Tailwind UI Preview: Metric Intelligence Bento',
    type: 'preview_html',
    agentId: 'builder',
    timestamp: '5m ago',
    version: 2,
    description: 'Interactive HTML component with glassmorphic cards and live indicators.',
    content: `<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap" rel="stylesheet">
  <style>body { font-family: 'Plus Jakarta Sans', sans-serif; }</style>
</head>
<body class="bg-slate-950 text-slate-100 p-6 flex flex-col items-center justify-center min-h-screen">
  <div class="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
    <div class="flex items-center justify-between">
      <span class="text-xs font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2.5 py-1 rounded-full flex items-center gap-1.5">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        AGENT WAREHOUSE ONLINE
      </span>
      <span class="text-xs text-slate-400 font-mono">12 Nodes Active</span>
    </div>
    <h3 class="text-xl font-extrabold text-white tracking-tight">Autonomous Task Stream</h3>
    <p class="text-xs text-slate-400 leading-relaxed">Multi-agent ensemble orchestrating concurrent operations across 10 connected MCP tool providers.</p>
    <div class="grid grid-cols-2 gap-3 pt-2">
      <div class="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700/50">
        <div class="text-2xl font-black text-blue-400">19ms</div>
        <div class="text-[11px] text-slate-400 font-medium mt-0.5">Average Latency</div>
      </div>
      <div class="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700/50">
        <div class="text-2xl font-black text-indigo-400">99.9%</div>
        <div class="text-[11px] text-slate-400 font-medium mt-0.5">Health Score</div>
      </div>
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'art-03',
    title: 'Q4 Wholesale Supplier Margin Comparison Matrix',
    type: 'table',
    agentId: 'seller',
    timestamp: '15m ago',
    version: 1,
    description: 'FOB vs CIF unit pricing and net margin analysis for 5,000 unit batch.',
    content: `| Supplier Tier | MOQ | Unit Cost (FOB) | Ocean Freight (CIF) | Import Duty (3.5%) | Landed Cost | Retail Price | Gross Margin |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Tier 1 (Verified Gold)** | 1,000 | $14.20 | $1.85 | $0.56 | **$16.61** | $49.00 | **66.1%** |
| **Tier 2 (OEM Factory)** | 3,000 | $11.80 | $1.40 | $0.46 | **$13.66** | $49.00 | **72.1%** |
| **Tier 3 (Direct Direct)** | 5,000 | $9.90 | $1.15 | $0.38 | **$11.43** | $49.00 | **76.7%** |`
  }
];

export const INITIAL_PIPELINES: WorkflowPipeline[] = [
  {
    id: 'pipe-viral-launch',
    name: 'Full E-Commerce Launch Pipeline',
    description: 'Chains Market Research → Copywriting → DTC Store Design → Growth Funnels → SRE Deployment',
    category: 'E-Commerce & Scale',
    status: 'ready',
    nodes: [
      {
        id: 'node-1',
        agentId: 'agency-product-manager',
        title: 'PRD & Value Proposition',
        instruction: 'Synthesize winning product specifications and target buyer persona pain points.',
        status: 'completed',
        inputsFrom: [],
        outputData: 'Target Audience: DTC shoppers looking for premium minimalist workspace gear. Margin target: 72%+',
        latencyMs: 120
      },
      {
        id: 'node-2',
        agentId: 'agency-copywriter',
        title: 'Conversion Sales Copy',
        instruction: 'Generate high-converting hero headlines, product benefits, and risk-reversal guarantee block.',
        status: 'completed',
        inputsFrom: ['node-1'],
        outputData: 'Headline: "The Ergonomic Power Desk That Clears Your Mind and Triples Your Output."',
        latencyMs: 210
      },
      {
        id: 'node-3',
        agentId: 'builder',
        title: 'Interactive Tailwind Landing Page',
        instruction: 'Architect clean, responsive Tailwind CSS landing page and lead capture components.',
        status: 'idle',
        inputsFrom: ['node-2'],
        latencyMs: 340
      },
      {
        id: 'node-4',
        agentId: 'agency-devops-sre',
        title: 'CI/CD Cloud Run Deploy',
        instruction: 'Validate Docker container image, health probes, and deploy to production.',
        status: 'idle',
        inputsFrom: ['node-3']
      }
    ]
  },
  {
    id: 'pipe-supplier-negotiation',
    name: 'Global Supply Chain Procurement Chain',
    description: 'Supplier Discovery → RFQ Negotiation → Sample Checklist → Customs HS Audit',
    category: 'Supply Chain',
    status: 'ready',
    nodes: [
      {
        id: 'node-s1',
        agentId: 'seller',
        title: 'Alibaba RFQ Discovery',
        instruction: 'Query verified gold suppliers matching target specifications and export certifications.',
        status: 'completed',
        inputsFrom: [],
        outputData: '3 verified factories identified in Zhejiang province with ISO9001 and CE marks.',
        latencyMs: 180
      },
      {
        id: 'node-s2',
        agentId: 'sourcing',
        title: 'Price & MOQ Negotiation',
        instruction: 'Draft structured counter-offer targeting $9.90 unit price on 5,000 MOQ.',
        status: 'idle',
        inputsFrom: ['node-s1'],
        latencyMs: 240
      },
      {
        id: 'node-s3',
        agentId: 'agency-legal-analyst',
        title: 'Vendor Contract & NDA Audit',
        instruction: 'Generate bilingual Trade Assurance contract and IP protection agreement.',
        status: 'idle',
        inputsFrom: ['node-s2']
      }
    ]
  }
];

export const INITIAL_METRICS: WarehouseMetrics = {
  totalTasksThroughput: 5410,
  avgLatencyMs: 21,
  totalTokensUsed: 1845900,
  costEstimateUsd: 1.84,
  errorRatePercent: 0.08,
  activeAgentsCount: 12,
  connectedToolsCount: 10,
  knowledgeDocsCount: 4
};

export const INITIAL_SHARED_STATE: Record<string, any> = {
  "warehouse.active_project": "Project Alpha 2026",
  "warehouse.target_market": "North America & Europe (DTC / B2B)",
  "warehouse.currency": "USD ($)",
  "warehouse.security_mode": "Enterprise Zero-Trust (HITL Active)",
  "warehouse.last_deployment_id": "deploy-build-98421",
  "warehouse.mcp_rpc_gateway": "https://mcp-gateway.internal.warehouse:8443",
  "orchestrator.consensus_threshold": 0.85,
  "telemetry.log_level": "verbose"
};

export const INITIAL_AUDIT_LOGS: AuditTrailItem[] = [
  {
    id: 'audit-01',
    timestamp: '2026-08-31 04:02:15',
    actor: 'User (Admin)',
    action: 'Parameter Update',
    target: 'Dev Principal (agency-fullstack-dev)',
    result: 'authorized',
    details: 'Adjusted temperature from 0.7 to 0.2 for strict deterministic code output.'
  },
  {
    id: 'audit-02',
    timestamp: '2026-08-31 03:58:40',
    actor: 'User (Admin)',
    action: 'HITL Approval Granted',
    target: 'Stripe Payments MCP Tool',
    result: 'authorized',
    details: 'Approved payment gateway sandbox test session for $49.00 transaction verification.'
  },
  {
    id: 'audit-03',
    timestamp: '2026-08-31 03:45:12',
    actor: 'DevOps SRE (Agent)',
    action: 'Cloud Run Health Probe Check',
    target: 'Cluster Ingress Port 3000',
    result: 'authorized',
    details: 'Verified health endpoints /api/health responding in 4ms.'
  }
];

export const INITIAL_HITL_REQUESTS: HITLApprovalRequest[] = [
  {
    id: 'hitl-req-101',
    agentId: 'agency-fullstack-dev',
    actionType: 'filesystem_write',
    title: 'Write Production Configuration File',
    details: 'Agent is requesting permission to write /config/production.cluster.json with live database connection pool parameters.',
    payload: {
      targetFile: '/config/production.cluster.json',
      operation: 'CREATE_AND_LOCK',
      bytes: 2048
    },
    riskLevel: 'high',
    status: 'pending',
    timestamp: 'Just now',
    autoExpireSeconds: 300
  }
];
