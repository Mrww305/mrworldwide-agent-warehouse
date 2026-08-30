import React from 'react';
import { RefreshCw, Smartphone, Maximize2 } from 'lucide-react';

interface HeaderProps {
  hasSelectedAgent: boolean;
  onSwitchToggle: () => void;
  isExpandedMode: boolean;
  onToggleExpandedMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  hasSelectedAgent,
  onSwitchToggle,
  isExpandedMode,
  onToggleExpandedMode,
}) => {
  return (
    <header className="px-5 py-3.5 border-b border-slate-100/90 bg-white/95 backdrop-blur-xs sticky top-0 z-20 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-2">
        <div
          onClick={onSwitchToggle}
          className="cursor-pointer select-none group flex items-center gap-1.5"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-xs">
            W
          </div>
          <h1 className="text-[19px] font-extrabold tracking-tight text-slate-900 flex items-center">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent mr-0.5">
              Mr
            </span>
            Worldwide
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onToggleExpandedMode}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors hidden sm:flex items-center justify-center"
          title={isExpandedMode ? "Switch to Phone Frame" : "Expand to Studio View"}
          aria-label="Toggle layout size"
        >
          {isExpandedMode ? (
            <Smartphone className="w-4 h-4" />
          ) : (
            <Maximize2 className="w-4 h-4" />
          )}
        </button>

        <button
          id="switch-agents-header-btn"
          onClick={onSwitchToggle}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-all duration-200 shadow-2xs ${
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
          <span>{hasSelectedAgent ? 'Back to agents' : 'Switch agents'}</span>
        </button>
      </div>
    </header>
  );
};
