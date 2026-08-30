import React, { useRef, useEffect } from 'react';
import { Agent, ChatMessage } from '../types';
import { AgentIcon } from './AgentIcon';
import { ChatMessageItem } from './ChatMessageItem';
import {
  ArrowLeft,
  Send,
  Sparkles,
  RotateCcw,
  Download,
  Lock,
  PlusCircle,
  Loader2,
  ChevronDown
} from 'lucide-react';

interface AgentWorkspaceProps {
  agent: Agent;
  allAgents: Agent[];
  messages: ChatMessage[];
  inputValue: string;
  isLoading: boolean;
  onInputChange: (value: string) => void;
  onSendMessage: (text?: string) => void;
  onBack: () => void;
  onSelectAgent: (id: string) => void;
  onClearChat: () => void;
}

export const AgentWorkspace: React.FC<AgentWorkspaceProps> = ({
  agent,
  allAgents,
  messages,
  inputValue,
  isLoading,
  onInputChange,
  onSendMessage,
  onBack,
  onSelectAgent,
  onClearChat,
}) => {
  const chatRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [showAgentMenu, setShowAgentMenu] = React.useState(false);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (inputValue.trim() && !isLoading) {
        onSendMessage();
      }
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    onSendMessage(suggestion);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleExportChat = () => {
    const transcript = messages
      .map(
        (m) =>
          `[${m.timestamp}] ${m.isUser ? 'User' : agent.name}:\n${m.text}\n`
      )
      .join('\n---\n\n');

    const blob = new Blob([transcript], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${agent.id}-conversation-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full animate-fade-in">
      {/* Workspace Header */}
      <div className="flex items-center gap-3 pb-3.5 mb-3 border-b border-slate-100 shrink-0">
        <button
          id="back-to-agents-btn"
          onClick={onBack}
          className="w-9 h-9 rounded-xl bg-blue-50/80 hover:bg-blue-100 text-blue-600 flex items-center justify-center transition-colors shrink-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
          title="Back to all agents"
          aria-label="Back to all agents"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="relative">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs"
            style={{ background: agent.gradientBg }}
          >
            <AgentIcon name={agent.icon} className="w-5 h-5 text-white" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h2 className="text-[16px] font-bold text-slate-900 truncate tracking-tight">
              {agent.name}
            </h2>
            <div className="relative">
              <button
                onClick={() => setShowAgentMenu(!showAgentMenu)}
                className="text-slate-400 hover:text-slate-700 p-0.5 rounded-sm transition-colors"
                title="Switch Agent"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {showAgentMenu && (
                <div className="absolute left-0 top-full mt-1.5 w-56 bg-white rounded-xl shadow-xl border border-slate-100 p-1.5 z-30 animate-in fade-in zoom-in-95">
                  <div className="px-2 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Switch Agent
                  </div>
                  {allAgents.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => {
                        onSelectAgent(a.id);
                        setShowAgentMenu(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-left text-xs transition-colors ${
                        a.id === agent.id
                          ? 'bg-blue-50 text-blue-700 font-semibold'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div
                        className="w-5 h-5 rounded-md flex items-center justify-center text-white text-[10px]"
                        style={{ background: a.gradientBg }}
                      >
                        <AgentIcon name={a.icon} className="w-3 h-3" />
                      </div>
                      <span className="truncate">{a.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <p className="text-[11.5px] text-slate-500 truncate mt-0.5">
            {agent.tagline || agent.desc.split('—')[0].trim()}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60 mr-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Active
          </div>

          <button
            onClick={handleExportChat}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
            title="Export conversation"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onClearChat}
            className="w-8 h-8 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 flex items-center justify-center transition-colors"
            title="Reset conversation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Chat Messages List */}
      <div
        ref={chatRef}
        className="flex-1 overflow-y-auto pr-1 bg-slate-50/70 rounded-2xl p-3 border border-slate-100/80 mb-3 scroll-smooth"
      >
        {messages.map((msg) => (
          <ChatMessageItem
            key={msg.id}
            message={msg}
            agentIcon={agent.icon}
            agentColor={agent.gradientBg}
          />
        ))}

        {isLoading && (
          <div className="flex gap-2.5 items-center mb-4 text-slate-500 animate-pulse">
            <div
              className="w-7 h-7 rounded-lg text-white flex items-center justify-center shrink-0"
              style={{ background: agent.gradientBg }}
            >
              <AgentIcon name={agent.icon} className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="bg-white border border-slate-200/80 px-4 py-2.5 rounded-2xl rounded-tl-xs flex items-center gap-2 text-xs text-slate-600 shadow-xs">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
              <span>{agent.name} is thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Suggestion Chips */}
      <div className="mb-3 shrink-0">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 mb-1.5">
          <Sparkles className="w-3 h-3 text-blue-500" />
          <span>Quick actions</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {agent.suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => handleSuggestionClick(suggestion)}
              disabled={isLoading}
              className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/90 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-[11.5px] font-medium transition-all duration-150 border border-slate-200/60 hover:border-blue-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PlusCircle className="w-3 h-3 text-slate-400 group-hover:text-blue-500 transition-colors" />
              <span>{suggestion}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <div className="relative flex items-center bg-white border border-slate-200 rounded-2xl shadow-xs focus-within:border-blue-500 focus-within:ring-3 focus-within:ring-blue-500/15 transition-all p-1.5 pl-3.5 shrink-0">
        <input
          ref={inputRef}
          type="text"
          id="chat-message-input"
          placeholder={`Ask ${agent.name}...`}
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          className="flex-1 bg-transparent text-[13.5px] text-slate-900 placeholder:text-slate-400 outline-hidden min-w-0 pr-2"
        />

        <button
          id="chat-send-btn"
          onClick={() => onSendMessage()}
          disabled={!inputValue.trim() || isLoading}
          className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white flex items-center justify-center transition-all disabled:opacity-40 disabled:hover:bg-blue-600 disabled:cursor-not-allowed shrink-0 shadow-xs"
          title="Send message"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin text-white" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </button>
      </div>

      <div className="flex items-center justify-center gap-1.5 mt-2.5 text-[10.5px] text-slate-400">
        <Lock className="w-3 h-3" />
        <span>End-to-end encrypted · Worldwide Intelligence</span>
      </div>
    </div>
  );
};
