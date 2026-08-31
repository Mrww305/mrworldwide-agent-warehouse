import React, { useState } from 'react';
import { ToolItem } from '../../../types';
import {
  Wrench,
  Search,
  CheckCircle2,
  AlertTriangle,
  Play,
  Terminal,
  Shield,
  Activity,
  Layers,
  Copy,
  Check
} from 'lucide-react';

interface ToolRegistryProps {
  tools: ToolItem[];
  onToggleTool?: (id: string) => void;
  onOpenAccessMatrix: () => void;
}

export const ToolRegistry: React.FC<ToolRegistryProps> = ({
  tools,
  onOpenAccessMatrix
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [testingToolId, setTestingToolId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = ['All', 'Developer Tools', 'Database', 'Cloud & Infrastructure', 'Payments', 'SEO & Analytics'];

  const filtered = tools.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || t.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleTestPing = (tool: ToolItem) => {
    setTestingToolId(tool.id);
    setTimeout(() => {
      setTestingToolId(null);
    }, 1200);
  };

  const handleCopyCommand = (tool: ToolItem) => {
    navigator.clipboard.writeText(tool.commandExample);
    setCopiedId(tool.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Search & Access Matrix trigger */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search MCP tools & APIs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-400">
            {tools.filter(t => t.status === 'connected').length}/{tools.length} Tools Connected
          </span>
          <button
            onClick={onOpenAccessMatrix}
            className="text-[11px] text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1 transition"
          >
            <Shield className="w-3 h-3" />
            Access Matrix
          </button>
        </div>
      </div>

      {/* Tools List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-0.5">
        {filtered.map((tool) => {
          const isTesting = testingToolId === tool.id;
          const isCopied = copiedId === tool.id;
          return (
            <div
              key={tool.id}
              className="p-3 bg-slate-950/70 border border-slate-800/90 rounded-2xl space-y-2 hover:border-slate-700 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-bold text-slate-100">{tool.name}</h4>
                    <span className={`text-[9px] font-mono uppercase px-1 py-0.2 rounded font-semibold ${
                      tool.riskLevel === 'high' || tool.riskLevel === 'critical'
                        ? 'bg-red-950 text-red-400 border border-red-800'
                        : tool.riskLevel === 'medium'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    }`}>
                      {tool.riskLevel}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{tool.category} • {tool.transport.toUpperCase()}</p>
                </div>

                <button
                  onClick={() => handleTestPing(tool)}
                  disabled={isTesting}
                  className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg text-[10px] font-mono border border-slate-800 flex items-center gap-1 transition"
                  title="Ping MCP Server"
                >
                  {isTesting ? (
                    <>
                      <Activity className="w-2.5 h-2.5 animate-spin text-blue-400" />
                      <span>Ping...</span>
                    </>
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      <span>{tool.latencyMs}ms</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">{tool.description}</p>

              {/* Capabilities */}
              <div className="flex flex-wrap gap-1">
                {tool.capabilities.slice(0, 3).map((c) => (
                  <span key={c} className="text-[9px] font-mono bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-800/80">
                    {c}
                  </span>
                ))}
              </div>

              {/* CLI Command snippet */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <code className="text-[10px] text-slate-500 font-mono truncate max-w-[180px]">
                  {tool.commandExample}
                </code>
                <button
                  onClick={() => handleCopyCommand(tool)}
                  className="text-slate-400 hover:text-slate-200 text-[10px] font-mono flex items-center gap-1 transition p-1 hover:bg-slate-800 rounded"
                  title="Copy Launch Command"
                >
                  {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
