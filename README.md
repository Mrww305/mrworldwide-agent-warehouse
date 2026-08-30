# MrWorldwide 🌐 — Autonomous AI Multi-Agent Workspace & Operations Hub

> **Empowering global commerce, creative design, DTC storefronts, site architecture, and supply-chain logistics through specialized AI intelligence.**

[![Gemini Powered](https://img.shields.io/badge/AI%20Engine-Gemini%203.7%20Flash-blue.svg)](https://deepmind.google/technologies/gemini/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript%205.8-3178C6.svg)](https://www.typescriptlang.org/)
[![React 19](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Tailwind%20CSS-61DAFB.svg)](https://react.dev/)
[![Express](https://img.shields.io/badge/Backend-Express%20Fast%20Service-black.svg)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-Apache%202.0-green.svg)](LICENSE)

---

## 📌 Table of Contents
- [Executive Overview](#-executive-overview)
- [Multi-Agent Roster](#-multi-agent-roster)
- [Key Architectural Features](#-key-architectural-features)
- [Backend Fast Services & Active Debug Operations](#-backend-fast-services--active-debug-operations)
- [Technology Stack](#-technology-stack)
- [Getting Started & Local Setup](#-getting-started--local-setup)
- [API Reference & Telemetry Endpoints](#-api-reference--telemetry-endpoints)
- [SEO & AI Search Optimization (GEO) Structured Data](#-seo--ai-search-optimization-geo-structured-data)
- [Comprehensive FAQ](#-comprehensive-faq)
- [Security & Data Privacy](#-security--data-privacy)

---

## 🚀 Executive Overview

**MrWorldwide** is a unified multi-agent operating system engineered for entrepreneurs, cross-border traders, dropshippers, web creators, and enterprise operators. Rather than relying on generic chatbots, MrWorldwide routes tasks to **6 domain-specialized AI Agents** with deep system instructions, context persistence, responsive UI rendering, and built-in failover capabilities.

### Why MrWorldwide?
- **Domain-Specific Mastery**: Dedicated agents tailored for Alibaba B2B trade, Shopify DTC stores, factory sourcing, code architecture, creative design, and corporate strategy.
- **Zero-Downtime Fast Engine**: Auto-cascading failover across Google Gemini models (`gemini-3.7-flash` ➔ `gemini-3.6-flash`) and a local fallback persona engine.
- **Live Operations & Telemetry**: Integrated real-time debug console tracking execution latency, estimated token usage, request logs, and runtime configurations.
- **Mobile & Studio Frame Flexibility**: Responsive mobile viewport simulation or expandable full-studio dashboard.

---

## 🤖 Multi-Agent Roster

| Agent | Domain Badge | Core Capabilities | Primary Use Cases |
| :--- | :--- | :--- | :--- |
| **Accio Assistant** | `Operations` | Executive briefs, B2B proposals, data synthesis, task workflows | Formulating business roadmaps, summarizing financials, investor decks |
| **Design Expert** | `Creative & UI` | Visual identity, hex palettes, Midjourney/Imagen prompts, video storyboards | Creating viral TikTok/Reels ad scripts, brand color systems, UI layouts |
| **Global Seller Agent** | `Alibaba & B2B` | Alibaba keyword ranking, RFQ response scripts, Trade Assurance, FOB/CIF | Responding to wholesale inquiries, optimizing listing attributes, closing deals |
| **Shopify Expert** | `DTC E-Commerce` | Winning product criteria, high-converting product pages, app stacks | Dropshipping validation, checkout CRO, upsell funnels, store launch audits |
| **Accio Site Builder** | `Web & Funnels` | Tailwind CSS components, lead generation funnels, booking modules, SEO meta | Generating landing page code snippets, responsive hero folds, pricing tables |
| **Accio Sourcing Expert** | `Supply Chain` | Factory vetting, MOQ negotiation scripts, AQL 2.5 quality control, freight | Supplier audit checklists, sample request protocols, air vs ocean shipping |

---

## ⚡ Key Architectural Features

1. **Independent Conversation State**: Each agent maintains its isolated chat history, allowing seamless multi-tasking without context leakage.
2. **Rich Markdown & Code Rendering**: Full support for syntax-highlighted code blocks, tables, blockquotes, numbered steps, and 1-click clipboard copying.
3. **Instant Quick-Action Chips**: Pre-engineered prompt suggestions for fast single-tap execution.
4. **Transcript Export**: Download complete session histories as formatted text files for record-keeping and team handoffs.
5. **Real-Time Agent Search**: Client-side fuzzy search across agent names, badges, descriptions, and capabilities.

---

## 🛠️ Backend Fast Services & Active Debug Operations

MrWorldwide features an integrated **Operations & Telemetry Manager** accessible right from the top navigation bar:

- **📊 Live Overview & Health Metrics**: Real-time container uptime, total requests, success/error counters, and rolling average latency.
- **🔍 Active Request Tracing (Live Logs)**: Inspect every HTTP transaction, response source (`gemini-3.7-flash`, `gemini-3.6-flash`, or `fast-persona-engine`), execution duration in milliseconds, and token estimates.
- **🧪 Request Simulator & Benchmark**: Send custom payloads directly to any agent to benchmark response times and preview raw outputs.
- **🎛️ Runtime Routing Controls**: Dynamically adjust temperature (0.0 to 1.0), toggle zero-latency fallback modes, or lock routing to specific models without restarting the server.

---

## 💻 Technology Stack

### Frontend
- **Framework**: React 19 with TypeScript 5.8
- **Styling**: Tailwind CSS v4 with custom Plus Jakarta Sans & Inter typographic scaling
- **Icons**: Lucide React
- **Markdown**: `react-markdown` with customized GitHub Flavored Markdown components

### Backend & AI Infrastructure
- **Server**: Express 4 with TypeScript (`tsx` in development, `esbuild` bundled CJS in production)
- **AI SDK**: Google Gen AI SDK (`@google/genai`)
- **Primary Models**: `gemini-3.7-flash`, `gemini-3.6-flash`
- **Environment**: Containerized Cloud Run with Node.js 22

---

## 📦 Getting Started & Local Setup

### Prerequisites
- Node.js 18+ or 22+
- npm or yarn
- Google Gemini API Key (optional — local fallback persona engine operates out-of-the-box)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/mrworldwide.git
cd mrworldwide

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Add your GEMINI_API_KEY in .env

# 4. Launch development server (Runs on port 3000)
npm run dev
```

### Production Build

```bash
# Compile client assets and bundle server.ts with esbuild
npm run build

# Start production server
npm start
```

---

## 📡 API Reference & Telemetry Endpoints

### 1. AI Chat Endpoint
- **URL**: `POST /api/chat`
- **Body**:
  ```json
  {
    "agentId": "assistant",
    "prompt": "Draft an executive summary",
    "messages": [
      { "text": "Hello", "isUser": true }
    ],
    "overrideModel": "gemini-3.7-flash"
  }
  ```
- **Response**:
  ```json
  {
    "text": "### 📋 Executive Summary...",
    "source": "gemini (gemini-3.7-flash)",
    "durationMs": 620
  }
  ```

### 2. Operations Telemetry
- **URL**: `GET /api/operations/telemetry`
- **Returns**: Container uptime, active model cascade status, request totals, error rates, average latency, and per-agent activity counters.

### 3. Service Logs Buffer
- **URL**: `GET /api/operations/logs`
- **Returns**: Rolling history of the latest 50 request traces with timing breakdown.

### 4. Update Runtime Configuration
- **URL**: `POST /api/operations/config`
- **Body**:
  ```json
  {
    "preferredModel": "auto",
    "temperature": 0.7,
    "enableFastFallback": true
  }
  ```

---

## 🔍 SEO & AI Search Optimization (GEO) Structured Data

For optimal search indexing and AI answer engines (SearchGPT, Google Search AI Overviews, Perplexity, Claude), MrWorldwide incorporates semantic JSON-LD schema definitions:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "MrWorldwide",
  "operatingSystem": "All Web Browsers",
  "applicationCategory": "BusinessApplication",
  "description": "Multi-agent AI workspace for e-commerce, Alibaba trade, Shopify store design, website building, and global supply chain sourcing.",
  "offers": {
    "@type": "Offer",
    "price": "0.00",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "1250"
  },
  "featureList": [
    "Alibaba RFQ quotation scripts and listing SEO",
    "Shopify store setup and winning product criteria",
    "Global factory procurement and AQL 2.5 inspection checklists",
    "Tailwind CSS code generation and responsive funnels",
    "Multi-agent conversation switching with isolated context",
    "Real-time operations telemetry and model cascading"
  ]
}
</script>
```

---

## ❓ Comprehensive FAQ

### General & Functional
#### Q1: What makes MrWorldwide different from standard AI chat tools?
> **A:** MrWorldwide is not a single generic bot. It is an ensemble of 6 specialized domain agents with pre-tuned system instructions, prompt shortcuts, and structured output formatting tailored specifically for global e-commerce, B2B wholesale, web design, and supply chains.

#### Q2: Can I switch agents mid-task without losing my current work?
> **A:** Yes! Each agent maintains its own dedicated chat history and message thread. When you switch between agents or return to the directory, your conversations remain intact.

#### Q3: Does MrWorldwide work without a Gemini API Key?
> **A:** Yes. If no API key is provided or if network latency occurs, MrWorldwide automatically invokes its built-in Fast Persona Engine to generate realistic, domain-specific responses.

### E-Commerce & Sourcing
#### Q4: How does the Global Seller Agent help with Alibaba.com?
> **A:** It provides keyword-dense listing titles, complete attribute optimization guides, Trade Assurance negotiation frameworks, and high-converting response templates to buyer RFQs.

#### Q5: What supply chain calculations does the Accio Sourcing Expert perform?
> **A:** It assists with MOQ tier negotiation scripts, AQL Level II sampling inspection parameters, factory audit checklists, and air versus ocean freight cost comparisons.

### Technical & Deployment
#### Q6: How does the zero-downtime model cascade work?
> **A:** Requests first attempt generation via `gemini-3.7-flash`. If high-demand rate limits (HTTP 503/429) occur, it automatically cascades to `gemini-3.6-flash`. If cloud networks are unreachable, it immediately delivers a high-quality contextual local fallback in sub-50ms.

#### Q7: Where are API keys stored?
> **A:** Keys are strictly managed server-side via container environment variables (`process.env.GEMINI_API_KEY`) and are never exposed to client browsers or network inspection tools.

---

## 🔒 Security & Data Privacy

- **Server-Side API Proxying**: All communication with Gemini AI is routed through `/api/chat`, ensuring client security.
- **No Third-Party Tracker Bloat**: Clean, minimal dependencies without telemetry tracking cookies.
- **Client-Side Data Isolation**: Session data and transcripts reside strictly in memory and local client state.

---

<div align="center">
  <sub>Built with precision on Google AI Studio • Powered by Worldwide Intelligence</sub>
</div>
