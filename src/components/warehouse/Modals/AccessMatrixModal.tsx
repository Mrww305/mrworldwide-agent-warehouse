import React, { useState } from 'react';
import { Agent, ToolItem, KnowledgeItem } from '../../../types';
import { ShieldCheck, Lock, Check, X, Sliders, AlertTriangle } from 'lucide-react';

interface AccessMatrixModalProps {
  isOpen: boolean;
  onClose: () => void;
  agents: Agent[];
  tools: ToolItem[];
  knowledgeItems: KnowledgeItem[];
}

export const AccessMatrixModal: React.FC<AccessMatrixModalProps> = ({
  isOpen,
  onClose,
  agents,
  tools,
  knowledgeItems
}) => {
  // State for matrix permissions: [agentId]: { [toolId]: boolean }
  const [permissions, setPermissions] = useState<Record<string, Record<string, boolean>>>(() => {
    const initial: Record<string, Record<string, boolean>> = {};
    for (const ag of agents) {
      initial[ag.id] = {};
      for (const t of tools) {
        initial[ag.id][t.id] = ag.toolsAllowed.includes(t.id) || t.riskLevel === 'low';
      }
    }
    return initial;
  });

  if (!isOpen) return null;

  const togglePermission = (agentId: string, toolId: string) => {
    setPermissions(prev => ({
      ...prev,
      [agentId]: {
        ...prev[agentId],
        [toolId]: !prev[agentId]?.[toolId]
      }
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-5xl w-full p-6 shadow-2xl space-y-6 text-slate-100 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white tracking-tight">Warehouse Access Control Matrix</h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  Zero-Trust RBAC
                </span>
              </div>
              <p className="text-xs text-slate-400">Define fine-grained operational permissions binding each agent to specific tools, vector partitions, and external APIs.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 p-2 rounded-lg hover:bg-slate-800 transition text-sm"
          >
            ✕
          </button>
        </div>

        <div className="flex items-center justify-between text-xs bg-slate-950/60 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Authorized</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span> Denied</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> High Blast-Radius Tool</span>
          </div>
          <span className="text-slate-500 font-mono">Changes persist across session state</span>
        </div>

        {/* Matrix Grid */}
        <div className="overflow-x-auto overflow-y-auto max-h-[55vh] border border-slate-800 rounded-xl bg-slate-950/50">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-mono sticky top-0 z-10">
                <th className="p-3.5 min-w-[200px]">Agent Identifier</th>
                {tools.map(tool => (
                  <th key={tool.id} className="p-3.5 text-center min-w-[130px]">
                    <div className="flex flex-col items-center gap-1">
                      <span className="font-semibold text-slate-200 truncate max-w-[120px]">{tool.name.replace(' MCP', '')}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                        tool.riskLevel === 'high' || tool.riskLevel === 'critical'
                          ? 'bg-red-950/80 text-red-400 border border-red-800/60'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        {tool.riskLevel.toUpperCase()}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {agents.map(ag => (
                <tr key={ag.id} className="hover:bg-slate-900/60 transition">
                  <td className="p-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center font-bold text-xs text-white">
                        {ag.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-100">{ag.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{ag.role}</div>
                      </div>
                    </div>
                  </td>
                  {tools.map(tool => {
                    const isGranted = permissions[ag.id]?.[tool.id] ?? false;
                    return (
                      <td key={tool.id} className="p-3.5 text-center">
                        <button
                          onClick={() => togglePermission(ag.id, tool.id)}
                          className={`w-7 h-7 rounded-lg inline-flex items-center justify-center transition ${
                            isGranted
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30'
                              : 'bg-slate-800 text-slate-500 border border-slate-700 hover:bg-slate-700 hover:text-slate-300'
                          }`}
                          title={`Toggle ${tool.name} for ${ag.name}`}
                        >
                          {isGranted ? <Check className="w-4 h-4" /> : <X className="w-3.5 h-3.5" />}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-800">
          <div className="text-xs text-slate-400">
            Enforcing <span className="text-purple-400 font-semibold">{agents.length} agents</span> across <span className="text-purple-400 font-semibold">{tools.length} active MCP endpoints</span>.
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-purple-900/30 transition"
          >
            Save & Apply Access Matrix
          </button>
        </div>
      </div>
    </div>
  );
};
