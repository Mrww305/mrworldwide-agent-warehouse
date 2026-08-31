import React, { useState } from 'react';
import { Agent, Session, KnowledgeItem, ToolItem } from '../../../types';
import { AgentRoster } from './AgentRoster';
import { SessionVault } from './SessionVault';
import { KnowledgeBase } from './KnowledgeBase';
import { ToolRegistry } from './ToolRegistry';
import {
  Users,
  Archive,
  Database,
  Wrench,
  Store,
  ShieldCheck,
  Zap,
  ChevronRight
} from 'lucide-react';

interface LeftPaneProps {
  agents: Agent[];
  selectedAgentId: string;
  onSelectAgent: (id: string) => void;
  sessions: Session[];
  activeSessionId: string;
  onSelectSession: (id: string) => void;
  onNewSession: () => void;
  knowledgeItems: KnowledgeItem[];
  onAddKnowledgeItem: (item: Partial<KnowledgeItem>) => void;
  tools: ToolItem[];
  onOpenMarketplace: () => void;
  onOpenAgencyHub: () => void;
  onOpenAccessMatrix: () => void;
}

export const LeftPane: React.FC<LeftPaneProps> = ({
  agents,
  selectedAgentId,
  onSelectAgent,
  sessions,
  activeSessionId,
  onSelectSession,
  onNewSession,
  knowledgeItems,
  onAddKnowledgeItem,
  tools,
  onOpenMarketplace,
  onOpenAgencyHub,
  onOpenAccessMatrix
}) => {
  const [activeTab, setActiveTab] = useState<'roster' | 'vault' | 'knowledge' | 'tools'>('roster');

  const tabs = [
    { id: 'roster', label: 'Roster', icon: <Users className="w-3.5 h-3.5" />, badge: agents.length },
    { id: 'vault', label: 'Vault', icon: <Archive className="w-3.5 h-3.5" />, badge: sessions.length },
    { id: 'knowledge', label: 'Memory', icon: <Database className="w-3.5 h-3.5" />, badge: knowledgeItems.length },
    { id: 'tools', label: 'Tools', icon: <Wrench className="w-3.5 h-3.5" />, badge: tools.length }
  ] as const;

  return (
    <aside className="w-80 h-full flex flex-col bg-slate-900 border-r border-slate-800/80 text-slate-100 flex-shrink-0">
      {/* Pane Header */}
      <div className="p-3.5 border-b border-slate-800/80 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Warehouse Assets</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={onOpenAgencyHub}
              className="p-1 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded-lg transition"
              title="Agency Agents Hub (msitarzewski/agency-agents)"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
            </button>
            <button
              onClick={onOpenMarketplace}
              className="p-1 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition"
              title="Agent Marketplace"
            >
              <Store className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onOpenAccessMatrix}
              className="p-1 text-slate-400 hover:text-purple-400 hover:bg-slate-800 rounded-lg transition"
              title="Access Matrix"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="grid grid-cols-4 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-1.5 px-1 rounded-lg font-semibold flex items-center justify-center gap-1 transition text-[11px] ${
                  isActive
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Content Area */}
      <div className="flex-1 overflow-hidden p-3">
        {activeTab === 'roster' && (
          <AgentRoster
            agents={agents}
            selectedAgentId={selectedAgentId}
            onSelectAgent={onSelectAgent}
            onOpenMarketplace={onOpenMarketplace}
            onOpenAgencyHub={onOpenAgencyHub}
          />
        )}
        {activeTab === 'vault' && (
          <SessionVault
            sessions={sessions}
            activeSessionId={activeSessionId}
            onSelectSession={onSelectSession}
            onNewSession={onNewSession}
          />
        )}
        {activeTab === 'knowledge' && (
          <KnowledgeBase
            items={knowledgeItems}
            onAddItem={onAddKnowledgeItem}
          />
        )}
        {activeTab === 'tools' && (
          <ToolRegistry
            tools={tools}
            onOpenAccessMatrix={onOpenAccessMatrix}
          />
        )}
      </div>

      {/* Footer System Pill */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          Cluster 01 • Ingress Live
        </span>
        <button
          onClick={onOpenAccessMatrix}
          className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-0.5"
        >
          <span>RBAC Matrix</span>
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </aside>
  );
};
