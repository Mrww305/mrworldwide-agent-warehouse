import React, { useState } from 'react';
import { Agent } from '../../../types';
import {
  BrainCircuit,
  Sparkles,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Clock,
  Layers,
  AlertCircle,
  Activity,
  Terminal
} from 'lucide-react';

interface ThoughtItem {
  id: string;
  step: number;
  agentId: string;
  phase: 'Planning' | 'Tool Evaluation' | 'Knowledge Retrieval' | 'Self-Correction' | 'Synthesis';
  thought: string;
  actionTaken?: string;
  status: 'completed' | 'in-progress';
  timestamp: string;
  latencyMs: number;
}

interface ChainOfThoughtStreamProps {
  agent: Agent;
  isStreaming: boolean;
  externalThoughts?: string[];
}

export const ChainOfThoughtStream: React.FC<ChainOfThoughtStreamProps> = ({
  agent,
  isStreaming,
  externalThoughts = []
}) => {
  const [expandedPhases, setExpandedPhases] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true
  });

  const defaultThoughts: ThoughtItem[] = [
    {
      id: 'cot-1',
      step: 1,
      agentId: agent.id,
      phase: 'Knowledge Retrieval',
      thought: `Queried long-term memory partition [${agent.memoryPartitionId}]. Retrieved recent contextual embeddings and conversation history.`,
      actionTaken: 'Semantic Memory Scan (Score: 0.96)',
      status: 'completed',
      timestamp: '04:02:15',
      latencyMs: 14
    },
    {
      id: 'cot-2',
      step: 2,
      agentId: agent.id,
      phase: 'Tool Evaluation',
      thought: `Evaluating permission boundaries across ${agent.toolsAllowed.length} bound tools. Verified zero high-blast radius violation.`,
      actionTaken: 'RBAC Policy Check Passed',
      status: 'completed',
      timestamp: '04:02:16',
      latencyMs: 19
    },
    {
      id: 'cot-3',
      step: 3,
      agentId: agent.id,
      phase: 'Planning',
      thought: 'Deconstructing problem into sub-tasks with strict type guarantees, error recovery boundaries, and structured deliverables.',
      actionTaken: 'Constructed Step-by-Step Execution Plan',
      status: 'completed',
      timestamp: '04:02:17',
      latencyMs: 24
    }
  ];

  const togglePhase = (step: number) => {
    setExpandedPhases(prev => ({ ...prev, [step]: !prev[step] }));
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-indigo-400" />
          <h4 className="text-xs font-bold text-slate-200">Cognitive Reasoning Stream</h4>
        </div>
        <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded-full border border-indigo-800/60">
          Agent: {agent.name}
        </span>
      </div>

      {/* Streaming indicator */}
      {isStreaming && (
        <div className="p-2.5 bg-indigo-950/60 border border-indigo-800/60 rounded-xl flex items-center gap-2 text-xs text-indigo-200 animate-pulse">
          <Activity className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
          <span>Active Cognitive Reasoning Loop running...</span>
        </div>
      )}

      {/* Thought Nodes */}
      <div className="flex-1 overflow-y-auto space-y-2.5 pr-0.5">
        {defaultThoughts.map((t) => {
          const isOpen = expandedPhases[t.step];
          return (
            <div
              key={t.id}
              className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3 space-y-2 transition hover:border-slate-700"
            >
              <div
                onClick={() => togglePhase(t.step)}
                className="flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-indigo-950 border border-indigo-800 text-indigo-400 text-[10px] font-bold flex items-center justify-center font-mono">
                    {t.step}
                  </span>
                  <span className="text-xs font-bold text-slate-200">{t.phase}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                  <span>{t.latencyMs}ms</span>
                  {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                </div>
              </div>

              {isOpen && (
                <div className="space-y-2 pt-1 border-t border-slate-800/60 text-xs">
                  <p className="text-slate-300 leading-relaxed text-[11px] font-mono">{t.thought}</p>
                  {t.actionTaken && (
                    <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                      <span>{t.actionTaken}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* Dynamic thoughts from current message */}
        {externalThoughts.length > 0 && (
          <div className="bg-slate-950 border border-indigo-500/40 rounded-2xl p-3 space-y-2">
            <span className="text-[10px] font-mono uppercase text-indigo-400 font-bold">
              Current Session Insights
            </span>
            <div className="space-y-1.5 text-[11px] font-mono text-slate-300">
              {externalThoughts.map((ext, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold">•</span>
                  <p>{ext}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
