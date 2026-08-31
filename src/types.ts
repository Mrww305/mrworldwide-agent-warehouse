export type AgentStatus =
  | 'Idle'
  | 'Active'
  | 'Queued'
  | 'Suspended'
  | 'Reasoning'
  | 'Executing Tool'
  | 'Awaiting Input'
  | 'Encountered Error'
  | 'Awaiting Peer Agent Response';

export interface Agent {
  id: string;
  name: string;
  tagline: string;
  desc: string;
  role: string;
  icon: string;
  colorName: string;
  gradientBg: string;
  accentBorder: string;
  badge: string;
  origin: string;
  status: AgentStatus;
  healthScore: number; // e.g. 99.8%
  latencyMs: number;
  tokensProcessed: number;
  tasksCompleted: number;
  model: string;
  temperature: number;
  topP: number;
  systemPrompt: string;
  toolsAllowed: string[];
  memoryPartitionId: string;
  suggestions: string[];
  welcome: string;
  capabilities: string[];
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
  agentId?: string;
  icon?: string;
  color?: string;
  thoughts?: string[];
  toolCalls?: Array<{
    id: string;
    toolName: string;
    input: any;
    output?: any;
    status: 'pending' | 'success' | 'error';
    latencyMs?: number;
  }>;
  artifactsGenerated?: Array<{
    id: string;
    title: string;
    type: 'code' | 'table' | 'preview_html' | 'document';
  }>;
  routingType?: 'direct' | 'ensemble_broadcast' | 'orchestrated';
}

export interface Session {
  id: string;
  title: string;
  agentIds: string[];
  project: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
  status: 'active' | 'archived';
  tags: string[];
}

export interface KnowledgeItem {
  id: string;
  name: string;
  type: 'vector_db' | 'document' | 'memory_partition' | 'context_doc';
  size: string;
  agentBindings: string[];
  lastSync: string;
  content: string;
  vectorEmbeddingsCount: number;
  status: 'indexed' | 'syncing' | 'ready';
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'Developer Tools' | 'AI Tools & Memory' | 'Database' | 'Remote HTTP Servers' | 'Productivity' | 'Automation & Workflows' | 'Cloud & Infrastructure' | 'Payments' | 'SEO & Analytics' | 'Design & Creative';
  description: string;
  transport: 'stdio' | 'sse' | 'http' | 'websocket';
  commandExample: string;
  capabilities: string[];
  vendor: string;
  verified: boolean;
  status: 'connected' | 'idle' | 'ready';
  latencyMs: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  requiresApproval: boolean;
}

export interface Artifact {
  id: string;
  title: string;
  type: 'code' | 'table' | 'preview_html' | 'document' | 'workflow';
  content: string;
  language?: string;
  agentId: string;
  timestamp: string;
  version: number;
  description?: string;
}

export interface WorkflowNode {
  id: string;
  agentId: string;
  title: string;
  instruction: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  inputsFrom: string[]; // Node IDs
  outputData?: string;
  latencyMs?: number;
}

export interface WorkflowPipeline {
  id: string;
  name: string;
  description: string;
  category: string;
  nodes: WorkflowNode[];
  status: 'ready' | 'running' | 'completed';
}

export interface TelemetryLog {
  id: string;
  timestamp: string;
  agentId: string;
  type: 'tool_call' | 'inter_agent_rpc' | 'llm_inference' | 'approval_request' | 'state_mutation' | 'thought_step';
  title: string;
  details: any;
  latencyMs: number;
  status: 'success' | 'warning' | 'error' | 'info';
}

export interface HITLApprovalRequest {
  id: string;
  agentId: string;
  actionType: 'filesystem_write' | 'payment_transaction' | 'external_api' | 'escalate_privilege' | 'database_drop' | 'contract_signing';
  title: string;
  details: string;
  payload: any;
  riskLevel: 'medium' | 'high' | 'critical';
  status: 'pending' | 'approved' | 'rejected';
  timestamp: string;
  autoExpireSeconds?: number;
}

export interface AuditTrailItem {
  id: string;
  timestamp: string;
  actor: string; // User or Agent ID
  action: string;
  target: string;
  result: 'authorized' | 'denied' | 'overridden' | 'modified';
  details: string;
}

export interface WarehouseMetrics {
  totalTasksThroughput: number;
  avgLatencyMs: number;
  totalTokensUsed: number;
  costEstimateUsd: number;
  errorRatePercent: number;
  activeAgentsCount: number;
  connectedToolsCount: number;
  knowledgeDocsCount: number;
}

export interface AccessRule {
  roleOrAgent: string;
  toolPermissions: Record<string, boolean>; // toolId -> boolean
  knowledgePermissions: Record<string, boolean>; // kbId -> boolean
  canExecuteHighRisk: boolean;
}
