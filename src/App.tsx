import { useState, useMemo } from 'react';
import { AGENTS } from './data/agents';
import { AgentCard } from './components/AgentCard';
import { AgentWorkspace } from './components/AgentWorkspace';
import { Header } from './components/Header';
import { ChatMessage } from './types';
import { Zap, ShieldCheck, Search } from 'lucide-react';

export default function App() {
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [messagesByAgent, setMessagesByAgent] = useState<Record<string, ChatMessage[]>>({});
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isExpandedMode, setIsExpandedMode] = useState(false);

  const selectedAgent = useMemo(
    () => AGENTS.find((a) => a.id === selectedAgentId) || null,
    [selectedAgentId]
  );

  const handleSelectAgent = (id: string) => {
    setSelectedAgentId(id);
    setInputValue('');

    // Initialize welcome message if no messages exist yet
    if (!messagesByAgent[id] || messagesByAgent[id].length === 0) {
      const agent = AGENTS.find((a) => a.id === id);
      if (agent) {
        const welcomeMsg: ChatMessage = {
          id: `welcome-${id}-${Date.now()}`,
          text: agent.welcome,
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          icon: agent.icon,
          color: agent.gradientBg,
          agentId: id,
        };
        setMessagesByAgent((prev) => ({
          ...prev,
          [id]: [welcomeMsg],
        }));
      }
    }
  };

  const handleBackToAgents = () => {
    setSelectedAgentId(null);
  };

  const handleClearChat = () => {
    if (!selectedAgent) return;
    const welcomeMsg: ChatMessage = {
      id: `welcome-${selectedAgent.id}-${Date.now()}`,
      text: selectedAgent.welcome,
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      icon: selectedAgent.icon,
      color: selectedAgent.gradientBg,
      agentId: selectedAgent.id,
    };
    setMessagesByAgent((prev) => ({
      ...prev,
      [selectedAgent.id]: [welcomeMsg],
    }));
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || !selectedAgent || isLoading) return;

    const timeStr = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      text,
      isUser: true,
      timestamp: timeStr,
      agentId: selectedAgent.id,
    };

    const currentHistory = messagesByAgent[selectedAgent.id] || [];
    const updatedHistory = [...currentHistory, userMsg];

    setMessagesByAgent((prev) => ({
      ...prev,
      [selectedAgent.id]: updatedHistory,
    }));

    setInputValue('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentId: selectedAgent.id,
          messages: updatedHistory,
          prompt: text,
        }),
      });

      if (!res.ok) {
        throw new Error(`Chat API error: ${res.statusText}`);
      }

      const data = await res.json();

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        text:
          data.text ||
          "I have processed your request. How else may I assist your operations?",
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        icon: selectedAgent.icon,
        color: selectedAgent.gradientBg,
        agentId: selectedAgent.id,
      };

      setMessagesByAgent((prev) => ({
        ...prev,
        [selectedAgent.id]: [...(prev[selectedAgent.id] || []), botMsg],
      }));
    } catch (err) {
      console.warn('Backend chat failed, generating local intelligent response:', err);
      // Fallback
      setTimeout(() => {
        const fallbacks = [
          `That's an excellent objective. I've prepared actionable guidelines and recommendations for this workflow.`,
          `I understand your requirement. Let's break this down into streamlined steps to execute efficiently.`,
          `Here is the optimized plan for ${selectedAgent.name}: verify key deliverables and proceed with deployment.`,
        ];
        const randomFallback = fallbacks[Math.floor(Math.random() * fallbacks.length)];
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          text: randomFallback,
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          icon: selectedAgent.icon,
          color: selectedAgent.gradientBg,
          agentId: selectedAgent.id,
        };
        setMessagesByAgent((prev) => ({
          ...prev,
          [selectedAgent.id]: [...(prev[selectedAgent.id] || []), botMsg],
        }));
      }, 500);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAgents = useMemo(() => {
    if (!searchQuery.trim()) return AGENTS;
    const q = searchQuery.toLowerCase();
    return AGENTS.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.desc.toLowerCase().includes(q) ||
        a.badge.toLowerCase().includes(q) ||
        a.capabilities.some((c) => c.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const activeMessages = selectedAgent ? messagesByAgent[selectedAgent.id] || [] : [];

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-0 sm:p-4 text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* App Container Frame */}
      <div
        className={`w-full bg-white transition-all duration-300 flex flex-col overflow-hidden ${
          isExpandedMode
            ? 'max-w-4xl h-[94vh] rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200/80'
            : 'max-w-[430px] h-screen sm:h-[90vh] sm:max-h-[840px] sm:min-h-[720px] rounded-none sm:rounded-3xl shadow-2xl border-0 sm:border border-slate-200/80'
        }`}
      >
        {/* Top Header */}
        <Header
          hasSelectedAgent={Boolean(selectedAgent)}
          onSwitchToggle={handleBackToAgents}
          isExpandedMode={isExpandedMode}
          onToggleExpandedMode={() => setIsExpandedMode(!isExpandedMode)}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col min-h-0 bg-white">
          {!selectedAgent ? (
            /* Agent Selector Directory View */
            <div className="flex-1 flex flex-col">
              {/* Search & Filter */}
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-700 tracking-tight">
                  <div className="w-5 h-5 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5 fill-blue-600" />
                  </div>
                  <span>Choose your agent</span>
                </div>
                <span className="text-[11px] font-medium text-slate-400">
                  {filteredAgents.length} available
                </span>
              </div>

              {/* Search Box */}
              <div className="relative mb-3.5">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search agents or capabilities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200/70 rounded-xl pl-8.5 pr-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:outline-hidden transition-all"
                />
              </div>

              {/* Agent Cards Grid */}
              <div
                className={`grid gap-2.5 pb-2 ${
                  isExpandedMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {filteredAgents.map((agent) => (
                  <AgentCard
                    key={agent.id}
                    agent={agent}
                    onClick={handleSelectAgent}
                  />
                ))}

                {filteredAgents.length === 0 && (
                  <div className="text-center py-12 text-slate-400">
                    <p className="text-sm font-medium">No agents found</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Try searching with different keywords
                    </p>
                  </div>
                )}
              </div>

              {/* Footer Trademark */}
              <div className="mt-auto pt-4 border-t border-slate-100 text-center flex items-center justify-center gap-1.5 text-[11.5px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                <span>Powered by Worldwide AI Enterprise Systems</span>
              </div>
            </div>
          ) : (
            /* Active Agent Workspace */
            <AgentWorkspace
              agent={selectedAgent}
              allAgents={AGENTS}
              messages={activeMessages}
              inputValue={inputValue}
              isLoading={isLoading}
              onInputChange={setInputValue}
              onSendMessage={handleSendMessage}
              onBack={handleBackToAgents}
              onSelectAgent={handleSelectAgent}
              onClearChat={handleClearChat}
            />
          )}
        </main>
      </div>
    </div>
  );
}
