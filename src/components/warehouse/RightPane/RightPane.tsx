import React, { useState } from 'react';
import { Agent, TelemetryLog, AuditTrailItem, WarehouseMetrics } from '../../../types';
import { ChainOfThoughtStream } from './ChainOfThoughtStream';
import { ExecutionLogs } from './ExecutionLogs';
import { WarehouseAnalytics } from './WarehouseAnalytics';
import { AuditTrail } from './AuditTrail';
import { ParameterTuningDrawer } from './ParameterTuningDrawer';
import {
  BrainCircuit,
  Terminal,
  BarChart3,
  ShieldCheck,
  Sliders,
  Sparkles
} from 'lucide-react';

interface RightPaneProps {
  agent: Agent;
  isStreaming: boolean;
  externalThoughts?: string[];
  logs: TelemetryLog[];
  auditLogs: AuditTrailItem[];
  metrics: WarehouseMetrics;
  onSaveParameters: (agentId: string, params: { temperature: number; topP: number; systemPrompt: string }) => void;
}

export const RightPane: React.FC<RightPaneProps> = ({
  agent,
  isStreaming,
  externalThoughts,
  logs,
  auditLogs,
  metrics,
  onSaveParameters
}) => {
  const [rightTab, setRightTab] = useState<'cot' | 'logs' | 'analytics' | 'audit' | 'tuning'>('cot');

  const tabs = [
    { id: 'cot', label: 'CoT', icon: <BrainCircuit className="w-3.5 h-3.5" /> },
    { id: 'logs', label: 'Logs', icon: <Terminal className="w-3.5 h-3.5" /> },
    { id: 'analytics', label: 'Metrics', icon: <BarChart3 className="w-3.5 h-3.5" /> },
    { id: 'audit', label: 'Audit', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'tuning', label: 'Tuning', icon: <Sliders className="w-3.5 h-3.5" /> }
  ] as const;

  return (
    <aside className="w-80 h-full flex flex-col bg-slate-900 border-l border-slate-800/80 text-slate-100 flex-shrink-0">
      {/* Top Header */}
      <div className="p-3.5 border-b border-slate-800/80 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse"></div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Cognitive Telemetry</span>
          </div>
          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded-full border border-indigo-800/60">
            HITL Active
          </span>
        </div>

        {/* Tab switcher */}
        <div className="grid grid-cols-5 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          {tabs.map((tab) => {
            const isActive = rightTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setRightTab(tab.id)}
                className={`py-1.5 px-0.5 rounded-lg font-semibold flex items-center justify-center gap-1 transition text-[11px] truncate ${
                  isActive
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title={tab.label}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Area */}
      <div className="flex-1 overflow-hidden p-3">
        {rightTab === 'cot' && (
          <ChainOfThoughtStream
            agent={agent}
            isStreaming={isStreaming}
            externalThoughts={externalThoughts}
          />
        )}
        {rightTab === 'logs' && (
          <ExecutionLogs logs={logs} />
        )}
        {rightTab === 'analytics' && (
          <WarehouseAnalytics metrics={metrics} />
        )}
        {rightTab === 'audit' && (
          <AuditTrail logs={auditLogs} />
        )}
        {rightTab === 'tuning' && (
          <ParameterTuningDrawer
            agent={agent}
            onSaveParameters={onSaveParameters}
          />
        )}
      </div>

      {/* Footer Live Telemetry pill */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <span>Latency: <strong className="text-slate-200">{agent.latencyMs}ms</strong></span>
        <span>Health: <strong className="text-emerald-400">{agent.healthScore}%</strong></span>
      </div>
    </aside>
  );
};
