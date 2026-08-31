import React, { useState } from 'react';
import { Agent } from '../../../types';
import { Store, Plus, Check, Search, Shield, Zap, Sparkles, Filter } from 'lucide-react';

interface AgentMarketplaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDeployAgent: (template: Partial<Agent>) => void;
  onOpenAgencyHub?: () => void;
}

const MARKETPLACE_TEMPLATES: Array<Partial<Agent> & { category: string; author: string }> = [
  {
    name: 'Quantum Security Auditor',
    role: 'Zero-Day Vulnerability & Pen-Tester',
    tagline: 'Automated Dependency & Cloud Vulnerability Scanner',
    desc: 'Conducts automated fuzz testing, static code analysis, SAST/DAST audits, and container CVE remediation.',
    category: 'Security & Ops',
    author: 'Warehouse Labs',
    icon: 'Shield',
    colorName: 'red',
    gradientBg: 'linear-gradient(135deg, #dc2626, #ef4444)',
    accentBorder: 'border-red-500/20 hover:border-red-500',
    badge: 'Security',
    origin: 'Marketplace',
    status: 'Idle',
    healthScore: 100,
    latencyMs: 15,
    tokensProcessed: 0,
    tasksCompleted: 0,
    model: 'gemini-3.7-flash',
    temperature: 0.1,
    topP: 0.85,
    systemPrompt: 'You are Quantum Security Auditor, a security and vulnerability analyst.',
    toolsAllowed: ['mcp-github', 'mcp-postgres'],
    memoryPartitionId: 'mem-sec-audit',
    suggestions: ['Run automated SAST audit on express routes', 'Check package.json for known CVE vulnerabilities'],
    welcome: 'Security engine initialized. Ready to audit codebases and enforce OWASP Top 10 standards.',
    capabilities: ['SAST / DAST Audits', 'CVE Remediation', 'Threat Modeling']
  },
  {
    id: 'agent-data-analyst',
    name: 'Quant & BI Strategist',
    role: 'Predictive Analytics & SQL Modeling',
    tagline: 'Cohort Analysis, SQL Joins & Retention Curves',
    desc: 'Executes complex SQL aggregate queries, builds predictive LTV/churn models, and renders D3 chart specifications.',
    category: 'Data & Analytics',
    author: 'Agency Agents',
    icon: 'BarChart3',
    colorName: 'teal',
    gradientBg: 'linear-gradient(135deg, #0d9488, #14b8a6)',
    accentBorder: 'border-teal-500/20 hover:border-teal-500',
    badge: 'Analytics',
    origin: 'Marketplace',
    status: 'Idle',
    healthScore: 99.8,
    latencyMs: 22,
    tokensProcessed: 0,
    tasksCompleted: 0,
    model: 'gemini-3.7-flash',
    temperature: 0.3,
    topP: 0.9,
    systemPrompt: 'You are Quant & BI Strategist, specialized in advanced SQL and statistical data analysis.',
    toolsAllowed: ['mcp-postgres', 'mcp-google-drive'],
    memoryPartitionId: 'mem-bi-quant',
    suggestions: ['Write SQL query for monthly retention cohorts', 'Calculate statistical significance of A/B test conversion'],
    welcome: 'Quant strategist ready. Provide your dataset or schema and I will architect analysis models.',
    capabilities: ['SQL Synthesis', 'Cohort Retention', 'Predictive Modeling']
  },
  {
    id: 'agent-video-scripter',
    name: 'Viral Video Architect',
    role: 'Short-Form Video & Visual Hook Director',
    tagline: 'Pacing, Visual Cues & Audio Timing for TikTok/Reels',
    desc: 'Specializes in high-retention 15-60s short-form video storyboards, b-roll cues, sound effect placement, and captions.',
    category: 'Creative & Video',
    author: 'Agency Agents',
    icon: 'Video',
    colorName: 'fuchsia',
    gradientBg: 'linear-gradient(135deg, #c026d3, #e879f9)',
    accentBorder: 'border-fuchsia-500/20 hover:border-fuchsia-500',
    badge: 'Video',
    origin: 'Marketplace',
    status: 'Idle',
    healthScore: 99.9,
    latencyMs: 25,
    tokensProcessed: 0,
    tasksCompleted: 0,
    model: 'gemini-3.7-flash',
    temperature: 0.8,
    topP: 0.95,
    systemPrompt: 'You are Viral Video Architect, specialized in pacing and viral visual cues.',
    toolsAllowed: ['mcp-figma', 'mcp-brave-search'],
    memoryPartitionId: 'mem-video-scripts',
    suggestions: ['Storyboard a 20-second TikTok ad with visual hook', 'Write high-retention script for product demo'],
    welcome: 'Video Director online. Let us build short-form visual assets that maximize watch time.',
    capabilities: ['Storyboarding', 'Visual Hook Cues', 'Audio Direction']
  }
];

export const AgentMarketplaceModal: React.FC<AgentMarketplaceModalProps> = ({
  isOpen,
  onClose,
  onDeployAgent,
  onOpenAgencyHub
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [deployedNames, setDeployedNames] = useState<string[]>([]);
  const [deployNotification, setDeployNotification] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories = ['All', 'Security & Ops', 'Data & Analytics', 'Creative & Video'];

  const filtered = MARKETPLACE_TEMPLATES.filter(t => {
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesSearch = t.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.desc?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDeploy = (tpl: Partial<Agent>) => {
    if (tpl.name) {
      setDeployedNames(prev => Array.from(new Set([...prev, tpl.name!])));
      onDeployAgent(tpl);
      setDeployNotification(`⚡ ${tpl.name} deployed to Warehouse Roster and activated!`);
      setTimeout(() => setDeployNotification(null), 4000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-4xl w-full p-6 shadow-2xl space-y-6 text-slate-100 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white tracking-tight">Agent Marketplace</h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Verified Roster
                </span>
              </div>
              <p className="text-xs text-slate-400">Browse and deploy specialized agent templates directly into your Warehouse instance.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 p-2 rounded-lg hover:bg-slate-800 transition text-sm"
          >
            ✕
          </button>
        </div>

        {/* Deploy feedback toast banner */}
        {deployNotification && (
          <div className="bg-emerald-950/90 border border-emerald-500/50 rounded-xl px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-emerald-200 shadow-lg shadow-emerald-950/40 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-2 font-medium">
              <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{deployNotification}</span>
            </div>
            <button
              onClick={onClose}
              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] transition whitespace-nowrap"
            >
              Open Active Agent in Terminal →
            </button>
          </div>
        )}

        {/* Agency Agents Repo Highlight Banner */}
        {onOpenAgencyHub && (
          <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/40 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-lg shadow-indigo-950/40">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-md">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span>msitarzewski/agency-agents Integrated Hub</span>
                  <span className="text-[10px] px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    20+ Personas
                  </span>
                </h4>
                <p className="text-[11px] text-slate-300">
                  Select and import specialized agents with AI requirement auto-matching, live GitHub fetch, and division filters.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenAgencyHub();
              }}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold whitespace-nowrap shadow-md shadow-indigo-900/30 transition flex items-center gap-1.5"
            >
              Open Agency Hub
            </button>
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search agent templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto pr-1 flex-1">
          {filtered.map((tpl, i) => {
            const isDeployed = deployedNames.includes(tpl.name || '');
            return (
              <div
                key={tpl.id || i}
                className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">
                      {tpl.category}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">By {tpl.author}</span>
                  </div>
                  <h4 className="text-base font-bold text-white tracking-tight">{tpl.name}</h4>
                  <p className="text-xs text-indigo-400 font-medium">{tpl.tagline}</p>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">{tpl.desc}</p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {tpl.capabilities?.map((cap) => (
                      <span key={cap} className="text-[10px] bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700/50">
                        {cap}
                      </span>
                    ))}
                  </div>

                  <button
                    disabled={isDeployed}
                    onClick={() => handleDeploy(tpl)}
                    className={`w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                      isDeployed
                        ? 'bg-emerald-950 border border-emerald-800 text-emerald-400 cursor-default'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20'
                    }`}
                  >
                    {isDeployed ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Deployed to Warehouse
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        Deploy Agent
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
