import React from 'react';
import { HITLApprovalRequest, WarehouseMetrics } from '../../types';
import {
  ShieldAlert,
  Pause,
  Play,
  Octagon,
  Store,
  ShieldCheck,
  Globe,
  Sliders,
  Sparkles,
  Zap,
  Activity,
  Layers
} from 'lucide-react';

interface WarehouseHeaderProps {
  metrics: WarehouseMetrics;
  hitlRequests: HITLApprovalRequest[];
  onOpenApprovalModal: () => void;
  isPaused: boolean;
  onTogglePause: () => void;
  onEmergencyKill: () => void;
  onOpenMarketplace: () => void;
  onOpenAgencyHub: () => void;
  onOpenAccessMatrix: () => void;
  selectedLanguage: string;
  onChangeLanguage: (lang: string) => void;
  layoutMode: 'three_pane' | 'dual_focus' | 'canvas_only';
  onChangeLayoutMode: (mode: 'three_pane' | 'dual_focus' | 'canvas_only') => void;
}

export const WarehouseHeader: React.FC<WarehouseHeaderProps> = ({
  metrics,
  hitlRequests,
  onOpenApprovalModal,
  isPaused,
  onTogglePause,
  onEmergencyKill,
  onOpenMarketplace,
  onOpenAgencyHub,
  onOpenAccessMatrix,
  selectedLanguage,
  onChangeLanguage,
  layoutMode,
  onChangeLayoutMode
}) => {
  const pendingApprovals = hitlRequests.filter(r => r.status === 'pending');

  const languages = [
    { code: 'en', name: 'English (US)' },
    { code: 'es', name: 'Español' },
    { code: 'zh', name: '中文 (简体)' },
    { code: 'ja', name: '日本語' },
    { code: 'de', name: 'Deutsch' },
    { code: 'fr', name: 'Français' },
    { code: 'ar', name: 'العربية' }
  ];

  return (
    <header className="h-14 bg-slate-900 border-b border-slate-800/90 px-4 flex items-center justify-between z-30 flex-shrink-0 text-slate-100">
      {/* Brand Identity */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-sm shadow-md shadow-blue-900/30">
          305
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-black tracking-tight text-white flex items-center gap-1.5">
              <span>MRWORLDWIDE</span>
              <span className="text-blue-400 font-mono font-medium text-[11px] px-1.5 py-0.2 bg-blue-950 border border-blue-800 rounded">
                WAREHOUSE
              </span>
            </h1>
          </div>
          <p className="text-[10px] text-slate-400 font-mono leading-none hidden sm:block">
            Autonomous Multi-Agent Orchestration • 12 Active Workers
          </p>
        </div>
      </div>

      {/* Live Telemetry Marquee Stats */}
      <div className="hidden lg:flex items-center gap-4 bg-slate-950/80 px-3.5 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-slate-400">Throughput:</span>
          <span className="text-white font-bold">{metrics.totalTasksThroughput}</span>
        </div>
        <span className="text-slate-700">|</span>
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400">Latency:</span>
          <span className="text-blue-400 font-bold">{metrics.avgLatencyMs}ms</span>
        </div>
        <span className="text-slate-700">|</span>
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400">Est Cost:</span>
          <span className="text-emerald-400 font-bold">${metrics.costEstimateUsd.toFixed(2)}</span>
        </div>
      </div>

      {/* Governance & HITL Controls */}
      <div className="flex items-center gap-2">
        {/* Pending Approval Badge */}
        {pendingApprovals.length > 0 && (
          <button
            onClick={onOpenApprovalModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold animate-bounce shadow-lg shadow-amber-900/30"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span>{pendingApprovals.length} Approval Needed</span>
          </button>
        )}

        {/* Global Pause / Resume */}
        <button
          onClick={onTogglePause}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition border ${
            isPaused
              ? 'bg-amber-600 text-white border-amber-500 animate-pulse'
              : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-850'
          }`}
          title={isPaused ? 'Resume all agent tasks' : 'Pause warehouse tasks'}
        >
          {isPaused ? <Play className="w-3 h-3 fill-current" /> : <Pause className="w-3 h-3" />}
          <span className="hidden sm:inline">{isPaused ? 'Resume Warehouse' : 'Pause Loop'}</span>
        </button>

        {/* Agency Agents Hub Button */}
        <button
          onClick={onOpenAgencyHub}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-md shadow-indigo-950/50 transition border border-indigo-400/30"
          title="Import & Select Agents from msitarzewski/agency-agents"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden sm:inline">Agency Agents Hub</span>
        </button>

        {/* Global Emergency Terminate */}
        <button
          onClick={onEmergencyKill}
          className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-950/60 border border-transparent hover:border-red-800 rounded-xl transition"
          title="Emergency Terminate All Tasks"
        >
          <Octagon className="w-4 h-4" />
        </button>

        <div className="h-4 w-[1px] bg-slate-800 mx-1 hidden sm:block"></div>

        {/* Layout Mode Selector */}
        <div className="hidden md:flex items-center bg-slate-950 p-0.5 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => onChangeLayoutMode('three_pane')}
            className={`px-2 py-1 rounded-lg font-medium transition ${
              layoutMode === 'three_pane' ? 'bg-slate-800 text-white' : 'text-slate-400'
            }`}
            title="Three-Pane Warehouse"
          >
            3-Pane
          </button>
          <button
            onClick={() => onChangeLayoutMode('dual_focus')}
            className={`px-2 py-1 rounded-lg font-medium transition ${
              layoutMode === 'dual_focus' ? 'bg-slate-800 text-white' : 'text-slate-400'
            }`}
            title="Dual-Pane Focus"
          >
            Focus
          </button>
        </div>

        {/* Language dropdown */}
        <div className="relative">
          <select
            value={selectedLanguage}
            onChange={(e) => onChangeLanguage(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-xl px-2 py-1.5 focus:outline-none cursor-pointer"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};
