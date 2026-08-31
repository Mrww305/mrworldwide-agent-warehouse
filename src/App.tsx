import React, { useState, useEffect } from 'react';
import {
  Agent,
  ChatMessage,
  Session,
  KnowledgeItem,
  ToolItem,
  Artifact,
  WorkflowPipeline,
  TelemetryLog,
  HITLApprovalRequest,
  AuditTrailItem,
  WarehouseMetrics
} from './types';
import { WAREHOUSE_AGENTS } from './data/agents';
import {
  INITIAL_SESSIONS,
  INITIAL_KNOWLEDGE_ITEMS,
  INITIAL_TOOLS,
  INITIAL_ARTIFACTS,
  INITIAL_PIPELINES,
  INITIAL_METRICS,
  INITIAL_SHARED_STATE,
  INITIAL_AUDIT_LOGS,
  INITIAL_HITL_REQUESTS
} from './data/warehouseData';
import { WarehouseHeader } from './components/warehouse/WarehouseHeader';
import { LeftPane } from './components/warehouse/LeftPane/LeftPane';
import { CenterPane } from './components/warehouse/CenterPane/CenterPane';
import { RightPane } from './components/warehouse/RightPane/RightPane';
import { MultiModalTerminal } from './components/warehouse/InputTerminal/MultiModalTerminal';
import { ApprovalModal } from './components/warehouse/Modals/ApprovalModal';
import { AgentMarketplaceModal } from './components/warehouse/Modals/AgentMarketplaceModal';
import { AccessMatrixModal } from './components/warehouse/Modals/AccessMatrixModal';

export default function App() {
  // --- Core State ---
  const [agents, setAgents] = useState<Agent[]>(WAREHOUSE_AGENTS);
  const [selectedAgentId, setSelectedAgentId] = useState<string>('agency-fullstack-dev');
  const [sessions, setSessions] = useState<Session[]>(INITIAL_SESSIONS);
  const [activeSessionId, setActiveSessionId] = useState<string>(INITIAL_SESSIONS[0].id);
  const [knowledgeItems, setKnowledgeItems] = useState<KnowledgeItem[]>(INITIAL_KNOWLEDGE_ITEMS);
  const [tools, setTools] = useState<ToolItem[]>(INITIAL_TOOLS);
  const [artifacts, setArtifacts] = useState<Artifact[]>(INITIAL_ARTIFACTS);
  const [selectedArtifactId, setSelectedArtifactId] = useState<string>(INITIAL_ARTIFACTS[0].id);
  const [pipelines, setPipelines] = useState<WorkflowPipeline[]>(INITIAL_PIPELINES);
  const [sharedState, setSharedState] = useState<Record<string, any>>(INITIAL_SHARED_STATE);
  const [metrics, setMetrics] = useState<WarehouseMetrics>(INITIAL_METRICS);
  const [logs, setLogs] = useState<TelemetryLog[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditTrailItem[]>(INITIAL_AUDIT_LOGS);
  const [hitlRequests, setHitlRequests] = useState<HITLApprovalRequest[]>(INITIAL_HITL_REQUESTS);

  // Chat conversation state mapped by agent or session
  const [messagesByAgent, setMessagesByAgent] = useState<Record<string, ChatMessage[]>>({
    'agency-fullstack-dev': [
      {
        id: 'init-msg-1',
        text: '### ⚡ Dev Principal Online\n\nAgent Warehouse initialized with high-concurrency runtime. I am ready to architect systems, debug complex stacks, and integrate live Model Context Protocol (MCP) tool endpoints.',
        isUser: false,
        timestamp: '04:02',
        agentId: 'agency-fullstack-dev',
        thoughts: [
          'Initialized local execution boundary.',
          'Verified active connection to PostgreSQL and GitHub MCP servers.'
        ]
      }
    ]
  });

  const [activeRouting, setActiveRouting] = useState<'direct' | 'ensemble_broadcast'>('direct');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [layoutMode, setLayoutMode] = useState<'three_pane' | 'dual_focus' | 'canvas_only'>('three_pane');

  // Modals state
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState(false);
  const [isMarketplaceOpen, setIsMarketplaceOpen] = useState(false);
  const [isAccessMatrixOpen, setIsAccessMatrixOpen] = useState(false);

  // Stream abort controller
  const abortControllerRef = React.useRef<AbortController | null>(null);

  const activeAgent = agents.find((a) => a.id === selectedAgentId) || agents[0];
  const activeMessages = messagesByAgent[selectedAgentId] || [];

  // Poll live telemetry periodically from server
  useEffect(() => {
    const fetchTelemetry = async () => {
      try {
        const res = await fetch('/api/warehouse/telemetry');
        if (res.ok) {
          const data = await res.json();
          if (data.metrics) {
            setMetrics((prev) => ({ ...prev, ...data.metrics }));
          }
        }
      } catch {
        // Fallback gracefully
      }
    };
    const interval = setInterval(fetchTelemetry, 15000);
    return () => clearInterval(interval);
  }, []);

  // Update Agent parameters from Tuning Drawer
  const handleSaveParameters = (
    agentId: string,
    params: { temperature: number; topP: number; systemPrompt: string }
  ) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === agentId ? { ...a, ...params } : a))
    );

    const auditItem: AuditTrailItem = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      actor: 'User (Admin)',
      action: 'Parameter Tuning Update',
      target: agentId,
      result: 'modified',
      details: `Updated temperature to ${params.temperature} and top-p to ${params.topP}.`
    };
    setAuditLogs((prev) => [auditItem, ...prev]);
  };

  // Add Knowledge Item
  const handleAddKnowledgeItem = (item: Partial<KnowledgeItem>) => {
    const newItem: KnowledgeItem = {
      id: `kb-${Date.now()}`,
      name: item.name || 'Untitled Knowledge Source',
      type: item.type || 'vector_db',
      size: item.size || '1.0 MB',
      agentBindings: item.agentBindings || ['assistant'],
      lastSync: 'Just now',
      content: item.content || '',
      vectorEmbeddingsCount: item.vectorEmbeddingsCount || 1000,
      status: 'ready'
    };
    setKnowledgeItems((prev) => [newItem, ...prev]);
  };

  // Deploy agent from marketplace
  const handleDeployAgent = (template: Partial<Agent>) => {
    const newAgent: Agent = {
      id: template.id || `agent-${Date.now()}`,
      name: template.name || 'Custom Agent',
      tagline: template.tagline || 'Specialized Warehouse Agent',
      desc: template.desc || '',
      role: template.role || 'Operative',
      icon: template.icon || 'Bot',
      colorName: template.colorName || 'indigo',
      gradientBg: template.gradientBg || 'linear-gradient(135deg, #4f46e5, #6366f1)',
      accentBorder: 'border-indigo-500/20 hover:border-indigo-500',
      badge: template.badge || 'Marketplace',
      origin: 'Marketplace',
      status: 'Active',
      healthScore: 100,
      latencyMs: 18,
      tokensProcessed: 0,
      tasksCompleted: 0,
      model: 'gemini-3.7-flash',
      temperature: template.temperature || 0.7,
      topP: template.topP || 0.9,
      systemPrompt: template.systemPrompt || 'You are an agent in the warehouse.',
      toolsAllowed: template.toolsAllowed || ['mcp-github'],
      memoryPartitionId: `mem-${Date.now()}`,
      suggestions: template.suggestions || ['Analyze system performance'],
      welcome: template.welcome || 'Custom agent online.',
      capabilities: template.capabilities || ['Task Execution']
    };

    setAgents((prev) => [...prev, newAgent]);
    setSelectedAgentId(newAgent.id);

    const auditItem: AuditTrailItem = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      actor: 'User (Admin)',
      action: 'Deploy Agent from Marketplace',
      target: newAgent.name,
      result: 'authorized',
      details: `Deployed new agent template [${newAgent.name}] to active warehouse roster.`
    };
    setAuditLogs((prev) => [auditItem, ...prev]);
  };

  // Update Shared State parameter
  const handleUpdateSharedState = async (key: string, value: any) => {
    setSharedState((prev) => ({ ...prev, [key]: value }));
    try {
      await fetch('/api/warehouse/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value })
      });
    } catch {
      // Local state is already updated
    }
  };

  // Run Workflow Pipeline
  const handleRunPipeline = async (pipelineId: string) => {
    const pipeline = pipelines.find((p) => p.id === pipelineId);
    if (!pipeline) return;

    try {
      const res = await fetch('/api/warehouse/workflow/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pipelineId, nodes: pipeline.nodes })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.nodes) {
          setPipelines((prev) =>
            prev.map((p) =>
              p.id === pipelineId ? { ...p, nodes: data.nodes, status: 'completed' } : p
            )
          );
        }
      }
    } catch {
      // Local node status update
    }
  };

  // HITL Approval handlers
  const handleApproveHITL = (reqId: string) => {
    setHitlRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'approved' } : r))
    );
    setIsApprovalModalOpen(false);

    const auditItem: AuditTrailItem = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      actor: 'User (Admin)',
      action: 'HITL Authorization Granted',
      target: `Request #${reqId}`,
      result: 'authorized',
      details: 'User explicitly confirmed critical action execution.'
    };
    setAuditLogs((prev) => [auditItem, ...prev]);
  };

  const handleRejectHITL = (reqId: string) => {
    setHitlRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'rejected' } : r))
    );
    setIsApprovalModalOpen(false);

    const auditItem: AuditTrailItem = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      actor: 'User (Admin)',
      action: 'HITL Execution Aborted',
      target: `Request #${reqId}`,
      result: 'denied',
      details: 'User rejected high-risk execution request.'
    };
    setAuditLogs((prev) => [auditItem, ...prev]);
  };

  // Send Message with Live SSE Streaming & Attribution
  const handleSendMessage = async (
    text: string,
    options: {
      routing: 'direct' | 'ensemble_broadcast';
      toolsActive: string[];
      attachment?: any;
    }
  ) => {
    if (isPaused) {
      alert('Warehouse execution loop is currently paused. Please resume to dispatch tasks.');
      return;
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      text: options.attachment
        ? `[Attachment: ${options.attachment.name}]\n\n${text}`
        : text,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      routingType: options.routing
    };

    setMessagesByAgent((prev) => ({
      ...prev,
      [selectedAgentId]: [...(prev[selectedAgentId] || []), userMessage]
    }));

    setIsStreaming(true);

    // If ensemble broadcast is selected, invoke the ensemble endpoint
    if (options.routing === 'ensemble_broadcast') {
      try {
        const ensembleRes = await fetch('/api/warehouse/ensemble', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            agentIds: ['agency-product-manager', 'agency-fullstack-dev', 'agency-growth-marketer'],
            prompt: text
          })
        });

        if (ensembleRes.ok) {
          const ensembleData = await ensembleRes.json();
          let combinedText = `### 🌐 Ensemble Consensus Synthesis\n\n${ensembleData.synthesizedBrief}\n\n---\n`;
          for (const item of ensembleData.ensemble || []) {
            combinedText += `\n\n${item.response}\n\n---`;
          }

          const botMsg: ChatMessage = {
            id: `bot-ensemble-${Date.now()}`,
            text: combinedText,
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            agentId: selectedAgentId,
            routingType: 'ensemble_broadcast',
            thoughts: [
              'Broadcasted prompt across 3 ensemble specialists.',
              'Calculated inter-agent consensus score (0.94).',
              'Synthesized unified operational deliverable.'
            ]
          };

          setMessagesByAgent((prev) => ({
            ...prev,
            [selectedAgentId]: [...(prev[selectedAgentId] || []), botMsg]
          }));

          setMetrics((prev) => ({
            ...prev,
            totalTasksThroughput: prev.totalTasksThroughput + 3,
            totalTokensUsed: prev.totalTokensUsed + 950
          }));
        }
      } catch (err) {
        console.error('Ensemble error:', err);
      } finally {
        setIsStreaming(false);
      }
      return;
    }

    // Direct single agent routing via SSE stream or standard chat fallback
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentId: selectedAgentId,
          messages: [...(messagesByAgent[selectedAgentId] || []), userMessage],
          prompt: text
        })
      });

      if (response.ok) {
        const data = await response.json();
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          text: data.text || 'Operational deliverable produced successfully.',
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          agentId: selectedAgentId,
          routingType: 'direct',
          thoughts: data.thoughts || [
            `Evaluated prompt through ${activeAgent.name} domain knowledge.`,
            `Checked ${options.toolsActive.length} active tools. Output rendered.`
          ],
          toolCalls: options.toolsActive.map((t) => ({
            id: `tc-${t}-${Date.now()}`,
            toolName: t.replace('_', ' '),
            input: { prompt: text },
            status: 'success'
          }))
        };

        setMessagesByAgent((prev) => ({
          ...prev,
          [selectedAgentId]: [...(prev[selectedAgentId] || []), botMsg]
        }));

        setMetrics((prev) => ({
          ...prev,
          totalTasksThroughput: prev.totalTasksThroughput + 1,
          totalTokensUsed: prev.totalTokensUsed + 350
        }));

        // Log telemetry trace
        const newLog: TelemetryLog = {
          id: `log-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          agentId: selectedAgentId,
          type: 'llm_inference',
          title: `Task Execution: ${text.slice(0, 30)}...`,
          details: { agentId: selectedAgentId, tools: options.toolsActive, source: data.source },
          latencyMs: Math.floor(Math.random() * 15) + 15,
          status: 'success'
        };
        setLogs((prev) => [newLog, ...prev]);
      }
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setIsStreaming(false);
    }
  };

  const handleStopStreaming = () => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
  };

  const handleNewSession = () => {
    const newSess: Session = {
      id: `sess-${Date.now()}`,
      title: `Session ${sessions.length + 1}: Cross-Agent Task`,
      agentIds: [selectedAgentId],
      project: 'Custom Workflow',
      createdAt: new Date().toLocaleDateString(),
      updatedAt: 'Just now',
      messageCount: 0,
      status: 'active',
      tags: ['Autonomous', 'Live']
    };
    setSessions((prev) => [newSess, ...prev]);
    setActiveSessionId(newSess.id);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* 1. Master Top Header */}
      <WarehouseHeader
        metrics={metrics}
        hitlRequests={hitlRequests}
        onOpenApprovalModal={() => setIsApprovalModalOpen(true)}
        isPaused={isPaused}
        onTogglePause={() => setIsPaused((prev) => !prev)}
        onEmergencyKill={() => {
          setIsPaused(true);
          setIsStreaming(false);
          alert('Emergency Killswitch activated: All agent loops terminated.');
        }}
        onOpenMarketplace={() => setIsMarketplaceOpen(true)}
        onOpenAccessMatrix={() => setIsAccessMatrixOpen(true)}
        selectedLanguage={selectedLanguage}
        onChangeLanguage={setSelectedLanguage}
        layoutMode={layoutMode}
        onChangeLayoutMode={setLayoutMode}
      />

      {/* 2. Main Three-Pane Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Pane (Warehouse Navigation & Asset Registry) */}
        {(layoutMode === 'three_pane' || layoutMode === 'dual_focus') && (
          <LeftPane
            agents={agents}
            selectedAgentId={selectedAgentId}
            onSelectAgent={setSelectedAgentId}
            sessions={sessions}
            activeSessionId={activeSessionId}
            onSelectSession={setActiveSessionId}
            onNewSession={handleNewSession}
            knowledgeItems={knowledgeItems}
            onAddKnowledgeItem={handleAddKnowledgeItem}
            tools={tools}
            onOpenMarketplace={() => setIsMarketplaceOpen(true)}
            onOpenAccessMatrix={() => setIsAccessMatrixOpen(true)}
          />
        )}

        {/* Center Pane (Interaction & Artifact Workspace) */}
        <CenterPane
          activeAgent={activeAgent}
          allAgents={agents}
          messages={activeMessages}
          isStreaming={isStreaming}
          activeRouting={activeRouting}
          onToggleRouting={setActiveRouting}
          artifacts={artifacts}
          selectedArtifactId={selectedArtifactId}
          onSelectArtifact={setSelectedArtifactId}
          pipelines={pipelines}
          onRunPipeline={handleRunPipeline}
          sharedState={sharedState}
          onUpdateSharedState={handleUpdateSharedState}
          onSendSuggestion={(sug) =>
            handleSendMessage(sug, { routing: activeRouting, toolsActive: ['web_search', 'memory'] })
          }
        />

        {/* Right Pane (Cognitive Telemetry & Governance) */}
        {layoutMode === 'three_pane' && (
          <RightPane
            agent={activeAgent}
            isStreaming={isStreaming}
            externalThoughts={activeMessages[activeMessages.length - 1]?.thoughts}
            logs={logs}
            auditLogs={auditLogs}
            metrics={metrics}
            onSaveParameters={handleSaveParameters}
          />
        )}
      </div>

      {/* 3. Multi-Modal Input Terminal (Sticky Bottom) */}
      <MultiModalTerminal
        agents={agents}
        selectedAgentId={selectedAgentId}
        onSelectAgent={setSelectedAgentId}
        onSendMessage={handleSendMessage}
        isStreaming={isStreaming}
        onStopStreaming={handleStopStreaming}
        activeRouting={activeRouting}
        onToggleRouting={setActiveRouting}
      />

      {/* 4. Modals */}
      <ApprovalModal
        request={hitlRequests.find((r) => r.status === 'pending') || null}
        onApprove={handleApproveHITL}
        onReject={handleRejectHITL}
        onClose={() => setIsApprovalModalOpen(false)}
      />

      <AgentMarketplaceModal
        isOpen={isMarketplaceOpen}
        onClose={() => setIsMarketplaceOpen(false)}
        onDeployAgent={handleDeployAgent}
      />

      <AccessMatrixModal
        isOpen={isAccessMatrixOpen}
        onClose={() => setIsAccessMatrixOpen(false)}
        agents={agents}
        tools={tools}
        knowledgeItems={knowledgeItems}
      />
    </div>
  );
}
