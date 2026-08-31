import React, { useState } from 'react';
import { Agent } from '../../../types';
import { Sliders, Save, RefreshCw, Shield, Zap, Sparkles, Lock } from 'lucide-react';

interface ParameterTuningDrawerProps {
  agent: Agent;
  onSaveParameters: (agentId: string, params: { temperature: number; topP: number; systemPrompt: string }) => void;
}

export const ParameterTuningDrawer: React.FC<ParameterTuningDrawerProps> = ({
  agent,
  onSaveParameters
}) => {
  const [temperature, setTemperature] = useState(agent.temperature);
  const [topP, setTopP] = useState(agent.topP);
  const [systemPrompt, setSystemPrompt] = useState(agent.systemPrompt);
  const [thinkingBudget, setThinkingBudget] = useState<'low' | 'medium' | 'high'>('low');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSaveParameters(agent.id, { temperature, topP, systemPrompt });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col h-full space-y-4 overflow-y-auto pr-0.5 text-xs">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-purple-400" />
          <h4 className="font-bold text-slate-200">Cognitive Tuning & Guardrails</h4>
        </div>
        <span className="text-[10px] font-mono text-purple-300 bg-purple-950 px-2 py-0.5 rounded-full border border-purple-800">
          {agent.name}
        </span>
      </div>

      {/* Temperature Slider */}
      <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <label className="font-bold text-slate-200">Sampling Temperature</label>
          <span className="font-mono text-blue-400 font-bold">{temperature.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full accent-blue-500 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-500 font-mono">
          <span>0.0 (Deterministic / Code)</span>
          <span>1.0 (Creative / Brainstorm)</span>
        </div>
      </div>

      {/* Top-P Slider */}
      <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <label className="font-bold text-slate-200">Nucleus Top-P</label>
          <span className="font-mono text-indigo-400 font-bold">{topP.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0.1"
          max="1"
          step="0.05"
          value={topP}
          onChange={(e) => setTopP(parseFloat(e.target.value))}
          className="w-full accent-indigo-500 cursor-pointer"
        />
      </div>

      {/* Thinking Config */}
      <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-2">
        <label className="font-bold text-slate-200 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Gemini Thinking Budget
        </label>
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          {(['low', 'medium', 'high'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setThinkingBudget(lvl)}
              className={`py-1.5 rounded-xl font-mono text-[11px] font-semibold capitalize transition ${
                thinkingBudget === lvl
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* System Prompt Customizer */}
      <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-2">
        <label className="font-bold text-slate-200">System Instruction Prompt</label>
        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          rows={4}
          className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl font-mono text-[11px] text-slate-200 resize-none focus:outline-none focus:border-purple-500 leading-relaxed"
        />
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-purple-900/30 transition text-xs"
      >
        <Save className="w-4 h-4" />
        <span>{saved ? 'Parameters Saved!' : 'Apply Parameters'}</span>
      </button>
    </div>
  );
};
