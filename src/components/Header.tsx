import React from 'react';
import { RefreshCw, Smartphone, Maximize2, Server, Globe } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { SupportedLanguage } from '../data/i18n';

interface HeaderProps {
  hasSelectedAgent: boolean;
  onSwitchToggle: () => void;
  isExpandedMode: boolean;
  onToggleExpandedMode: () => void;
  onOpenMCPHub: () => void;
  currentLanguage: SupportedLanguage;
  onSelectLanguage: (lang: SupportedLanguage) => void;
}

export const Header: React.FC<HeaderProps> = ({
  hasSelectedAgent,
  onSwitchToggle,
  isExpandedMode,
  onToggleExpandedMode,
  onOpenMCPHub,
  currentLanguage,
  onSelectLanguage,
}) => {
  return (
    <header className="px-3.5 sm:px-5 py-3 border-b border-slate-200/80 bg-white/95 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-2 sm:gap-2.5">
        <div
          onClick={onSwitchToggle}
          className="cursor-pointer select-none group flex items-center gap-1.5"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center text-white font-black text-sm shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            W
          </div>
          <div>
            <h1 className="text-[17px] font-black tracking-tight text-slate-900 flex items-center leading-none">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent mr-0.5">
                Mr
              </span>
              Worldwide
            </h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[9.5px] font-extrabold uppercase text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded-md font-mono">
                12 Agents
              </span>
              <span className="text-[9.5px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded-md font-semibold hidden xs:inline">
                MCP 2.0
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* MCP Connect Button */}
        <button
          id="open-mcp-hub-btn"
          onClick={onOpenMCPHub}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition-all text-xs font-bold shadow-xs hover:scale-102"
          title="Awesome MCP Servers & Tool Connectivity"
        >
          <Server className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="hidden sm:inline">MCP Servers</span>
        </button>

        {/* Multi-language Selector */}
        <LanguageSelector
          currentLanguage={currentLanguage}
          onSelectLanguage={onSelectLanguage}
        />

        {/* Viewport size toggle */}
        <button
          onClick={onToggleExpandedMode}
          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors hidden sm:flex items-center justify-center"
          title={isExpandedMode ? "Switch to Phone Frame" : "Expand to Studio View"}
          aria-label="Toggle layout size"
        >
          {isExpandedMode ? (
            <Smartphone className="w-4 h-4" />
          ) : (
            <Maximize2 className="w-4 h-4" />
          )}
        </button>

        {/* Switch Agents Toggle */}
        <button
          id="switch-agents-header-btn"
          onClick={onSwitchToggle}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-bold transition-all duration-200 shadow-2xs ${
            hasSelectedAgent
              ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-xs'
              : 'bg-blue-50/90 text-blue-600 hover:bg-blue-100'
          }`}
        >
          <RefreshCw
            className={`w-3.5 h-3.5 transition-transform duration-300 ${
              hasSelectedAgent ? 'rotate-180' : ''
            }`}
          />
          <span className="hidden xs:inline">
            {hasSelectedAgent ? 'Back' : 'Switch'}
          </span>
        </button>
      </div>
    </header>
  );
};
