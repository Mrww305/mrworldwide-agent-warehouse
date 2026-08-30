import { Agent } from '../types';

export const AGENTS: Agent[] = [
  {
    id: 'assistant',
    name: 'Accio Assistant',
    tagline: 'General Business Intelligence & Operations',
    desc: 'Handle wide-ranging business tasks — from drafting strategic proposals and executive summaries to financial analysis and workflow automation.',
    icon: 'Bot',
    colorName: 'blue',
    gradientBg: 'linear-gradient(135deg, #2563eb, #3b82f6)',
    accentBorder: 'border-blue-500/20 hover:border-blue-500',
    badge: 'Operations',
    suggestions: [
      'Draft a B2B service proposal',
      'Analyze quarterly revenue metrics',
      'Summarize meeting notes into action items',
      'Generate executive brief for stakeholders'
    ],
    welcome: "Hello! I'm your Accio Assistant. How can I help streamline your business operations and workflows today?",
    capabilities: ['Proposal Generation', 'Data Synthesis', 'Executive Summaries', 'Process Automation']
  },
  {
    id: 'design',
    name: 'Design Expert',
    tagline: 'Creative Direction & Visual Assets',
    desc: 'AI-powered creative assistant for image generation prompts, video creation storyboards, branding palettes, and visual content editing — from idea to deliverable.',
    icon: 'Palette',
    colorName: 'purple',
    gradientBg: 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
    accentBorder: 'border-purple-500/20 hover:border-purple-500',
    badge: 'Creative & UI',
    suggestions: [
      'Generate a brand color palette & font pairings',
      'Create a 15-second viral video storyboard',
      'Design hero section layout ideas',
      'Write midjourney image prompts for product shot'
    ],
    welcome: "Hi there! I'm your Design Expert. Let's bring your creative vision and brand aesthetic to life.",
    capabilities: ['Image Generation Prompts', 'Video Storyboards', 'Color Systems', 'Ad Creatives']
  },
  {
    id: 'seller',
    name: 'Global Seller Agent',
    tagline: 'Alibaba.com Store & B2B Operations',
    desc: 'Your AI-powered store operator on Alibaba.com. Manage listings, optimize B2B search keywords, handle RFQ inquiries, and convert more bulk orders effortlessly.',
    icon: 'Store',
    colorName: 'amber',
    gradientBg: 'linear-gradient(135deg, #f59e0b, #d97706)',
    accentBorder: 'border-amber-500/20 hover:border-amber-500',
    badge: 'Alibaba & B2B',
    suggestions: [
      'Optimize my Alibaba listing title & keywords',
      'Draft a high-converting RFQ response',
      'Calculate FOB vs CIF bulk price margins',
      'Create Trade Assurance negotiation script'
    ],
    welcome: "Ready to scale global trade! I'll help you optimize Alibaba.com listings, handle buyer inquiries, and close international deals.",
    capabilities: ['RFQ Conversion', 'B2B SEO Keywords', 'Trade Terms (FOB/CIF)', 'Listing Audits']
  },
  {
    id: 'shopify',
    name: 'Shopify Expert',
    tagline: 'E-commerce & DTC Store Mastery',
    desc: 'Your own Shopify store expert — helps you pick winning products, write high-converting copy, design your storefront, configure apps, and get your store live.',
    icon: 'ShoppingBag',
    colorName: 'emerald',
    gradientBg: 'linear-gradient(135deg, #059669, #10b981)',
    accentBorder: 'border-emerald-500/20 hover:border-emerald-500',
    badge: 'DTC E-Commerce',
    suggestions: [
      'Find 3 winning products for Q4 dropshipping',
      'Write a high-converting product description',
      'Recommend top essential Shopify conversion apps',
      'Audit store checkout flow & trust badges'
    ],
    welcome: "Let's build your high-converting Shopify store! I'll guide you from product validation to launch and scaling.",
    capabilities: ['Winning Product Criteria', 'Copywriting & CRO', 'App Stack Recommendations', 'Checkout Optimization']
  },
  {
    id: 'builder',
    name: 'Accio Site Builder',
    tagline: 'AI Website & Landing Page Architect',
    desc: 'Chat with AI to build live websites — with auto updates, lead capture funnels, bookings, dynamic data components, and responsive code snippets.',
    icon: 'Code2',
    colorName: 'pink',
    gradientBg: 'linear-gradient(135deg, #ec4899, #f43f5e)',
    accentBorder: 'border-pink-500/20 hover:border-pink-500',
    badge: 'Web & Funnels',
    suggestions: [
      'Build a modern hero section in Tailwind',
      'Create a lead capture form with validation',
      'Design a SaaS pricing comparison table',
      'Generate SEO meta tags & OpenGraph snippet'
    ],
    welcome: "Let's build a stunning website! Just tell me what layout or components you need and I'll architect the code for you.",
    capabilities: ['Tailwind Components', 'Lead Capture Funnels', 'Responsive Layouts', 'SEO Architecture']
  },
  {
    id: 'sourcing',
    name: 'Accio Sourcing Expert',
    tagline: 'Global Procurement & Supply Chain',
    desc: 'Your 24/7 AI sourcing team. We find verified suppliers, handle price & MOQ negotiations, sample requests, quality control (AQL), and freight logistics.',
    icon: 'Truck',
    colorName: 'rose',
    gradientBg: 'linear-gradient(135deg, #ef4444, #e11d48)',
    accentBorder: 'border-rose-500/20 hover:border-rose-500',
    badge: 'Supply Chain',
    suggestions: [
      'Draft a formal supplier sample request',
      'Negotiate 20% lower MOQ on custom order',
      'Create pre-shipment inspection (PSI) checklist',
      'Compare air freight vs ocean LCL shipping rates'
    ],
    welcome: "Sourcing made simple. I'll help you vet suppliers, negotiate tier pricing, enforce quality standards, and manage your supply chain.",
    capabilities: ['Supplier Vetting', 'MOQ & Price Negotiation', 'AQL Inspection Checklists', 'Freight Logistics']
  }
];
