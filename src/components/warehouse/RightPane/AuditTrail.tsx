import React from 'react';
import { AuditTrailItem } from '../../../types';
import { ShieldCheck, CheckCircle2, AlertTriangle, UserCheck, Clock, FileText } from 'lucide-react';

interface AuditTrailProps {
  logs: AuditTrailItem[];
}

export const AuditTrail: React.FC<AuditTrailProps> = ({ logs }) => {
  return (
    <div className="flex flex-col h-full space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs font-bold text-slate-200">Immutable Governance Audit</h4>
        </div>
        <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
          {logs.length} Actions Recorded
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2.5 pr-0.5">
        {logs.map((item) => (
          <div
            key={item.id}
            className="bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3 space-y-2 hover:border-slate-700 transition text-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 font-bold text-slate-100">
                  <UserCheck className="w-3.5 h-3.5 text-blue-400" />
                  <span>{item.action}</span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  Actor: <span className="text-slate-200">{item.actor}</span>
                </div>
              </div>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/60 font-bold">
                {item.result}
              </span>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed font-mono bg-slate-900/60 p-2 rounded-xl border border-slate-800/60">
              {item.details}
            </p>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1">
              <span>Target: {item.target}</span>
              <span>{item.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
