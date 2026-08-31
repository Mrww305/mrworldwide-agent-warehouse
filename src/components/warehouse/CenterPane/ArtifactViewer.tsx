import React, { useState } from 'react';
import { Artifact } from '../../../types';
import {
  Code,
  Eye,
  Table as TableIcon,
  FileText,
  Copy,
  Check,
  Download,
  ExternalLink,
  Shield,
  Layers,
  Sparkles
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ArtifactViewerProps {
  artifacts: Artifact[];
  selectedArtifactId?: string;
}

export const ArtifactViewer: React.FC<ArtifactViewerProps> = ({
  artifacts,
  selectedArtifactId
}) => {
  const [activeArtifactId, setActiveArtifactId] = useState<string>(
    selectedArtifactId || artifacts[0]?.id || ''
  );
  const [activeViewMode, setActiveViewMode] = useState<'preview' | 'code' | 'table'>('preview');
  const [copied, setCopied] = useState(false);

  const activeArtifact = artifacts.find(a => a.id === activeArtifactId) || artifacts[0];

  if (!activeArtifact) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs p-6 space-y-3">
        <Layers className="w-8 h-8 text-slate-600" />
        <p>No generated deliverables in current session context.</p>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(activeArtifact.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([activeArtifact.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeArtifact.title.toLowerCase().replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/40">
      {/* Top Deliverables Tabs */}
      <div className="p-3 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
          {artifacts.map((art) => {
            const isSelected = art.id === activeArtifact.id;
            return (
              <button
                key={art.id}
                onClick={() => setActiveArtifactId(art.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {art.type === 'preview_html' ? (
                  <Eye className="w-3.5 h-3.5 text-blue-300" />
                ) : art.type === 'table' ? (
                  <TableIcon className="w-3.5 h-3.5 text-amber-300" />
                ) : (
                  <Code className="w-3.5 h-3.5 text-emerald-300" />
                )}
                <span>{art.title}</span>
                <span className="text-[10px] opacity-70 font-mono">v{art.version}</span>
              </button>
            );
          })}
        </div>

        {/* View Mode & Actions */}
        <div className="flex items-center gap-2">
          {activeArtifact.type === 'preview_html' && (
            <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center text-xs">
              <button
                onClick={() => setActiveViewMode('preview')}
                className={`px-2.5 py-1 rounded-lg font-medium transition flex items-center gap-1 ${
                  activeViewMode === 'preview' ? 'bg-slate-800 text-white' : 'text-slate-400'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>Live Sandbox</span>
              </button>
              <button
                onClick={() => setActiveViewMode('code')}
                className={`px-2.5 py-1 rounded-lg font-medium transition flex items-center gap-1 ${
                  activeViewMode === 'code' ? 'bg-slate-800 text-white' : 'text-slate-400'
                }`}
              >
                <Code className="w-3 h-3" />
                <span>Source</span>
              </button>
            </div>
          )}

          <button
            onClick={handleCopy}
            className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 transition"
            title="Copy Deliverable"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            onClick={handleDownload}
            className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 transition"
            title="Download Asset"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Artifact Metadata Banner */}
      <div className="px-4 py-2 bg-slate-900/40 border-b border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px]">Sandboxed Environment Active • Zero Host Access</span>
        </div>
        <span className="text-[11px] font-mono text-slate-500">Agent: {activeArtifact.agentId}</span>
      </div>

      {/* Main View Area */}
      <div className="flex-1 overflow-auto p-4">
        {activeArtifact.type === 'preview_html' && activeViewMode === 'preview' ? (
          <div className="w-full h-full min-h-[400px] bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
            <iframe
              srcDoc={activeArtifact.content}
              title={activeArtifact.title}
              sandbox="allow-scripts"
              className="w-full h-full border-none min-h-[450px]"
            />
          </div>
        ) : activeArtifact.type === 'table' ? (
          <div className="p-6 bg-slate-900/80 rounded-2xl border border-slate-800 overflow-x-auto prose prose-invert max-w-none text-xs sm:text-sm">
            <ReactMarkdown>{activeArtifact.content}</ReactMarkdown>
          </div>
        ) : (
          <div className="h-full bg-slate-950 rounded-2xl border border-slate-800 p-4 font-mono text-xs text-slate-200 overflow-auto">
            <pre className="text-emerald-400 leading-relaxed">{activeArtifact.content}</pre>
          </div>
        )}
      </div>
    </div>
  );
};
