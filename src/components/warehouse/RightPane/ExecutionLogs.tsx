import React, { useState } from 'react';
import { TelemetryLog } from '../../../types';
import { Terminal, Search, Filter, Copy, Check, Layers, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface ExecutionLogsProps {
  logs: TelemetryLog[];
}

export const ExecutionLogs: React.FC<ExecutionLogsProps> = ({ logs }) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const defaultLogs: TelemetryLog[] = logs.length > 0 ? logs : [
    {
      id: 'log-101',
      timestamp: '04:02:15.120',
      agentId: 'agency-fullstack-dev',
      type: 'llm_inference',
      title: 'Gemini 3.7 Flash Reasoning Call',
      details: { promptTokens: 340, responseTokens: 620, model: 'gemini-3.7-flash', thinkingLevel: 'low' },
      latencyMs: 19,
      status: 'success'
    },
    {
      id: 'log-102',
      timestamp: '04:02:15.890',
      agentId: 'agency-fullstack-dev',
      type: 'tool_call',
      title: 'MCP Server PostgreSQL Query Introspection',
      details: { tool: 'mcp-postgres', action: 'schema_introspection', targetTable: 'warehouse_tasks' },
      latencyMs: 12,
      status: 'success'
    },
    {
      id: 'log-103',
      timestamp: '04:02:16.410',
      agentId: 'orchestrator',
      type: 'inter_agent_rpc',
      title: 'Ensemble Consensus Synchronization',
      details: { source: 'agency-product-manager', target: 'agency-fullstack-dev', payloadBytes: 1024 },
      latencyMs: 8,
      status: 'success'
    }
  ];

  const filtered = defaultLogs.filter(l => {
    const matchesFilter = filterType === 'all' || l.type === filterType;
    const matchesSearch = l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          l.agentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          JSON.stringify(l.details).toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleCopy = (log: TelemetryLog) => {
    navigator.clipboard.writeText(JSON.stringify(log, null, 2));
    setCopiedId(log.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Search & Filter */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search JSON payloads..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 overflow-x-auto text-[11px]">
          {(['all', 'tool_call', 'inter_agent_rpc', 'llm_inference'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition ${
                filterType === t
                  ? 'bg-slate-800 text-white font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t === 'all' ? 'All' : t.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Logs stream */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-0.5 font-mono text-xs">
        {filtered.map((log) => {
          const isCopied = copiedId === log.id;
          return (
            <div
              key={log.id}
              className="bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3 space-y-2 hover:border-slate-700 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-blue-400 font-bold">{log.agentId}</span>
                    <span className="text-slate-500 text-[10px]">[{log.timestamp}]</span>
                  </div>
                  <div className="text-[11px] text-slate-200 font-semibold">{log.title}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/60">
                    {log.latencyMs}ms
                  </span>
                  <button
                    onClick={() => handleCopy(log)}
                    className="p-1 text-slate-400 hover:text-slate-200 rounded hover:bg-slate-800 transition"
                    title="Copy Trace JSON"
                  >
                    {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>
              </div>

              {/* JSON Details */}
              <pre className="p-2 bg-slate-900/90 rounded-xl border border-slate-800/80 text-[10px] text-slate-400 overflow-x-auto max-h-28">
                {JSON.stringify(log.details, null, 2)}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
};
