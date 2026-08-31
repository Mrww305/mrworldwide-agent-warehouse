import React, { useState } from 'react';
import { KnowledgeItem } from '../../../types';
import { Database, FileText, Cpu, Search, Plus, RefreshCw, Layers, CheckCircle2, Shield } from 'lucide-react';

interface KnowledgeBaseProps {
  items: KnowledgeItem[];
  onAddItem: (item: Partial<KnowledgeItem>) => void;
}

export const KnowledgeBase: React.FC<KnowledgeBaseProps> = ({
  items,
  onAddItem
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState<'vector_db' | 'document' | 'memory_partition' | 'context_doc'>('vector_db');

  const filtered = items.filter(k =>
    k.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    k.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddItem({
      name: newTitle,
      type: newCategory,
      content: newContent || 'Indexed operational document for agent context routing.',
      size: `${(Math.random() * 8 + 2).toFixed(1)} MB`,
      agentBindings: ['assistant', 'agency-fullstack-dev'],
      lastSync: 'Just now',
      vectorEmbeddingsCount: Math.floor(Math.random() * 10000) + 2000,
      status: 'ready'
    });

    setNewTitle('');
    setNewContent('');
    setIsAdding(false);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'vector_db':
        return <Database className="w-4 h-4 text-emerald-400" />;
      case 'memory_partition':
        return <Cpu className="w-4 h-4 text-purple-400" />;
      case 'document':
      default:
        return <FileText className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Search & Add */}
      <div className="flex items-center gap-1.5">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search vector partitions & docs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="p-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white shadow-md transition"
          title="Add Knowledge Source"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Add Form Accordion */}
      {isAdding && (
        <form onSubmit={handleCreate} className="p-3 bg-slate-950 border border-purple-500/40 rounded-2xl space-y-2.5 animate-in fade-in">
          <div className="text-xs font-bold text-purple-300 flex items-center justify-between">
            <span>Index New Context Partition</span>
            <button type="button" onClick={() => setIsAdding(false)} className="text-slate-500 hover:text-slate-300">✕</button>
          </div>
          <input
            type="text"
            placeholder="Source Document / Knowledge Name"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500"
            required
          />
          <textarea
            placeholder="Raw text content or context payload..."
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            rows={2}
            className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-none"
          />
          <div className="flex items-center justify-between">
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as any)}
              className="bg-slate-900 border border-slate-800 text-[11px] text-slate-300 rounded-lg px-2 py-1 focus:outline-none"
            >
              <option value="vector_db">Vector Database</option>
              <option value="memory_partition">Memory Partition</option>
              <option value="document">Context Document</option>
            </select>
            <button
              type="submit"
              className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold transition"
            >
              Index & Bind
            </button>
          </div>
        </form>
      )}

      {/* Items list */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-0.5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="p-3 bg-slate-900/60 border border-slate-800/90 rounded-2xl space-y-2 hover:border-slate-700 transition"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-slate-800 border border-slate-700/60">
                  {getTypeIcon(item.type)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100 line-clamp-1">{item.name}</h4>
                  <span className="text-[10px] text-slate-400 font-mono capitalize">
                    {item.type.replace('_', ' ')} • {item.size}
                  </span>
                </div>
              </div>
              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-1.5 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5" />
                {item.vectorEmbeddingsCount.toLocaleString()} vecs
              </span>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">{item.content}</p>

            <div className="pt-2 border-t border-slate-800/70 flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span className="text-indigo-400">
                {item.agentBindings.length} bound agents
              </span>
              <span>Synced {item.lastSync}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
