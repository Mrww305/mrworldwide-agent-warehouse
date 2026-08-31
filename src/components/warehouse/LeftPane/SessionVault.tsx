import React, { useState } from 'react';
import { Session } from '../../../types';
import { Archive, Plus, Search, MessageSquare, Clock, Folder, CheckCircle, Tag } from 'lucide-react';

interface SessionVaultProps {
  sessions: Session[];
  activeSessionId: string;
  onSelectSession: (id: string) => void;
  onNewSession: () => void;
}

export const SessionVault: React.FC<SessionVaultProps> = ({
  sessions,
  activeSessionId,
  onSelectSession,
  onNewSession
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'archived'>('all');

  const filteredSessions = sessions.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Search & Actions */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search sessions or projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>
          <button
            onClick={onNewSession}
            className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-md transition"
            title="New Session"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800/80 text-[11px]">
          {(['all', 'active', 'archived'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`py-1 rounded-lg font-medium transition text-center capitalize ${
                statusFilter === s
                  ? 'bg-slate-800 text-white font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Session Vault list */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-0.5">
        {filteredSessions.map((sess) => {
          const isSelected = activeSessionId === sess.id;
          return (
            <div
              key={sess.id}
              onClick={() => onSelectSession(sess.id)}
              className={`p-3 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                isSelected
                  ? 'bg-gradient-to-r from-indigo-950/60 to-slate-900 border-indigo-500 shadow-md ring-1 ring-indigo-500/50'
                  : 'bg-slate-900/60 border-slate-800/90 hover:bg-slate-800/50 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-slate-100 line-clamp-1">{sess.title}</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
                    <Folder className="w-3 h-3 text-indigo-400" />
                    <span>{sess.project}</span>
                  </div>
                </div>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono uppercase font-bold ${
                  sess.status === 'active'
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/60'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  {sess.status}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {sess.tags.map((t) => (
                  <span key={t} className="text-[9px] bg-slate-950 text-slate-400 px-1.5 py-0.5 rounded border border-slate-800">
                    #{t}
                  </span>
                ))}
              </div>

              {/* Footer info */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/70 text-[10px] text-slate-400 font-mono">
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3 h-3 text-slate-500" />
                  {sess.messageCount} exchanges
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-500" />
                  {sess.updatedAt}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
