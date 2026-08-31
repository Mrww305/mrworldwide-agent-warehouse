import React, { useState, useEffect } from 'react';
import { Agent } from '../../../types';
import {
  Sparkles,
  Search,
  Check,
  Plus,
  Github,
  Terminal,
  Palette,
  TrendingUp,
  Kanban,
  Shield,
  DollarSign,
  Globe,
  Lock,
  Layers,
  ArrowRight,
  ExternalLink,
  Code2,
  Cpu,
  FileCode,
  CheckCircle2,
  RefreshCw,
  Zap,
  Sliders,
  Filter
} from 'lucide-react';

interface AgencyDivision {
  id: string;
  label: string;
  icon: string;
  color: string;
  badge: string;
  description: string;
  agentCount: number;
}

interface AgencyAgentBlueprint {
  id: string;
  name: string;
  role: string;
  divisionId: string;
  tagline: string;
  desc: string;
  icon: string;
  colorName: string;
  gradientBg: string;
  accentBorder: string;
  badge: string;
  model: string;
  temperature: number;
  topP: number;
  systemPrompt: string;
  toolsAllowed: string[];
  capabilities: string[];
  suggestions: string[];
  welcome: string;
  requirementsMatchKeywords: string[];
  markdownSourceUrl?: string;
  rawMarkdownBlueprint?: string;
}

interface AgencyAgentsHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  deployedAgentIds: string[];
  onDeployAgents: (agents: Partial<Agent>[]) => void;
}

const REQUIREMENT_PRESETS = [
  {
    title: 'Full-Stack SaaS MVP',
    prompt: 'I need to build a high-performance web app with TypeScript, React 19, Node.js backend, and PostgreSQL schema.'
  },
  {
    title: 'Viral Organic Growth & Video',
    prompt: 'I need a viral marketing strategy with organic Reddit community engagement and 3-second hook TikTok video scripts.'
  },
  {
    title: 'Native Apple iOS App',
    prompt: 'I need a native iOS SwiftUI app with SwiftData offline persistence and StoreKit 2 subscriptions.'
  },
  {
    title: 'Security & Smart Contract Audit',
    prompt: 'I need a security audit for EVM Solidity smart contracts, OWASP Top 10 vulnerabilities, and automated fuzz tests.'
  },
  {
    title: 'Geospatial & PostGIS API',
    prompt: 'I need to build a geospatial API with PostGIS polygon queries, Mapbox GL rendering, and GPS route optimization.'
  },
  {
    title: 'Automated QA & Performance Testing',
    prompt: 'I need end-to-end automated Playwright test suites, k6 high-concurrency load testing, and p99 latency profiling.'
  }
];

const DIVISION_ICONS: Record<string, React.ReactNode> = {
  Terminal: <Terminal className="w-4 h-4" />,
  Palette: <Palette className="w-4 h-4" />,
  TrendingUp: <TrendingUp className="w-4 h-4" />,
  Kanban: <Kanban className="w-4 h-4" />,
  Shield: <Shield className="w-4 h-4" />,
  DollarSign: <DollarSign className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Lock: <Lock className="w-4 h-4" />,
  Globe: <Globe className="w-4 h-4" />
};

export const AgencyAgentsHubModal: React.FC<AgencyAgentsHubModalProps> = ({
  isOpen,
  onClose,
  deployedAgentIds,
  onDeployAgents
}) => {
  const [activeTab, setActiveTab] = useState<'recommend' | 'catalog' | 'custom'>('recommend');
  const [divisions, setDivisions] = useState<AgencyDivision[]>([]);
  const [allAgents, setAllAgents] = useState<AgencyAgentBlueprint[]>([]);
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Recommender state
  const [requirementInput, setRequirementInput] = useState<string>('');
  const [recommendations, setRecommendations] = useState<Array<{
    agent: AgencyAgentBlueprint;
    matchScore: number;
    matchReason: string;
    recommendedRoleInTeam: string;
  }>>([]);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Custom import state
  const [customGitHubPath, setCustomGitHubPath] = useState<string>('engineering/frontend-developer.md');
  const [customMarkdown, setCustomMarkdown] = useState<string>('');
  const [parsedPreview, setParsedPreview] = useState<AgencyAgentBlueprint | null>(null);
  const [isFetchingRemote, setIsFetchingRemote] = useState<boolean>(false);
  const [previewingBlueprint, setPreviewingBlueprint] = useState<AgencyAgentBlueprint | null>(null);

  // Local deployed set to prevent double deploy animation
  const [justDeployedIds, setJustDeployedIds] = useState<string[]>([]);
  const [deployNotification, setDeployNotification] = useState<string | null>(null);
  const [isDeployingBundle, setIsDeployingBundle] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    // Fetch divisions and catalog from backend
    const loadCatalog = async () => {
      try {
        const [divRes, catRes] = await Promise.all([
          fetch('/api/agency-agents/divisions'),
          fetch('/api/agency-agents/catalog')
        ]);
        if (divRes.ok) {
          const divData = await divRes.json();
          setDivisions(divData.divisions || []);
        }
        if (catRes.ok) {
          const catData = await catRes.json();
          const seen = new Set<string>();
          const uniqueAgents = (catData.agents || []).filter((a: AgencyAgentBlueprint) => {
            if (!a.id || seen.has(a.id)) return false;
            seen.add(a.id);
            return true;
          });
          setAllAgents(uniqueAgents);
        }
      } catch (e) {
        console.error('Failed to fetch agency agents catalog:', e);
      }
    };

    loadCatalog();
    handleAnalyzeRequirement(requirementInput || REQUIREMENT_PRESETS[0].prompt);
  }, [isOpen]);

  const handleAnalyzeRequirement = async (text: string) => {
    setRequirementInput(text);
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/agency-agents/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requirement: text })
      });
      if (res.ok) {
        const data = await res.json();
        const seen = new Set<string>();
        const uniqueRecs = (data.recommendations || []).filter((r: any) => {
          if (!r?.agent?.id || seen.has(r.agent.id)) return false;
          seen.add(r.agent.id);
          return true;
        });
        setRecommendations(uniqueRecs);
      }
    } catch {
      // Fallback
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFetchRemote = async () => {
    setIsFetchingRemote(true);
    try {
      const res = await fetch('/api/agency-agents/fetch-remote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repoPathOrUrl: customGitHubPath,
          markdown: customMarkdown
        })
      });
      if (res.ok) {
        const data = await res.json();
        setParsedPreview(data.blueprint);
      }
    } catch (e) {
      console.error('Error fetching remote agent:', e);
    } finally {
      setIsFetchingRemote(false);
    }
  };

  const createAgentFromBlueprint = (b: AgencyAgentBlueprint): Partial<Agent> => ({
    id: b.id,
    name: b.name,
    tagline: b.tagline,
    desc: b.desc,
    role: b.role,
    icon: b.icon || 'Bot',
    colorName: b.colorName || 'indigo',
    gradientBg: b.gradientBg || 'linear-gradient(135deg, #4338ca, #6366f1)',
    accentBorder: b.accentBorder || 'border-indigo-500/30 hover:border-indigo-500',
    badge: b.badge || 'Agency',
    origin: 'Agency Agents',
    status: 'Active' as const,
    healthScore: 100,
    latencyMs: 18,
    tokensProcessed: 0,
    tasksCompleted: 0,
    model: b.model || 'gemini-3.7-flash',
    temperature: b.temperature ?? 0.7,
    topP: b.topP ?? 0.9,
    systemPrompt: b.systemPrompt,
    toolsAllowed: b.toolsAllowed || ['mcp-github', 'mcp-filesystem', 'mcp-brave-search'],
    memoryPartitionId: `mem-${b.id}`,
    suggestions: b.suggestions || ['Review architecture and execute task'],
    welcome: b.welcome || `${b.name} initialized and ready in Warehouse.`,
    capabilities: b.capabilities || ['Autonomous Execution', 'Domain Rules']
  });

  const handleDeployBlueprint = async (blueprint: AgencyAgentBlueprint) => {
    setJustDeployedIds(prev => Array.from(new Set([...prev, blueprint.id])));
    const formattedAgent = createAgentFromBlueprint(blueprint);

    try {
      const res = await fetch('/api/agency-agents/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentIds: [blueprint.id]
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.importedAgents?.length) {
          onDeployAgents(data.importedAgents);
        } else {
          onDeployAgents([formattedAgent]);
        }
      } else {
        onDeployAgents([formattedAgent]);
      }
    } catch {
      onDeployAgents([formattedAgent]);
    }

    setDeployNotification(`⚡ ${blueprint.name} successfully deployed to Warehouse Roster!`);
    setTimeout(() => setDeployNotification(null), 4000);
  };

  const handleDeployTeamBundle = async (blueprints: AgencyAgentBlueprint[]) => {
    if (!blueprints.length) return;
    setIsDeployingBundle(true);
    const ids = blueprints.map(b => b.id);
    setJustDeployedIds(prev => Array.from(new Set([...prev, ...ids])));
    const formattedAgents = blueprints.map(createAgentFromBlueprint);

    try {
      const res = await fetch('/api/agency-agents/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentIds: ids })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.importedAgents?.length) {
          onDeployAgents(data.importedAgents);
        } else {
          onDeployAgents(formattedAgents);
        }
      } else {
        onDeployAgents(formattedAgents);
      }
    } catch {
      onDeployAgents(formattedAgents);
    } finally {
      setIsDeployingBundle(false);
    }

    setDeployNotification(`⚡ Squad of ${blueprints.length} agents deployed to Warehouse Roster!`);
    setTimeout(() => setDeployNotification(null), 4000);
  };

  const isDeployed = (id: string) => {
    return deployedAgentIds.includes(id) || justDeployedIds.includes(id);
  };

  const filteredCatalog = React.useMemo(() => {
    const seen = new Set<string>();
    return allAgents.filter(a => {
      if (!a.id || seen.has(a.id)) return false;
      seen.add(a.id);
      const matchesDiv = selectedDivision === 'all' || a.divisionId === selectedDivision;
      const matchesQuery = !searchQuery.trim() ||
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.capabilities.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesDiv && matchesQuery;
    });
  }, [allAgents, selectedDivision, searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-5xl w-full p-6 shadow-2xl space-y-5 text-slate-100 flex flex-col max-h-[92vh] overflow-hidden">
        {/* Header with GitHub metadata */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-950/50">
              <Github className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-lg font-black text-white tracking-tight">Agency Agents Hub</h3>
                <a
                  href="https://github.com/msitarzewski/agency-agents"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-indigo-300 border border-slate-700 hover:border-indigo-500 flex items-center gap-1 transition"
                >
                  msitarzewski/agency-agents
                  <ExternalLink className="w-3 h-3" />
                </a>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Verified Live Roster
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Select and import specialized agent personas into your Warehouse instance based on exact task requirements.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition"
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
              onClick={() => {
                setDeployNotification(null);
                onClose();
              }}
              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] transition whitespace-nowrap"
            >
              Open Active Agent in Terminal →
            </button>
          </div>
        )}

        {/* Primary Navigation Tabs */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3 flex-shrink-0">
          <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setActiveTab('recommend')}
              className={`px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition ${
                activeTab === 'recommend'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              AI Requirement Matcher
            </button>
            <button
              onClick={() => setActiveTab('catalog')}
              className={`px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition ${
                activeTab === 'catalog'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Division Catalog ({allAgents.length})
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className={`px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition ${
                activeTab === 'custom'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              Import Custom / GitHub URL
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span>Deployed in Warehouse:</span>
            <span className="font-bold text-emerald-400">{deployedAgentIds.length + justDeployedIds.length}</span>
          </div>
        </div>

        {/* TAB 1: AI Requirement Matcher */}
        {activeTab === 'recommend' && (
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {/* Requirement Input Box */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  Describe Your Task or Project Requirements
                </label>
                {isAnalyzing && (
                  <span className="text-[11px] text-amber-400 flex items-center gap-1 font-mono">
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    Matching agents...
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={requirementInput}
                  onChange={(e) => setRequirementInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnalyzeRequirement(requirementInput)}
                  placeholder="e.g., I need to build a high-concurrency Node.js backend with PostgreSQL schema and automated Playwright testing..."
                  className="flex-1 px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  onClick={() => handleAnalyzeRequirement(requirementInput)}
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition shadow-md shadow-indigo-900/30"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Match Agents
                </button>
              </div>

              {/* Requirement Presets */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] text-slate-500 font-medium">Quick Requirement Scenarios:</span>
                <div className="flex flex-wrap gap-1.5">
                  {REQUIREMENT_PRESETS.map((preset) => (
                    <button
                      key={preset.title}
                      onClick={() => handleAnalyzeRequirement(preset.prompt)}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500 text-[11px] text-slate-300 hover:text-white transition"
                    >
                      {preset.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommendations Header with Deploy Team Bundle action */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-white">Top Recommended Agents</h4>
                <span className="text-[11px] text-slate-400 font-mono">
                  ({recommendations.length} matches scored)
                </span>
              </div>

              {recommendations.length >= 3 && (
                <button
                  onClick={() => handleDeployTeamBundle(recommendations.slice(0, 3).map(r => r.agent))}
                  className="px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition shadow-lg shadow-emerald-950/40"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Deploy Recommended Team Bundle (Top 3)
                </button>
              )}
            </div>

            {/* Recommendation Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {recommendations.map(({ agent, matchScore, matchReason, recommendedRoleInTeam }) => {
                const deployed = isDeployed(agent.id);
                return (
                  <div
                    key={agent.id}
                    className={`bg-slate-950/80 border rounded-2xl p-4 flex flex-col justify-between transition relative space-y-3 ${
                      deployed
                        ? 'border-emerald-500/40 bg-emerald-950/10'
                        : 'border-slate-800 hover:border-indigo-500/50'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800">
                          {agent.badge}
                        </span>
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-mono font-bold border border-emerald-500/30">
                          <Sparkles className="w-3 h-3 text-emerald-400" />
                          {matchScore}% Match
                        </div>
                      </div>

                      <div>
                        <h5 className="text-sm font-bold text-white tracking-tight">{agent.name}</h5>
                        <p className="text-xs text-indigo-400 font-medium">{agent.role}</p>
                      </div>

                      <p className="text-[11px] text-slate-300 bg-slate-900/90 p-2 rounded-xl border border-slate-800/80 leading-relaxed">
                        <strong className="text-indigo-300">Match Rationale:</strong> {matchReason}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {agent.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className="text-[10px] bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700/50"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2">
                      <button
                        onClick={() => setPreviewingBlueprint(agent)}
                        className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition text-xs"
                        title="View Full Markdown Blueprint"
                      >
                        <FileCode className="w-3.5 h-3.5" />
                      </button>

                      <button
                        disabled={deployed}
                        onClick={() => handleDeployBlueprint(agent)}
                        className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                          deployed
                            ? 'bg-emerald-950/80 border border-emerald-800 text-emerald-400 cursor-default'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-900/20'
                        }`}
                      >
                        {deployed ? (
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
        )}

        {/* TAB 2: Division Catalog */}
        {activeTab === 'catalog' && (
          <div className="flex-1 overflow-hidden flex flex-col space-y-3">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 flex-shrink-0">
              <div className="relative w-full sm:w-72">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search 20+ agency agents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Division selector pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                <button
                  onClick={() => setSelectedDivision('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap ${
                    selectedDivision === 'all'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  All Divisions ({allAgents.length})
                </button>
                {divisions.map((div) => (
                  <button
                    key={div.id}
                    onClick={() => setSelectedDivision(div.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition whitespace-nowrap ${
                      selectedDivision === div.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {DIVISION_ICONS[div.icon] || <Terminal className="w-3.5 h-3.5" />}
                    <span>{div.label}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-900/60 font-mono">
                      {div.agentCount}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 overflow-y-auto pr-1 flex-1">
              {filteredCatalog.map((agent) => {
                const deployed = isDeployed(agent.id);
                return (
                  <div
                    key={agent.id}
                    className={`bg-slate-950/80 border rounded-2xl p-4 flex flex-col justify-between hover:border-slate-700 transition space-y-3 ${
                      deployed ? 'border-emerald-500/40 bg-emerald-950/10' : 'border-slate-800'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">
                          {agent.badge}
                        </span>
                        <span className="text-[11px] text-indigo-400 font-mono font-medium">
                          {agent.toolsAllowed.length} MCP Tools
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white tracking-tight">{agent.name}</h4>
                      <p className="text-xs text-indigo-400 font-medium">{agent.role}</p>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">{agent.desc}</p>

                      <div className="flex flex-wrap gap-1 pt-1">
                        {agent.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className="text-[10px] bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700/50"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2">
                      <button
                        onClick={() => setPreviewingBlueprint(agent)}
                        className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition text-xs"
                        title="View Full Markdown Blueprint"
                      >
                        <FileCode className="w-3.5 h-3.5" />
                      </button>

                      <button
                        disabled={deployed}
                        onClick={() => handleDeployBlueprint(agent)}
                        className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                          deployed
                            ? 'bg-emerald-950/80 border border-emerald-800 text-emerald-400 cursor-default'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-900/20'
                        }`}
                      >
                        {deployed ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Deployed in Warehouse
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
        )}

        {/* TAB 3: Custom GitHub Import / Markdown Parser */}
        {activeTab === 'custom' && (
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-4">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Github className="w-4 h-4 text-indigo-400" />
                  Import from msitarzewski/agency-agents or Raw Markdown
                </h4>
                <p className="text-xs text-slate-400">
                  Provide any agent file path from the repository (e.g. <code>engineering/frontend-developer.md</code>) or paste raw markdown to automatically parse system instructions, tools, and capabilities.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">
                  GitHub File Path or Raw URL from msitarzewski/agency-agents:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customGitHubPath}
                    onChange={(e) => setCustomGitHubPath(e.target.value)}
                    placeholder="engineering/frontend-developer.md"
                    className="flex-1 px-3.5 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    disabled={isFetchingRemote}
                    onClick={handleFetchRemote}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                  >
                    {isFetchingRemote ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Fetching...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-3.5 h-3.5" />
                        Fetch & Parse
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">
                  Or Paste Raw Agent Markdown Blueprint:
                </label>
                <textarea
                  rows={5}
                  value={customMarkdown}
                  onChange={(e) => setCustomMarkdown(e.target.value)}
                  placeholder="# Agent Name&#10;> **Specialist Role**&#10;&#10;Identity and mission rules..."
                  className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                />
                <button
                  onClick={handleFetchRemote}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <FileCode className="w-3.5 h-3.5" />
                  Parse Markdown Blueprint
                </button>
              </div>
            </div>

            {/* Parsed Result Preview */}
            {parsedPreview && (
              <div className="bg-slate-950 border border-indigo-500/40 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800">
                    Parsed Agent Preview
                  </span>
                  <span className="text-xs text-emerald-400 font-mono font-bold">Ready to Deploy</span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white">{parsedPreview.name}</h4>
                  <p className="text-xs text-indigo-400 font-medium">{parsedPreview.role}</p>
                  <p className="text-xs text-slate-400 mt-1">{parsedPreview.desc}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {parsedPreview.capabilities.map((cap) => (
                    <span key={cap} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700">
                      {cap}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => handleDeployBlueprint(parsedPreview)}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition"
                >
                  <Plus className="w-4 h-4" />
                  Deploy Custom Agent to Warehouse Roster
                </button>
              </div>
            )}
          </div>
        )}

        {/* Expandable Blueprint View Modal */}
        {previewingBlueprint && (
          <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/90 p-6 animate-in fade-in duration-150">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <h4 className="text-base font-bold text-white">{previewingBlueprint.name}</h4>
                  <p className="text-xs text-indigo-400 font-medium">{previewingBlueprint.role}</p>
                </div>
                <button
                  onClick={() => setPreviewingBlueprint(null)}
                  className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-2 whitespace-pre-wrap">
                {previewingBlueprint.systemPrompt}
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-end gap-2">
                <button
                  onClick={() => setPreviewingBlueprint(null)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleDeployBlueprint(previewingBlueprint);
                    setPreviewingBlueprint(null);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500"
                >
                  Deploy to Warehouse
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
