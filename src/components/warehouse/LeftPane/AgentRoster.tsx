import React, { useState } from 'react';
import { Agent, AgentStatus } from '../../../types';
import {
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  PauseCircle,
  Activity,
  Bot,
  Terminal,
  TrendingUp,
  Palette,
  Store,
  ShoppingBag,
  Code2,
  Truck,
  Kanban,
  Feather,
  Scale,
  Server,
  Zap,
  MoreVertical
} from 'lucide-react';

interface AgentRosterProps {
  agents: Agent[];
  selectedAgentId: string;
  onSelectAgent: (agentId: string) => void;
  onOpenMarketplace: () => void;
  onOpenAgencyHub?: () => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Bot: <Bot className="w-4 h-4" />,
  Terminal: <Terminal className="w-4 h-4" />,
  TrendingUp: <TrendingUp className="w-4 h-4" />,
  Palette: <Palette className="w-4 h-4" />,
  Store: <Store className="w-4 h-4" />,
  ShoppingBag: <ShoppingBag className="w-4 h-4" />,
  Code2: <Code2 className="w-4 h-4" />,
  Truck: <Truck className="w-4 h-4" />,
  Kanban: <Kanban className="w-4 h-4" />,
  Feather: <Feather className="w-4 h-4" />,
  Scale: <Scale className="w-4 h-4" />,
  Server: <Server className="w-4 h-4" />
};

export const AgentRoster: React.FC<AgentRosterProps> = ({
  agents,
  selectedAgentId,
  onSelectAgent,
  onOpenMarketplace,
  onOpenAgencyHub
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Agency Agents' | 'Core Enterprise'>('All');

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          agent.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          agent.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || agent.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || agent.origin === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status: AgentStatus) => {
    switch (status) {
      case 'Active':
      case 'Reasoning':
      case 'Executing Tool':
        return (
          <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-1.5 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            {status}
          </span>
        );
      case 'Idle':
        return (
          <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-400 bg-slate-800/80 px-1.5 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
            Idle
          </span>
        );
      case 'Queued':
        return (
          <span className="flex items-center gap-1 text-[10px] font-semibold text-amber-400 bg-amber-950/80 px-1.5 py-0.5 rounded-full">
            <Clock className="w-2.5 h-2.5" />
            Queued
          </span>
        );
      case 'Suspended':
        return (
          <span className="flex items-center gap-1 text-[10px] font-semibold text-red-400 bg-red-950/80 px-1.5 py-0.5 rounded-full">
            <PauseCircle className="w-2.5 h-2.5" />
            Suspended
          </span>
        );
      default:
        return (
          <span className="text-[10px] font-semibold text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded-full">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Search & Origin Tabs */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search agents or roles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Origin Filter Tabs */}
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800/80 text-[11px]">
          {(['All', 'Agency Agents', 'Core Enterprise'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`py-1 rounded-lg font-medium transition text-center truncate px-1 ${
                categoryFilter === cat
                  ? 'bg-slate-800 text-white shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'All' ? 'All' : cat === 'Agency Agents' ? 'Agency' : 'Enterprise'}
            </button>
          ))}
        </div>
      </div>

      {/* Agents List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-0.5">
        {filteredAgents.map((agent) => {
          const isSelected = selectedAgentId === agent.id;
          return (
            <div
              key={agent.id}
              onClick={() => onSelectAgent(agent.id)}
              className={`group p-3 rounded-2xl border transition-all cursor-pointer relative ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-950/70 to-slate-900 border-blue-500 shadow-md shadow-blue-950/50 ring-1 ring-blue-500/50'
                  : 'bg-slate-900/60 border-slate-800/90 hover:bg-slate-800/50 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md flex-shrink-0"
                    style={{ background: agent.gradientBg }}
                  >
                    {ICON_MAP[agent.icon] || <Bot className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-xs font-bold text-slate-100 group-hover:text-white transition">
                        {agent.name}
                      </h4>
                      {agent.origin === 'Agency Agents' && (
                        <span className="text-[9px] font-mono uppercase px-1 py-0.2 bg-indigo-950 text-indigo-300 border border-indigo-800 rounded">
                          Agency
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium truncate max-w-[140px]">
                      {agent.role}
                    </p>
                  </div>
                </div>
                <div>{getStatusBadge(agent.status)}</div>
              </div>

              {/* Metrics row */}
              <div className="grid grid-cols-3 gap-1 pt-2.5 mt-2 border-t border-slate-800/80 text-[10px] text-slate-400 font-mono">
                <div className="flex flex-col">
                  <span className="text-slate-500">Latency</span>
                  <span className="text-slate-200 font-semibold">{agent.latencyMs}ms</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-500">Health</span>
                  <span className="text-emerald-400 font-semibold">{agent.healthScore}%</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-500">Tools</span>
                  <span className="text-indigo-300 font-semibold">{agent.toolsAllowed.length} bound</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Agency Agents Hub & Deploy Agent buttons */}
      <div className="space-y-1.5 pt-1">
        {onOpenAgencyHub && (
          <button
            onClick={onOpenAgencyHub}
            className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-indigo-900/90 to-purple-900/90 border border-indigo-700/80 hover:border-indigo-500 text-xs text-white font-bold flex items-center justify-center gap-1.5 shadow-md shadow-indigo-950/40 transition"
          >
            <Bot className="w-3.5 h-3.5 text-amber-300" />
            Agency Agents Hub (149k ★)
          </button>
        )}
        <button
          onClick={onOpenMarketplace}
          className="w-full py-1.5 px-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs text-slate-300 hover:text-white font-semibold flex items-center justify-center gap-1.5 transition"
        >
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          Browse Agent Marketplace
        </button>
      </div>
    </div>
  );
};
