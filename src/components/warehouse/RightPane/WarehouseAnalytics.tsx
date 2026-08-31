import React from 'react';
import { WarehouseMetrics } from '../../../types';
import { BarChart3, TrendingUp, Zap, Clock, DollarSign, AlertCircle, Cpu, Server } from 'lucide-react';

interface WarehouseAnalyticsProps {
  metrics: WarehouseMetrics;
}

export const WarehouseAnalytics: React.FC<WarehouseAnalyticsProps> = ({ metrics }) => {
  return (
    <div className="flex flex-col h-full space-y-4 overflow-y-auto pr-0.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs font-bold text-slate-200">Aggregate Telemetry</h4>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800/60">
          Real-Time Metrics
        </span>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <span>Throughput</span>
            <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="text-xl font-extrabold text-white font-mono">
            {metrics.totalTasksThroughput.toLocaleString()}
          </div>
          <p className="text-[10px] text-slate-500 font-mono">tasks executed</p>
        </div>

        <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <span>Avg Latency</span>
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="text-xl font-extrabold text-white font-mono">
            {metrics.avgLatencyMs}ms
          </div>
          <p className="text-[10px] text-emerald-400 font-mono">Sub-50ms SLA met</p>
        </div>

        <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <span>Token Volume</span>
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-xl font-extrabold text-white font-mono">
            {(metrics.totalTokensUsed / 1000000).toFixed(2)}M
          </div>
          <p className="text-[10px] text-slate-500 font-mono">tokens processed</p>
        </div>

        <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <span>Est. Cost</span>
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-xl font-extrabold text-emerald-400 font-mono">
            ${metrics.costEstimateUsd.toFixed(2)}
          </div>
          <p className="text-[10px] text-slate-500 font-mono">Gemini 3.7 Flash Tier</p>
        </div>
      </div>

      {/* Latency Distribution Breakdown */}
      <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/90 space-y-3">
        <h5 className="text-xs font-bold text-slate-200">Execution Breakdown by Tier</h5>
        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Fast LLM Inference (Gemini 3.7)</span>
              <span className="text-slate-200">18ms (65%)</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="w-[65%] h-full bg-blue-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>MCP Tool Execution & IPC</span>
              <span className="text-slate-200">12ms (25%)</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="w-[25%] h-full bg-indigo-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Vector Knowledge Retrieval</span>
              <span className="text-slate-200">6ms (10%)</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="w-[10%] h-full bg-emerald-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Health & Uptime Status */}
      <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/90 space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-200 flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-blue-400" />
            Cluster Health Score
          </span>
          <span className="font-mono text-emerald-400 font-bold">99.98%</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
          Error Rate: <span className="text-emerald-400">0.08%</span> • All 12 worker nodes responding with zero dropped sockets.
        </p>
      </div>
    </div>
  );
};
