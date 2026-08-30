import React from 'react';
import { Agent } from '../types';
import { AgentIcon } from './AgentIcon';
import { ChevronRight } from 'lucide-react';

interface AgentCardProps {
  agent: Agent;
  onClick: (id: string) => void;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent, onClick }) => {
  return (
    <div
      id={`agent-card-${agent.id}`}
      role="button"
      tabIndex={0}
      onClick={() => onClick(agent.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(agent.id);
        }
      }}
      className="group relative flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-500/80 hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-blue-500/40 text-left"
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105"
        style={{ background: agent.gradientBg }}
      >
        <AgentIcon name={agent.icon} className="w-6 h-6 text-white" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h3 className="font-semibold text-[15px] text-slate-900 tracking-tight truncate group-hover:text-blue-600 transition-colors">
            {agent.name}
          </h3>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60 shrink-0">
            {agent.badge}
          </span>
        </div>
        <p className="text-[12.5px] text-slate-500 leading-relaxed line-clamp-2">
          {agent.desc}
        </p>
      </div>

      <div className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all shrink-0">
        <ChevronRight className="w-4 h-4" />
      </div>
    </div>
  );
};
