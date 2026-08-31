import React from 'react';
import {
  Bot,
  Palette,
  Store,
  ShoppingBag,
  Code2,
  Truck,
  Sparkles,
  Zap,
  Briefcase,
  Terminal,
  TrendingUp,
  Kanban,
  Feather,
  Scale,
  Server
} from 'lucide-react';

interface AgentIconProps {
  name: string;
  className?: string;
}

export const AgentIcon: React.FC<AgentIconProps> = ({ name, className = "w-6 h-6" }) => {
  switch (name) {
    case 'Bot':
    case 'assistant':
    case 'fa-robot':
      return <Bot className={className} />;
    case 'Palette':
    case 'design':
    case 'fa-palette':
      return <Palette className={className} />;
    case 'Store':
    case 'seller':
    case 'fa-store':
      return <Store className={className} />;
    case 'ShoppingBag':
    case 'shopify':
    case 'fa-shop':
      return <ShoppingBag className={className} />;
    case 'Code2':
    case 'builder':
    case 'fa-code':
      return <Code2 className={className} />;
    case 'Truck':
    case 'sourcing':
    case 'fa-truck-fast':
      return <Truck className={className} />;
    case 'Terminal':
      return <Terminal className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Kanban':
      return <Kanban className={className} />;
    case 'Feather':
      return <Feather className={className} />;
    case 'Scale':
      return <Scale className={className} />;
    case 'Server':
      return <Server className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    default:
      return <Briefcase className={className} />;
  }
};
