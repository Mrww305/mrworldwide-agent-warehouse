import React, { useState, useRef, useEffect } from 'react';
import { Agent } from '../../../types';
import {
  Send,
  Square,
  Mic,
  MicOff,
  Paperclip,
  Image as ImageIcon,
  Sparkles,
  Bot,
  Users,
  Search,
  Code,
  Database,
  Cpu,
  FolderOpen,
  X,
  Zap
} from 'lucide-react';

interface MultiModalTerminalProps {
  agents: Agent[];
  selectedAgentId: string;
  onSelectAgent: (id: string) => void;
  onSendMessage: (text: string, options: { routing: 'direct' | 'ensemble_broadcast'; toolsActive: string[]; attachment?: any }) => Promise<void>;
  isStreaming: boolean;
  onStopStreaming: () => void;
  activeRouting: 'direct' | 'ensemble_broadcast';
  onToggleRouting: (type: 'direct' | 'ensemble_broadcast') => void;
}

export const MultiModalTerminal: React.FC<MultiModalTerminalProps> = ({
  agents,
  selectedAgentId,
  onSelectAgent,
  onSendMessage,
  isStreaming,
  onStopStreaming,
  activeRouting,
  onToggleRouting
}) => {
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [activeTools, setActiveTools] = useState<string[]>(['web_search', 'memory']);
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; type: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  const selectedAgent = agents.find(a => a.id === selectedAgentId) || agents[0];

  const toolsList = [
    { id: 'web_search', label: 'Web Search', icon: <Search className="w-3 h-3" /> },
    { id: 'code_interpreter', label: 'Code Interpreter', icon: <Code className="w-3 h-3" /> },
    { id: 'memory', label: 'Knowledge Memory', icon: <Cpu className="w-3 h-3" /> },
    { id: 'database', label: 'Database MCP', icon: <Database className="w-3 h-3" /> }
  ];

  const toggleTool = (toolId: string) => {
    setActiveTools(prev =>
      prev.includes(toolId) ? prev.filter(t => t !== toolId) : [...prev, toolId]
    );
  };

  // Voice recording setup using Web Speech API
  const handleToggleVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser environment.');
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInputText(prev => (prev ? `${prev} ${transcript}` : transcript));
      };

      recognition.onerror = () => {
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
      recognitionRef.current = recognition;
      setIsRecording(true);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile({
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        type: file.type || 'file'
      });
    }
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() && !attachedFile) return;

    const textToSend = inputText;
    const attachment = attachedFile;

    setInputText('');
    setAttachedFile(null);

    await onSendMessage(textToSend, {
      routing: activeRouting,
      toolsActive: activeTools,
      attachment
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <footer className="p-3 sm:p-4 bg-slate-900 border-t border-slate-800/90 z-20">
      <div className="max-w-5xl mx-auto space-y-2.5">
        {/* Quick Toggles Bar: Agent Selector, Routing, Active Tool Chips */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            {/* Agent Selector Dropdown */}
            <div className="relative">
              <select
                value={selectedAgentId}
                onChange={(e) => onSelectAgent(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs font-bold text-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-blue-500 transition cursor-pointer"
              >
                {agents.map((ag) => (
                  <option key={ag.id} value={ag.id}>
                    {ag.name} ({ag.role})
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Routing Switch */}
            <button
              onClick={() => onToggleRouting(activeRouting === 'direct' ? 'ensemble_broadcast' : 'direct')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5 transition border ${
                activeRouting === 'ensemble_broadcast'
                  ? 'bg-indigo-950 border-indigo-600 text-indigo-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
              title="Toggle between single agent and multi-agent broadcast"
            >
              {activeRouting === 'ensemble_broadcast' ? <Users className="w-3.5 h-3.5 text-indigo-400" /> : <Bot className="w-3.5 h-3.5" />}
              <span>{activeRouting === 'ensemble_broadcast' ? 'Ensemble Mode' : 'Single Agent'}</span>
            </button>
          </div>

          {/* Quick Tool Toggles */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {toolsList.map((tool) => {
              const isActive = activeTools.includes(tool.id);
              return (
                <button
                  key={tool.id}
                  onClick={() => toggleTool(tool.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium flex items-center gap-1 transition ${
                    isActive
                      ? 'bg-blue-600/20 text-blue-300 border border-blue-500/40'
                      : 'bg-slate-950 text-slate-500 border border-slate-800 hover:text-slate-300'
                  }`}
                >
                  {tool.icon}
                  <span>{tool.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Attachment preview if exists */}
        {attachedFile && (
          <div className="p-2 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs text-slate-300 animate-in fade-in">
            <div className="flex items-center gap-2">
              <Paperclip className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-bold">{attachedFile.name}</span>
              <span className="text-[10px] text-slate-500 font-mono">({attachedFile.size})</span>
            </div>
            <button
              onClick={() => setAttachedFile(null)}
              className="text-slate-500 hover:text-slate-300 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Terminal Input Box */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 focus-within:border-blue-500/70 shadow-2xl p-2 flex items-end gap-2 transition">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-900 transition flex-shrink-0"
            title="Attach File or Context Document"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleToggleVoice}
            className={`p-2 rounded-xl transition flex-shrink-0 ${
              isRecording
                ? 'bg-red-600 text-white animate-pulse'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
            title={isRecording ? 'Listening... click to stop' : 'Voice Transcription'}
          >
            {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Instruct ${selectedAgent.name} (or type ⌘K to orchestrate)...`}
            rows={1}
            className="flex-1 bg-transparent text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none resize-none py-1.5 max-h-32 leading-relaxed"
          />

          {isStreaming ? (
            <button
              type="button"
              onClick={onStopStreaming}
              className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-xl shadow-lg transition flex-shrink-0"
              title="Stop Generation"
            >
              <Square className="w-4 h-4 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSubmit()}
              disabled={!inputText.trim() && !attachedFile}
              className="p-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:hover:bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-900/30 transition flex-shrink-0"
              title="Send Directive (Enter)"
            >
              <Send className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};
