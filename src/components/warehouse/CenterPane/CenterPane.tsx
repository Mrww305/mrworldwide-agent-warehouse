import React, { useState } from 'react';
import { Agent, ChatMessage, Artifact, WorkflowPipeline } from '../../../types';
import { ConversationalWorkspace } from './ConversationalWorkspace';
import { ArtifactViewer } from './ArtifactViewer';
import { WorkflowCanvas } from './WorkflowCanvas';
import { SharedStateManager } from './SharedStateManager';
import {
  MessageSquare,
  Eye,
  GitFork,
  Database,
  Layers,
  Sparkles
} from 'lucide-react';

interface CenterPaneProps {
  activeAgent: Agent;
  allAgents: Agent[];
  messages: ChatMessage[];
  isStreaming: boolean;
  activeRouting: 'direct' | 'ensemble_broadcast';
  onToggleRouting: (type: 'direct' | 'ensemble_broadcast') => void;
  artifacts: Artifact[];
  selectedArtifactId?: string;
  onSelectArtifact: (artId: string) => void;
  pipelines: WorkflowPipeline[];
  onRunPipeline: (pipelineId: string) => Promise<void>;
  sharedState: Record<string, any>;
  onUpdateSharedState: (key: string, value: any) => Promise<void>;
  onSendSuggestion: (text: string) => void;
}

export const CenterPane: React.FC<CenterPaneProps> = ({
  activeAgent,
  allAgents,
  messages,
  isStreaming,
  activeRouting,
  onToggleRouting,
  artifacts,
  selectedArtifactId,
  onSelectArtifact,
  pipelines,
  onRunPipeline,
  sharedState,
  onUpdateSharedState,
  onSendSuggestion
}) => {
  const [centerTab, setCenterTab] = useState<'chat' | 'artifacts' | 'workflow' | 'state'>('chat');

  const tabs = [
    { id: 'chat', label: 'Multi-Agent Chat', icon: <MessageSquare className="w-3.5 h-3.5" />, count: messages.length },
    { id: 'artifacts', label: 'Artifact Sandbox', icon: <Eye className="w-3.5 h-3.5" />, count: artifacts.length },
    { id: 'workflow', label: 'Workflow Canvas', icon: <GitFork className="w-3.5 h-3.5" />, count: pipelines.length },
    { id: 'state', label: 'Shared State', icon: <Database className="w-3.5 h-3.5" />, count: Object.keys(sharedState).length }
  ] as const;

  return (
    <main className="flex-1 flex flex-col h-full bg-slate-950 overflow-hidden relative">
      {/* Top Center Pane Tabs Navigation */}
      <div className="px-4 py-2 bg-slate-900 border-b border-slate-800/80 flex items-center justify-between z-20">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = centerTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCenterTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 transition whitespace-nowrap ${
                  isActive
                    ? 'bg-slate-800 text-white shadow-md border border-slate-700'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-slate-950 text-slate-400 border border-slate-800">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Global Live Status indicator */}
        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Live Runtime</span>
        </div>
      </div>

      {/* Main Content Workspace */}
      <div className="flex-1 overflow-hidden">
        {centerTab === 'chat' && (
          <ConversationalWorkspace
            agent={activeAgent}
            allAgents={allAgents}
            messages={messages}
            isStreaming={isStreaming}
            activeRouting={activeRouting}
            onToggleRouting={onToggleRouting}
            onSelectArtifact={onSelectArtifact}
            onSendSuggestion={onSendSuggestion}
          />
        )}
        {centerTab === 'artifacts' && (
          <ArtifactViewer
            artifacts={artifacts}
            selectedArtifactId={selectedArtifactId}
          />
        )}
        {centerTab === 'workflow' && (
          <WorkflowCanvas
            pipelines={pipelines}
            agents={allAgents}
            onRunPipeline={onRunPipeline}
          />
        )}
        {centerTab === 'state' && (
          <SharedStateManager
            stateMap={sharedState}
            onUpdateState={onUpdateSharedState}
          />
        )}
      </div>
    </main>
  );
};
