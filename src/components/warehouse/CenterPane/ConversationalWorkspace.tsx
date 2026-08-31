import React, { useState, useRef, useEffect } from 'react';
import { Agent, ChatMessage, Artifact } from '../../../types';
import {
  Bot,
  User,
  Sparkles,
  Copy,
  Check,
  Volume2,
  ChevronDown,
  ChevronRight,
  Terminal,
  Layers,
  Wrench,
  FileCode,
  Share2,
  Zap,
  Users
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ConversationalWorkspaceProps {
  agent: Agent;
  allAgents: Agent[];
  messages: ChatMessage[];
  isStreaming: boolean;
  activeRouting: 'direct' | 'ensemble_broadcast';
  onToggleRouting: (type: 'direct' | 'ensemble_broadcast') => void;
  onSelectArtifact: (artId: string) => void;
  onSendSuggestion: (text: string) => void;
}

export const ConversationalWorkspace: React.FC<ConversationalWorkspaceProps> = ({
  agent,
  allAgents,
  messages,
  isStreaming,
  activeRouting,
  onToggleRouting,
  onSelectArtifact,
  onSendSuggestion
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedThoughts, setExpandedThoughts] = useState<Record<string, boolean>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.slice(0, 300));
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleThoughts = (id: string) => {
    setExpandedThoughts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/40 relative">
      {/* Workspace Header / Agent Routing Banner */}
      <div className="p-3.5 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-2xl flex items-center justify-center text-white shadow-lg flex-shrink-0"
            style={{ background: agent.gradientBg }}
          >
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-white tracking-tight">{agent.name}</h3>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30">
                {agent.model}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">{agent.role}</p>
          </div>
        </div>

        {/* Routing Mode Toggle */}
        <div className="flex items-center gap-2">
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center gap-1 text-xs">
            <button
              onClick={() => onToggleRouting('direct')}
              className={`px-3 py-1 rounded-lg font-semibold flex items-center gap-1.5 transition ${
                activeRouting === 'direct'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Direct Routing</span>
            </button>
            <button
              onClick={() => onToggleRouting('ensemble_broadcast')}
              className={`px-3 py-1 rounded-lg font-semibold flex items-center gap-1.5 transition ${
                activeRouting === 'ensemble_broadcast'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Ensemble Broadcast</span>
            </button>
          </div>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto space-y-5 p-6 animate-in fade-in">
            <div
              className="w-16 h-16 rounded-3xl flex items-center justify-center text-white shadow-2xl"
              style={{ background: agent.gradientBg }}
            >
              <Bot className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xl font-extrabold text-white tracking-tight">{agent.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{agent.desc}</p>
            </div>

            {/* Quick Suggestions */}
            <div className="w-full space-y-2 pt-2 text-left">
              <span className="text-[11px] font-mono uppercase text-slate-500 font-semibold tracking-wider">
                Operational Directives:
              </span>
              <div className="grid grid-cols-1 gap-2">
                {agent.suggestions.map((sug, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSendSuggestion(sug)}
                    className="p-3 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl text-xs text-slate-200 hover:text-white transition flex items-center justify-between group text-left"
                  >
                    <span>{sug}</span>
                    <Zap className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 transition flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isCopied = copiedId === msg.id;
            const hasThoughts = msg.thoughts && msg.thoughts.length > 0;
            const isThoughtsOpen = expandedThoughts[msg.id];

            return (
              <div
                key={msg.id}
                className={`flex gap-3.5 ${msg.isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!msg.isUser && (
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md flex-shrink-0 mt-0.5"
                    style={{ background: agent.gradientBg }}
                  >
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-2xl w-full rounded-2xl p-4 space-y-3 shadow-lg ${
                    msg.isUser
                      ? 'bg-blue-600 text-white rounded-br-none ml-12'
                      : 'bg-slate-900 border border-slate-800/90 text-slate-100 rounded-bl-none mr-12'
                  }`}
                >
                  {/* Sender Header */}
                  <div className="flex items-center justify-between text-xs pb-1 border-b border-white/10">
                    <span className="font-bold flex items-center gap-1.5">
                      {msg.isUser ? 'User Operative' : agent.name}
                      {!msg.isUser && msg.routingType === 'ensemble_broadcast' && (
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                          Ensemble
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] opacity-70 font-mono">{msg.timestamp}</span>
                  </div>

                  {/* Chain-of-Thought Accordion */}
                  {hasThoughts && (
                    <div className="bg-slate-950/80 rounded-xl border border-slate-800 overflow-hidden">
                      <button
                        onClick={() => toggleThoughts(msg.id)}
                        className="w-full px-3 py-2 flex items-center justify-between text-xs font-mono text-indigo-300 hover:bg-slate-900 transition"
                      >
                        <span className="flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Chain-of-Thought Reasoning ({msg.thoughts?.length} steps)</span>
                        </span>
                        {isThoughtsOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                      </button>
                      {isThoughtsOpen && (
                        <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-slate-800/80 text-[11px] font-mono text-slate-400 bg-slate-950">
                          {msg.thoughts?.map((t, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <span className="text-indigo-400 font-bold">{idx + 1}.</span>
                              <p className="leading-relaxed">{t}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Tool Call Pills */}
                  {msg.toolCalls && msg.toolCalls.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {msg.toolCalls.map((tc) => (
                        <div
                          key={tc.id}
                          className="flex items-center gap-1 text-[11px] font-mono bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-slate-300"
                        >
                          <Wrench className="w-3 h-3 text-blue-400" />
                          <span>{tc.toolName}</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Markdown Content */}
                  <div className="prose prose-invert prose-sm max-w-none text-xs sm:text-sm leading-relaxed">
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>

                  {/* Action Bar */}
                  {!msg.isUser && (
                    <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs text-slate-400">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleCopy(msg.id, msg.text)}
                          className="flex items-center gap-1 hover:text-white transition p-1 hover:bg-slate-800 rounded"
                          title="Copy message"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span className="text-[11px]">Copy</span>
                        </button>
                        <button
                          onClick={() => handleSpeak(msg.text)}
                          className="flex items-center gap-1 hover:text-white transition p-1 hover:bg-slate-800 rounded"
                          title="Voice readout"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-blue-400" />
                          <span className="text-[11px]">Speak</span>
                        </button>
                      </div>

                      <span className="text-[10px] font-mono text-slate-500">
                        Zero Latency Pipeline
                      </span>
                    </div>
                  )}
                </div>

                {msg.isUser && (
                  <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md flex-shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })
        )}

        {isStreaming && (
          <div className="flex items-center gap-3 p-4 bg-slate-900/60 border border-slate-800 rounded-2xl max-w-md animate-pulse">
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center text-white shadow"
              style={{ background: agent.gradientBg }}
            >
              <Bot className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <span>{agent.name} is processing...</span>
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">Synthesizing tokens & evaluating MCP registry</p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};
