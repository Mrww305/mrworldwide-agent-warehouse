export interface Agent {
  id: string;
  name: string;
  tagline: string;
  desc: string;
  icon: string;
  colorName: string;
  gradientBg: string;
  accentBorder: string;
  badge: string;
  suggestions: string[];
  welcome: string;
  capabilities: string[];
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
  icon?: string;
  color?: string;
  agentId?: string;
  isError?: boolean;
}
