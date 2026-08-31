import React, { useState } from 'react';
import { Database, Plus, Check, RefreshCw, Key, Lock, Edit3, Trash2 } from 'lucide-react';

interface SharedStateManagerProps {
  stateMap: Record<string, any>;
  onUpdateState: (key: string, value: any) => Promise<void>;
}

export const SharedStateManager: React.FC<SharedStateManagerProps> = ({
  stateMap,
  onUpdateState
}) => {
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValueText, setEditValueText] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim()) return;

    let parsedVal = newValue;
    try {
      parsedVal = JSON.parse(newValue);
    } catch {
      parsedVal = newValue;
    }

    await onUpdateState(newKey, parsedVal);
    setNewKey('');
    setNewValue('');
    setIsAdding(false);
  };

  const handleSaveEdit = async (k: string) => {
    let parsedVal = editValueText;
    try {
      parsedVal = JSON.parse(editValueText);
    } catch {
      parsedVal = editValueText;
    }
    await onUpdateState(k, parsedVal);
    setEditingKey(null);
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/40">
      {/* Header */}
      <div className="p-3.5 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-white tracking-tight">Shared State Manager</h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                Live Memory Layer
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Centralized data layer enabling concurrent agents to read/write state with conflict resolution.</p>
          </div>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shadow-lg shadow-teal-900/30"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Set Key-Value</span>
        </button>
      </div>

      {/* Add Form */}
      {isAdding && (
        <form onSubmit={handleAdd} className="p-4 bg-slate-950 border-b border-slate-800 space-y-3 animate-in fade-in">
          <div className="flex items-center justify-between text-xs font-bold text-teal-300">
            <span>Define New Shared State Parameter</span>
            <button type="button" onClick={() => setIsAdding(false)} className="text-slate-500 hover:text-slate-300">✕</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="e.g. warehouse.active_contract"
              value={newKey}
              onChange={(e) => setNewKey(e.target.value)}
              className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500"
              required
            />
            <input
              type="text"
              placeholder="Value (string, number, or JSON object)"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500"
              required
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-1.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold"
            >
              Commit to State Graph
            </button>
          </div>
        </form>
      )}

      {/* State Key-Value Table */}
      <div className="flex-1 overflow-auto p-4">
        <div className="border border-slate-800 rounded-2xl bg-slate-900/60 overflow-hidden shadow-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-mono">
                <th className="p-3.5">Namespace / State Key</th>
                <th className="p-3.5">Runtime Value</th>
                <th className="p-3.5 text-right">Lock / Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 font-mono">
              {Object.entries(stateMap).map(([k, v]) => {
                const isEditing = editingKey === k;
                return (
                  <tr key={k} className="hover:bg-slate-850/60 transition">
                    <td className="p-3.5 text-teal-400 font-bold flex items-center gap-2">
                      <Key className="w-3.5 h-3.5 text-slate-500" />
                      <span>{k}</span>
                    </td>
                    <td className="p-3.5 text-slate-200">
                      {isEditing ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editValueText}
                            onChange={(e) => setEditValueText(e.target.value)}
                            className="px-2 py-1 bg-slate-950 border border-teal-500 rounded text-xs text-white"
                          />
                          <button
                            onClick={() => handleSaveEdit(k)}
                            className="p-1 bg-teal-600 text-white rounded hover:bg-teal-500"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-slate-300">
                          {typeof v === 'object' ? JSON.stringify(v) : String(v)}
                        </span>
                      )}
                    </td>
                    <td className="p-3.5 text-right">
                      <div className="flex items-center justify-end gap-2 text-slate-400">
                        <span title="Distributed Lock Available">
                          <Lock className="w-3.5 h-3.5 text-slate-600" />
                        </span>
                        <button
                          onClick={() => {
                            setEditingKey(k);
                            setEditValueText(typeof v === 'object' ? JSON.stringify(v) : String(v));
                          }}
                          className="hover:text-white p-1 hover:bg-slate-800 rounded transition"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
