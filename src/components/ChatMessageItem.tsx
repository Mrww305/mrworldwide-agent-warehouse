import React, { useState } from 'react';
import { ChatMessage } from '../types';
import { AgentIcon } from './AgentIcon';
import { User, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ChatMessageItemProps {
  message: ChatMessage;
  agentIcon?: string;
  agentColor?: string;
}

export const ChatMessageItem: React.FC<ChatMessageItemProps> = ({
  message,
  agentIcon = 'Bot',
  agentColor = '#2563eb',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (message.isUser) {
    return (
      <div className="flex gap-2.5 justify-end mb-4 group animate-fade-in">
        <div className="flex flex-col items-end max-w-[85%]">
          <div className="bg-blue-600 text-white px-4 py-2.5 rounded-2xl rounded-tr-xs text-[13.5px] leading-relaxed shadow-xs">
            <p className="whitespace-pre-wrap select-text">{message.text}</p>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 mr-1">
            {message.timestamp}
          </span>
        </div>
        <div className="w-7 h-7 rounded-lg bg-slate-800 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
          <User className="w-3.5 h-3.5" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2.5 justify-start mb-4 group animate-fade-in">
      <div
        className="w-7 h-7 rounded-lg text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs"
        style={{ background: message.color || agentColor }}
      >
        <AgentIcon name={message.icon || agentIcon} className="w-3.5 h-3.5 text-white" />
      </div>

      <div className="flex flex-col items-start max-w-[88%] min-w-0">
        <div className="relative bg-white border border-slate-200/80 px-4 py-3 rounded-2xl rounded-tl-xs text-[13.5px] leading-relaxed text-slate-800 shadow-xs">
          <div className="prose prose-slate prose-sm max-w-none break-words text-slate-800">
            <ReactMarkdown
              components={{
                p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                ul: ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>,
                li: ({ children }) => <li className="text-[13px]">{children}</li>,
                h3: ({ children }) => <h3 className="font-semibold text-slate-900 text-sm mt-3 mb-1.5">{children}</h3>,
                h4: ({ children }) => <h4 className="font-semibold text-slate-900 text-xs mt-2 mb-1">{children}</h4>,
                code: ({ children, className }) => {
                  const isInline = !className;
                  return isInline ? (
                    <code className="bg-slate-100 text-blue-600 px-1.5 py-0.5 rounded-sm font-mono text-[12px]">
                      {children}
                    </code>
                  ) : (
                    <pre className="bg-slate-900 text-slate-100 p-3 rounded-xl overflow-x-auto text-[12px] font-mono my-2 border border-slate-800">
                      <code>{children}</code>
                    </pre>
                  );
                },
                blockquote: ({ children }) => (
                  <blockquote className="border-l-2 border-blue-500 pl-3 py-1 my-2 text-slate-600 italic bg-blue-50/50 rounded-r-md">
                    {children}
                  </blockquote>
                ),
              }}
            >
              {message.text}
            </ReactMarkdown>
          </div>

          <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-100 text-[10.5px] text-slate-400">
            <span>{message.timestamp}</span>
            <button
              onClick={handleCopy}
              className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity flex items-center gap-1 text-slate-400 hover:text-slate-700 px-1.5 py-0.5 rounded-md hover:bg-slate-100"
              title="Copy message"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-600">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
