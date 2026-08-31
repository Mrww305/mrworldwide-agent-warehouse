import React from 'react';
import { HITLApprovalRequest } from '../../../types';
import { ShieldAlert, AlertTriangle, CheckCircle2, XCircle, Terminal } from 'lucide-react';

interface ApprovalModalProps {
  request: HITLApprovalRequest | null;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onClose: () => void;
}

export const ApprovalModal: React.FC<ApprovalModalProps> = ({
  request,
  onApprove,
  onReject,
  onClose
}) => {
  if (!request) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-5 text-slate-100 relative">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white tracking-tight">Human-in-the-Loop Approval Required</h3>
                <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
                  {request.riskLevel} Risk
                </span>
              </div>
              <p className="text-xs text-slate-400">Agent {request.agentId} is requesting execution authorization.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 p-1.5 rounded-lg hover:bg-slate-800 transition"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <AlertTriangle className="w-4 h-4" />
              <span>Action: {request.title}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{request.details}</p>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-1.5">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                Payload Inspection:
              </span>
              <span className="text-[10px] text-slate-500">JSON Encoded</span>
            </div>
            <pre className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto max-h-40">
              {JSON.stringify(request.payload, null, 2)}
            </pre>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
          <div className="text-slate-400 text-[11px]">
            Governance Policy: <span className="text-amber-400 font-medium">Enterprise Zero-Trust Strict</span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onReject(request.id)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition"
            >
              <XCircle className="w-4 h-4 text-red-400" />
              Reject & Abort
            </button>
            <button
              onClick={() => onApprove(request.id)}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold shadow-lg shadow-emerald-900/30 transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              Approve Execution
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
