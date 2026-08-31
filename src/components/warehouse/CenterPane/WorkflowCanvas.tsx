import React, { useState } from 'react';
import { WorkflowPipeline, WorkflowNode, Agent } from '../../../types';
import {
  GitFork,
  Play,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  ArrowRight,
  Bot,
  Zap,
  Activity,
  Layers,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface WorkflowCanvasProps {
  pipelines: WorkflowPipeline[];
  agents: Agent[];
  onRunPipeline: (pipelineId: string) => Promise<void>;
}

export const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({
  pipelines,
  agents,
  onRunPipeline
}) => {
  const [selectedPipelineId, setSelectedPipelineId] = useState<string>(pipelines[0]?.id || '');
  const [isRunning, setIsRunning] = useState(false);
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(-1);
  const [inspectedNode, setInspectedNode] = useState<WorkflowNode | null>(null);

  const activePipeline = pipelines.find(p => p.id === selectedPipelineId) || pipelines[0];

  const getAgentById = (id: string) => agents.find(a => a.id === id);

  const handleExecute = async () => {
    if (!activePipeline || isRunning) return;
    setIsRunning(true);
    setActiveNodeIndex(0);

    for (let i = 0; i < activePipeline.nodes.length; i++) {
      setActiveNodeIndex(i);
      await new Promise(r => setTimeout(r, 600));
    }

    try {
      await onRunPipeline(activePipeline.id);
    } finally {
      setIsRunning(false);
      setActiveNodeIndex(-1);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/40">
      {/* Canvas Top Bar */}
      <div className="p-3.5 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
            <GitFork className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-white tracking-tight">{activePipeline.name}</h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                {activePipeline.category}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">{activePipeline.description}</p>
          </div>
        </div>

        {/* Pipeline Selector & Run Action */}
        <div className="flex items-center gap-2">
          <select
            value={selectedPipelineId}
            onChange={(e) => setSelectedPipelineId(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-xl px-3 py-1.5 focus:outline-none focus:border-purple-500"
          >
            {pipelines.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <button
            onClick={handleExecute}
            disabled={isRunning}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shadow-lg ${
              isRunning
                ? 'bg-amber-600 text-white animate-pulse'
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-purple-900/30'
            }`}
          >
            {isRunning ? (
              <>
                <Activity className="w-3.5 h-3.5 animate-spin" />
                <span>Orchestrating...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run Pipeline</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Visual Canvas Nodes Stream */}
      <div className="flex-1 overflow-x-auto overflow-y-auto p-6 flex flex-col md:flex-row items-center md:items-stretch justify-start gap-4">
        {activePipeline.nodes.map((node, index) => {
          const agent = getAgentById(node.agentId);
          const isNodeActive = isRunning && activeNodeIndex === index;
          const isCompleted = !isRunning && (node.status === 'completed' || activeNodeIndex > index);
          const isInspected = inspectedNode?.id === node.id;

          return (
            <React.Fragment key={node.id}>
              <div
                onClick={() => setInspectedNode(node)}
                className={`w-72 flex-shrink-0 bg-slate-900 border rounded-2xl p-4 flex flex-col justify-between cursor-pointer transition-all shadow-xl relative ${
                  isInspected
                    ? 'border-purple-500 ring-2 ring-purple-500/40 bg-slate-850'
                    : isNodeActive
                    ? 'border-amber-500 ring-2 ring-amber-500/40 bg-slate-850 animate-pulse'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Step badge */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-purple-400 font-mono font-bold text-[10px] flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-200">{node.title}</span>
                  </div>
                  <div>
                    {isNodeActive ? (
                      <span className="text-[10px] font-mono text-amber-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
                        Running
                      </span>
                    ) : isCompleted ? (
                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Done
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-500">Idle</span>
                    )}
                  </div>
                </div>

                {/* Agent Assigned */}
                <div className="py-3 space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-slate-950 rounded-xl border border-slate-800/80">
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                      style={{ background: agent?.gradientBg }}
                    >
                      {agent?.name.charAt(0) || 'A'}
                    </div>
                    <div className="truncate">
                      <div className="text-xs font-bold text-slate-200 truncate">{agent?.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono truncate">{agent?.role}</div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {node.instruction}
                  </p>
                </div>

                {/* Data Handoff Output preview */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Latency: {node.latencyMs || 120}ms</span>
                  <span className="text-purple-400 hover:text-purple-300 flex items-center gap-0.5">
                    Handoff Data <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Arrow Connector */}
              {index < activePipeline.nodes.length - 1 && (
                <div className="flex items-center justify-center py-2 md:py-0">
                  <div className="p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-500">
                    <ArrowRight className="w-4 h-4 text-purple-400" />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Bottom Node Inspector Drawer if selected */}
      {inspectedNode && (
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
          <div className="space-y-1">
            <div className="font-bold text-white flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Data-Handoff Node Output: {inspectedNode.title}</span>
            </div>
            <p className="text-slate-400 text-xs font-mono">
              {inspectedNode.outputData || 'Awaiting execution run to serialize node output payload.'}
            </p>
          </div>
          <button
            onClick={() => setInspectedNode(null)}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs"
          >
            Close Inspector
          </button>
        </div>
      )}
    </div>
  );
};
