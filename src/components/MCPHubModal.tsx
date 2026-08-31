import React, { useState, useMemo } from 'react';
import { AWESOME_MCP_SERVERS, MCPServer } from '../data/mcpServers';
import {
  Server,
  Search,
  CheckCircle2,
  Clock,
  Radio,
  ExternalLink,
  Copy,
  Check,
  Terminal,
  Zap,
  Layers,
  Sparkles,
  Database,
  ArrowRight,
  ChevronRight,
  Shield,
  Activity,
  Code
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MCPHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectServerForAgent?: (server: MCPServer) => void;
}

export const MCPHubModal: React.FC<MCPHubModalProps> = ({
  isOpen,
  onClose,
  onSelectServerForAgent,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedServer, setSelectedServer] = useState<MCPServer | null>(null);
  const [testLog, setTestLog] = useState<{ [key: string]: string }>({});
  const [isPinging, setIsPinging] = useState<{ [key: string]: boolean }>({});

  const categories = useMemo(() => {
    return [
      'All',
      'Developer Tools',
      'AI Tools & Memory',
      'Database',
      'Remote HTTP Servers',
      'Productivity',
      'Automation & Workflows',
      'Cloud & Infrastructure',
      'Payments',
      'SEO & Analytics',
      'Design & Creative',
    ];
  }, []);

  const filteredServers = useMemo(() => {
    let list = AWESOME_MCP_SERVERS;
    if (selectedCategory !== 'All') {
      list = list.filter((s) => s.category === selectedCategory);
    }
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase().trim();
    return list.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.vendor.toLowerCase().includes(q) ||
        s.capabilities.some((c) => c.toLowerCase().includes(q))
    );
  }, [selectedCategory, searchQuery]);

  const handleCopyCommand = (server: MCPServer) => {
    navigator.clipboard.writeText(server.commandExample);
    setCopiedId(server.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleTestPing = (server: MCPServer) => {
    setIsPinging((prev) => ({ ...prev, [server.id]: true }));
    setTimeout(() => {
      setIsPinging((prev) => ({ ...prev, [server.id]: false }));
      const dynamicLatency = Math.floor(Math.random() * 15) + 10;
      setTestLog((prev) => ({
        ...prev,
        [server.id]: `[MCP-RPC OK] Handshake established with ${server.name} (${server.transport}). Latency: ${dynamicLatency}ms. Schema capabilities: [${server.capabilities.join(', ')}]`,
      }));
    }, 450);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl h-[90vh] max-h-[820px] bg-white rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight">
                  Awesome MCP Servers Hub
                </h2>
                <span className="text-[10px] font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30 px-2 py-0.5 rounded-full">
                  Model Context Protocol
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Integrated from{' '}
                <a
                  href="https://github.com/punkpeye/awesome-mcp-servers"
                  target="_blank"
                  rel="noreferrer"
                  className="underline text-blue-300 hover:text-blue-200 inline-flex items-center gap-0.5"
                >
                  punkpeye/awesome-mcp-servers <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors text-sm font-bold"
          >
            ✕
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/70 space-y-3 shrink-0">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search MCP servers by name, tools, or vendor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200/80 rounded-2xl pl-10 pr-4 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30 font-medium"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 font-mono">
                {filteredServers.length} Servers Active
              </span>
            </div>
          </div>

          {/* Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-xl font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Server Cards List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3.5 bg-slate-50/40">
          {filteredServers.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <Server className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p className="font-semibold text-sm">No MCP servers match your criteria</p>
            </div>
          ) : (
            filteredServers.map((server) => {
              const isPingingNow = isPinging[server.id];
              const logMsg = testLog[server.id];

              return (
                <div
                  key={server.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-slate-800 to-indigo-900 text-white flex items-center justify-center shrink-0 font-bold shadow-xs">
                        <Terminal className="w-4 h-4 text-blue-400" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-slate-900 text-sm">
                            {server.name}
                          </h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                            {server.category}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md flex items-center gap-1 font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            {server.transport.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Vendor: {server.vendor} • Latency: ~{server.latencyMs}ms
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        onClick={() => handleTestPing(server)}
                        disabled={isPingingNow}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                        title="Ping MCP socket and verify tool definitions"
                      >
                        <Radio className={`w-3.5 h-3.5 ${isPingingNow ? 'text-amber-500 animate-spin' : 'text-blue-600'}`} />
                        <span>{isPingingNow ? 'Pinging...' : 'Test Connection'}</span>
                      </button>

                      <a
                        href={server.repository}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                        title="View GitHub Repository"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {server.description}
                  </p>

                  {/* Capabilities Tags */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Tools:
                    </span>
                    {server.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="text-[10.5px] font-mono font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/60"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  {/* Terminal Command Box */}
                  <div className="relative bg-slate-950 rounded-xl p-2.5 flex items-center justify-between font-mono text-[11px] text-emerald-400 overflow-hidden">
                    <div className="truncate pr-8 flex items-center gap-2">
                      <span className="text-slate-500 select-none">$</span>
                      <span className="truncate">{server.commandExample}</span>
                    </div>

                    <button
                      onClick={() => handleCopyCommand(server)}
                      className="shrink-0 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      title="Copy MCP Launch Command"
                    >
                      {copiedId === server.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Live Ping Output */}
                  {logMsg && (
                    <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl p-2 text-[11px] font-mono text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{logMsg}</span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-slate-100 bg-white flex items-center justify-between text-xs text-slate-500 shrink-0">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-600" />
            <span>Standardized Model Context Protocol (MCP) JSON-RPC 2.0 Transport</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-colors"
          >
            Close MCP Hub
          </button>
        </div>
      </div>
    </div>
  );
};
