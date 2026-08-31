# MrWorldwide 🌐 — Enterprise Multi-Agent Warehouse & Autonomous Operations Hub

> **A high-concurrency, three-pane operational platform orchestrating domain-specialized AI agents, live MCP tool bindings, sandboxed artifact execution, visual workflow pipelines, and human-in-the-loop (HITL) governance.**

[![AI Engine](https://img.shields.io/badge/AI%20Engine-Gemini%203.7%20Flash%20%2B%203.6-4285F4.svg)](https://deepmind.google/technologies/gemini/)
[![Frontend](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Tailwind%20v4-61DAFB.svg)](https://react.dev/)
[![Backend](https://img.shields.io/badge/Backend-Express%20Fast%20Service%20(Node%2022)-000000.svg)](https://expressjs.com/)
[![Language](https://img.shields.io/badge/TypeScript-5.8-3178C6.svg)](https://www.typescriptlang.org/)
[![Architecture](https://img.shields.io/badge/Architecture-Three--Pane%20Spatial%20UI-10B981.svg)](#-three-pane-spatial-architecture)
[![Governance](https://img.shields.io/badge/Security-Zero--Trust%20RBAC%20%2B%20HITL-EF4444.svg)](#-human-in-the-loop-hitl-governance--security)
[![License](https://img.shields.io/badge/License-Apache%202.0-green.svg)](LICENSE)

---

## 📌 Table of Contents

1. [Executive Overview](#-executive-overview)
2. [Three-Pane Spatial Architecture](#-three-pane-spatial-architecture)
3. [Domain-Specialized Agent Roster](#-domain-specialized-agent-roster)
4. [Step-by-Step Quickstart & Installation](#-step-by-step-quickstart--installation)
5. [Step-by-Step Operational Walkthrough](#-step-by-step-operational-walkthrough)
   - [Step 1: Selecting an Agent or Enabling Ensemble Broadcast](#step-1-selecting-an-agent-or-enabling-ensemble-broadcast)
   - [Step 2: Attaching Knowledge Context & Tool Invocation](#step-2-attaching-knowledge-context--tool-invocation)
   - [Step 3: Monitoring Real-Time Cognitive Telemetry & CoT](#step-3-monitoring-real-time-cognitive-telemetry--cot)
   - [Step 4: Executing Multi-Step Pipelines on the Workflow Canvas](#step-4-executing-multi-step-pipelines-on-the-workflow-canvas)
   - [Step 5: Sandboxed Artifact Rendering & Code Export](#step-5-sandboxed-artifact-rendering--code-export)
   - [Step 6: Handling High-Risk Operations via HITL Approvals](#step-6-handling-high-risk-operations-via-hitl-approvals)
6. [Comprehensive Step-by-Step FAQ](#-comprehensive-step-by-step-faq)
   - [Part 1: Setup, Configuration & API Keys](#part-1-setup-configuration--api-keys)
   - [Part 2: Multi-Agent Orchestration & Ensemble Mode](#part-2-multi-agent-orchestration--ensemble-mode)
   - [Part 3: Tool Registry, MCP Connectors & Vector Memory](#part-3-tool-registry-mcp-connectors--vector-memory)
   - [Part 4: Human-in-the-Loop (HITL) Governance & Security](#part-4-human-in-the-loop-hitl-governance--security)
   - [Part 5: Workflow Canvas & Multi-Stage Pipelines](#part-5-workflow-canvas--multi-stage-pipelines)
   - [Part 6: Gemini Reasoning Models, Streaming & Cascades](#part-6-gemini-reasoning-models-streaming--cascades)
   - [Part 7: Performance Benchmarks, Troubleshooting & Diagnostics](#part-7-performance-benchmarks-troubleshooting--diagnostics)
7. [API Specification & Telemetry Endpoints](#-api-specification--telemetry-endpoints)
8. [Zero-Trust Access Control (RBAC) Matrix](#-zero-trust-access-control-rbac-matrix)
9. [Troubleshooting & Error Resolution](#-troubleshooting--error-resolution)

---

## 🚀 Executive Overview

**MrWorldwide Agent Warehouse** is an industrial-grade multi-agent operations hub engineered for cross-border e-commerce, software engineering, supply chain logistics, creative design, and corporate strategy.

Instead of treating AI as an isolated single-prompt chatbot, MrWorldwide organizes intelligence into a coordinated **Warehouse of 12 Domain-Specialized Agents**. Each agent possesses dedicated system instructions, strict tool permissions, vector memory embeddings, independent conversational state, and real-time cognitive streaming capabilities.

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 MRWORLDWIDE AGENT WAREHOUSE                                 │
├───────────────────────────────┬───────────────────────────────┬─────────────────────────────┤
│        LEFT NAVIGATION        │       CENTER WORKSPACE        │      RIGHT TELEMETRY        │
│  • Agent Roster (12 Agents)   │  • Multi-Agent Chat Terminal  │  • Chain-of-Thought Stream  │
│  • Session Vault (Lineage)    │  • Ensemble Consensus Hub     │  • Live Execution Logs      │
│  • Memory / Knowledge Base    │  • Sandboxed Artifact Viewer  │  • Aggregate SLA Analytics  │
│  • Tool Registry (MCP Tools)  │  • Workflow Canvas Orchestrator│ • Immutable Audit Trail    │
│  • Shared State Manager       │  • Multi-Modal Terminal       │  • Parameter Tuning Drawer  │
└───────────────────────────────┴───────────────────────────────┴─────────────────────────────┘
```

---

## 🏛️ Three-Pane Spatial Architecture

The platform uses a responsive three-pane layout designed for low cognitive load and maximum operational density:

### 1. Left Pane: Warehouse Navigation & Asset Registry
- **Agent Roster**: Filter, inspect, and select agents across *E-Commerce*, *Engineering*, *Creative*, *Operations*, and *Security*. Displays live health scores, latency benchmarks, and active workloads.
- **Session Vault**: Track cross-session conversation lineage, switch historical threads, and export clean transcripts.
- **Memory & Knowledge Base**: Upload structured documents (`.pdf`, `.md`, `.json`, `.csv`) with vector embedding search and retrieval-augmented generation (RAG).
- **Tool Registry**: Configure Model Context Protocol (MCP) connectors including PostgreSQL, GitHub, Stripe, Brave Search, and Local File System.
- **Shared State Manager**: Inspect synchronized cross-agent shared key-value variables with real-time lock semantics.

### 2. Center Pane: Interaction & Artifact Workspace
- **Multi-Agent Conversational Terminal**: Dynamic chat stream supporting markdown tables, copyable code snippets, inline tool call status pills, and agent avatars.
- **Ensemble Broadcast Mode**: Query multiple agents simultaneously to generate collaborative consensus or multi-perspective solutions.
- **Sandboxed Artifact Viewer**: Secure iframe execution for HTML5/CSS/JavaScript applications, interactive data tables, and syntax-highlighted code files.
- **Visual Workflow Canvas**: Node-based visual pipeline orchestrator connecting agents, data transforms, tool queries, and conditional gateways.

### 3. Right Pane: Cognitive Telemetry & Governance
- **Chain-of-Thought (CoT) Stream**: Real-time inspection of planning steps, hypothesis testing, tool arguments, and self-correction cycles.
- **Execution Logs**: Sub-millisecond timing breakdowns, HTTP status traces, raw JSON payloads, and token consumption metrics.
- **Warehouse Analytics**: SLA latency distribution charts, model invocation shares, uptime statistics, and cost estimations.
- **Audit Trail**: Append-only cryptographic ledger of all agent decisions, tool invocations, state mutations, and user authorizations.
- **Parameter Tuning Drawer**: Live sliders for Gemini temperature, top-p, thinking budget allocation, and custom instruction overrides.

---

## 🤖 Domain-Specialized Agent Roster

| Agent ID | Name | Domain Badge | Core Specialization | Integrated Tools |
| :--- | :--- | :--- | :--- | :--- |
| `fullstack-dev` | **Full-Stack Developer** | `Engineering` | React 19, Node.js, Next.js, API architecture, SQL schema design | GitHub, PostgreSQL, File System |
| `ai-architect` | **AI Architect** | `AI & LLMs` | RAG pipelines, vector embeddings, fine-tuning, Agentic workflows | Vector Search, File System |
| `product-manager` | **Product Manager** | `Strategy` | PRDs, user journey mapping, feature prioritization, KPIs | Brave Search, File System |
| `growth-marketer` | **Growth Marketer** | `Marketing` | Viral hook copywriting, ad creative scripts, SEO audits, CAC/LTV funnels | Brave Search, Stripe |
| `devops-eng` | **DevOps Engineer** | `Infrastructure` | Docker, Kubernetes, CI/CD pipelines, Cloud Run deployment, security | GitHub, File System |
| `security-auditor`| **Security Auditor** | `Governance` | OWASP Top 10, penetration testing, IAM permissions, crypto audits | File System, PostgreSQL |
| `assistant` | **Accio Assistant** | `Operations` | Executive briefs, B2B commercial proposals, roadmap roadmapping | Brave Search, File System |
| `design-expert` | **Design Expert** | `Creative & UI` | Visual identity, hex color systems, Midjourney prompts, UI mockups | File System, Vector Search |
| `global-seller` | **Global Seller Agent** | `Alibaba B2B` | Alibaba keyword ranking, RFQ responses, Trade Assurance, FOB/CIF | Brave Search, PostgreSQL |
| `shopify-expert` | **Shopify Expert** | `DTC Commerce`| Winning product validation, landing page CRO, upsell app architectures | Stripe, Brave Search |
| `site-builder` | **Site Builder** | `Web & Funnels`| Responsive Tailwind CSS layouts, conversion funnels, micro-frontends | File System, GitHub |
| `sourcing-expert`| **Sourcing Expert** | `Supply Chain` | Factory vetting, MOQ negotiation, AQL 2.5 quality control, air/ocean freight | Brave Search, File System |

---

## 📦 Step-by-Step Quickstart & Installation

Follow these steps to deploy and run MrWorldwide locally or in production:

### Prerequisites
- **Node.js**: v18.0.0 or v22.0.0+
- **npm**: v9.0.0+
- **Google Gemini API Key** (Get one free at [Google AI Studio](https://aistudio.google.com/))

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-username/mrworldwide.git
cd mrworldwide
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the root directory based on `.env.example`:
```bash
cp .env.example .env
```

Open `.env` and configure your API keys:
```env
# Google Gemini API Key (Server-side only; never exposed to browser)
GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Port configuration (Defaults to 3000)
PORT=3000
NODE_ENV=development
```

> **Note**: If `GEMINI_API_KEY` is omitted, MrWorldwide will automatically run in **Zero-Latency Fallback Engine** mode, delivering realistic domain responses without cloud API calls.

### Step 4: Launch Development Server
```bash
npm run dev
```
Navigate to `http://localhost:3000` in your web browser.

### Step 5: Production Build & Deployment
To compile TypeScript and bundle the backend for production:
```bash
npm run build
npm start
```

---

## 🛠️ Step-by-Step Operational Walkthrough

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                             END-TO-END EXECUTION FLOW                               │
│                                                                                     │
│  [Step 1: Select Agent] ───► [Step 2: Enter Prompt / Voice / Attach Knowledge]       │
│                                           │                                         │
│                                           ▼                                         │
│                           [Is Tool Invocation Required?]                            │
│                             │                       │                               │
│                      [YES: High-Risk]        [NO / Low-Risk]                        │
│                             │                       │                               │
│                             ▼                       │                               │
│                 [Step 6: HITL Modal Approval]       │                               │
│                             │                       │                               │
│                             └───────────┬───────────┘                               │
│                                         ▼                                           │
│                 [Step 3: Real-Time SSE Stream + CoT Telemetry]                      │
│                                         │                                           │
│                                         ▼                                           │
│                   [Step 5: Sandboxed Artifact & Export Output]                      │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

### Step 1: Selecting an Agent or Enabling Ensemble Broadcast
1. In the **Left Pane**, click on the **Agents** tab.
2. Select an agent matching your task (e.g., *Full-Stack Developer* for coding, *Global Seller* for Alibaba RFQs, *Shopify Expert* for DTC optimization).
3. **To enable multi-agent consensus**: In the bottom terminal, toggle the **Single / Ensemble Mode** switch. When Ensemble is active, your prompt is simultaneously dispatched to all active agents, and their responses are collated into a comparative synthesis.

### Step 2: Attaching Knowledge Context & Tool Invocation
1. Use the **Memory** tab in the Left Pane to upload PDF briefs, supplier catalogs, or API specifications.
2. When typing a prompt in the bottom terminal, click the **Attach Context** icon (📎) or drag-and-drop files directly into the input bar.
3. Toggle tool chips (e.g., `GitHub`, `PostgreSQL`, `Brave Search`) above the terminal to explicitly authorize the agent to query external systems for that specific turn.

### Step 3: Monitoring Real-Time Cognitive Telemetry & CoT
1. As the agent reasons, the **Right Pane (Cognitive Telemetry)** dynamically streams the model's inner thoughts.
2. Review the structured steps:
   - **Hypothesis Formulation**: What the agent plans to accomplish.
   - **Tool Arguments**: Exact JSON parameters formatted for external APIs.
   - **Self-Correction & Refinement**: Intermediate checks before producing final output.
3. Expand **Execution Logs** to verify round-trip network latency (in ms) and token counts.

### Step 4: Executing Multi-Step Pipelines on the Workflow Canvas
1. In the **Center Pane**, switch to the **Workflow Canvas** tab.
2. Select a pre-built workflow (e.g., *Full-Stack Product Launch Pipeline*, *Alibaba Supplier Due Diligence Engine*, *DTC Growth Siphon*).
3. Click **Execute Workflow** to run nodes sequentially, passing outputs from one agent to another as structured inputs.

### Step 5: Sandboxed Artifact Rendering & Code Export
1. When an agent outputs interactive HTML, CSS, or JavaScript code, the **Artifact Viewer** automatically generates a sandboxed preview.
2. Click the **Live Preview** tab to interact with the rendered component inside a secure iframe.
3. Switch to the **Code Source** tab to copy the raw implementation or download it with one click.

### Step 6: Handling High-Risk Operations via HITL Approvals
1. If an agent requests an action with significant blast radius (e.g., executing a SQL `DROP TABLE`, writing files to disk, making a Stripe charge), the **HITL Governance Gateway** intercepts the request.
2. An **Authorization Modal** appears with:
   - Visual diff of the proposed modification.
   - Blast-radius risk indicator (Low / Medium / High / Critical).
   - Target endpoint and parameters.
3. Click **Approve Execution** to proceed, or **Reject & Suggest Amendment** to steer the agent towards an alternative path.

---

## ❓ Comprehensive Step-by-Step FAQ

### Part 1: Setup, Configuration & API Keys

#### Q1.1: How do I obtain and configure a Google Gemini API Key?
> **Step-by-Step Guide:**
> 1. Visit [Google AI Studio](https://aistudio.google.com/) and sign in with your Google account.
> 2. Click **Get API Key** and create a key in a new or existing Google Cloud project.
> 3. Create a `.env` file in the project root:
>    ```bash
>    cp .env.example .env
>    ```
> 4. Add your key:
>    ```env
>    GEMINI_API_KEY=AIzaSyD...
>    ```
> 5. Restart your server (`npm run dev`). The server-side proxy will securely load the key into `@google/genai`.

#### Q1.2: What happens if I do not provide a Gemini API Key?
> **Answer:** MrWorldwide is architected with a **High-Fidelity Local Fallback Engine**. If `process.env.GEMINI_API_KEY` is empty or invalid, the backend automatically serves domain-specific, formatted mock responses in sub-50ms latency. The UI displays an amber indicator (`Fallback Engine Active`) in the telemetry header.

#### Q1.3: How do I change the default port from 3000?
> **Answer:** In local development, you can define `PORT=8080` in your `.env` file. However, when deploying inside the sandboxed container environment, port `3000` is strictly enforced by the reverse proxy.

---

### Part 2: Multi-Agent Orchestration & Ensemble Mode

#### Q2.1: How does Ensemble Broadcast Mode work under the hood?
> **Step-by-Step Execution:**
> 1. When you toggle **Ensemble Mode** in the terminal, your message is routed to an async aggregator (`POST /api/chat/ensemble`).
> 2. The server spins up concurrent worker threads for the selected agents.
> 3. Each agent generates its response using its own persona prompt and active tool permissions.
> 4. The Center Pane renders a tabbed multi-agent synthesis, allowing you to compare solutions side-by-side or merge them into a single plan.

#### Q2.2: Can I add custom agents to the Warehouse?
> **Step-by-Step Guide:**
> 1. Open the **Agent Marketplace** via the top navigation bar or left pane.
> 2. Click **+ Create Custom Agent**.
> 3. Define the agent name, domain badge, avatar icon, system instruction prompt, and allowed tool capabilities.
> 4. Click **Deploy Agent**. The new agent is immediately persisted in local storage and becomes available in the roster.

#### Q2.3: Does switching agents clear my conversation history?
> **Answer:** No. Every agent maintains its own isolated message thread and conversation memory. You can switch between the *Full-Stack Developer* and the *Sourcing Expert* seamlessly without losing context.

---

### Part 3: Tool Registry, MCP Connectors & Vector Memory

#### Q3.1: How do I connect the PostgreSQL MCP Tool to a live database?
> **Step-by-Step Guide:**
> 1. Navigate to the **Left Pane ➔ Tools** tab.
> 2. Locate the **PostgreSQL Connector** and click **Configure**.
> 3. Enter your database connection URI (e.g., `postgresql://user:pass@host:5432/dbname`).
> 4. Set the access level (`Read-Only` or `Read-Write with HITL Approval`).
> 5. Click **Save & Test Connection**. When an agent requires database schema or query execution, it will call this connector.

#### Q3.2: How do I upload documents to the Vector Memory Knowledge Base?
> **Step-by-Step Guide:**
> 1. Click on the **Memory** tab in the Left Pane.
> 2. Click **Upload Document** and choose a `.pdf`, `.txt`, `.md`, or `.json` file.
> 3. The system processes the document into text chunks and generates dense vector embeddings.
> 4. When you prompt an agent with **RAG Search** enabled, the agent queries the embedding index to retrieve relevant chunks as grounding context.

#### Q3.3: Can I revoke an agent's permission to use a specific tool?
> **Answer:** Yes! Open the **Zero-Trust Access Matrix** in the top navigation bar. You will see a grid of all agents versus all tools. Simply click any checkbox to instantly grant or revoke that tool's access for that specific agent.

---

### Part 4: Human-in-the-Loop (HITL) Governance & Security

#### Q4.1: What triggers a Human-in-the-Loop approval prompt?
> **Answer:** Actions categorized as **High** or **Critical** risk automatically pause execution and summon the HITL Approval Modal. Triggering actions include:
> - Direct write operations to the local filesystem (`fs:write`, `fs:delete`).
> - Destructive database mutations (`SQL UPDATE`, `DELETE`, `DROP`).
> - Financial transactions or API key mutations via Stripe.
> - Git commits and branch pushes to remote GitHub repositories.

#### Q4.2: How does the Global Emergency Killswitch work?
> **Answer:** Located in the top header, the **Emergency Killswitch** instantly aborts all active SSE streams, suspends background workflow canvas nodes, and locks all MCP tool connectors. It requires manual re-authentication to unlock.

---

### Part 5: Workflow Canvas & Multi-Stage Pipelines

#### Q5.1: How do I build a custom workflow pipeline?
> **Step-by-Step Guide:**
> 1. Switch to the **Workflow Canvas** in the Center Pane.
> 2. Click **+ Add Node** and select a node type (*Agent Task*, *Tool Query*, *Transform*, or *Approval Gate*).
> 3. Connect nodes by dragging connection lines from output ports to input ports.
> 4. Configure input mappings (e.g., set Node B's input to `{{NodeA.output}}`).
> 5. Click **Run Pipeline** to observe live step execution with green/amber node status rings.

#### Q5.2: Can I export and import workflow definitions?
> **Answer:** Yes. In the Workflow Canvas toolbar, click **Export JSON** to save the workflow graph configuration to your local machine, or click **Import JSON** to load a shared pipeline.

---

### Part 6: Gemini Reasoning Models, Streaming & Cascades

#### Q6.1: Which Gemini models are supported?
> **Answer:** MrWorldwide supports:
> - `gemini-3.7-flash`: The default flagship model featuring dynamic reasoning budgets and hybrid thinking.
> - `gemini-3.6-flash`: High-speed fallback model for low-latency tasks.
> - `gemini-2.5-flash`: Lightweight utility model for token-constrained operations.

#### Q6.2: How does the Automatic Model Cascade work?
```
                       [Incoming Request]
                                │
                                ▼
                   [Try: gemini-3.7-flash]
                                │
                 ┌──────────────┴──────────────┐
             [Success]                      [Fail: 429/503/Timeout]
                 │                             │
                 ▼                             ▼
         [Stream to Client]         [Cascade: gemini-3.6-flash]
                                               │
                                ┌──────────────┴──────────────┐
                            [Success]                      [Fail]
                                │                             │
                                ▼                             ▼
                        [Stream to Client]         [Local Fallback Engine]
```

#### Q6.3: How do I adjust the model's Thinking Budget?
> **Step-by-Step Guide:**
> 1. Click the **Tuning (🎛️)** icon in the top right to open the **Parameter Tuning Drawer**.
> 2. Locate the **Gemini Thinking Budget** slider (0 to 8,192 tokens).
> 3. Higher values allocate more reasoning tokens for complex algorithmic tasks, while lower values reduce latency for simple conversational replies.

---

### Part 7: Performance Benchmarks, Troubleshooting & Diagnostics

#### Q7.1: Where can I view real-time latency and token consumption?
> **Answer:** Open the **Analytics** tab in the Right Pane. It features real-time charts displaying:
> - Median and P99 latency (ms).
> - Input and output token burn rates.
> - Model allocation breakdown.
> - Historical error rates and retry counts.

#### Q7.2: What should I do if the stream hangs or freezes?
> **Answer:** 
> 1. Click the red **Stop Generation (■)** button in the bottom terminal.
> 2. Open the **Parameter Tuning Drawer** and ensure **Enable Fast Fallback** is toggled ON.
> 3. Check the **Execution Logs** in the Right Pane to inspect the exact HTTP response code from the API.

---

## 📡 API Specification & Telemetry Endpoints

### 1. Direct AI Chat & Reasoning Stream
- **URL**: `POST /api/chat`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "agentId": "fullstack-dev",
    "prompt": "Create a high-performance LRU Cache class in TypeScript with O(1) lookups.",
    "messages": [
      { "text": "Can you implement a cache?", "isUser": true }
    ],
    "overrideModel": "gemini-3.7-flash",
    "temperature": 0.7,
    "thinkingBudget": 2048,
    "tools": ["github", "filesystem"]
  }
  ```
- **Response**:
  ```json
  {
    "text": "```typescript\nexport class LRUCache<K, V> {\n  private capacity: number;\n  private cache = new Map<K, V>();\n  // ...\n}\n```",
    "source": "gemini (gemini-3.7-flash)",
    "durationMs": 542,
    "tokens": { "prompt": 128, "completion": 412 },
    "cotSteps": [
      "Analyzing cache eviction requirements (doubly linked list vs. Map ordering)",
      "Verifying O(1) time complexity for get and set operations",
      "Writing clean TypeScript types and boundary checks"
    ]
  }
  ```

### 2. Multi-Agent Ensemble Broadcast
- **URL**: `POST /api/chat/ensemble`
- **Request Body**:
  ```json
  {
    "agentIds": ["fullstack-dev", "security-auditor", "devops-eng"],
    "prompt": "Review this authentication middleware for security vulnerabilities."
  }
  ```
- **Response**: Returns an array of responses keyed by `agentId` with comparative analysis.

### 3. Real-Time Operations Telemetry
- **URL**: `GET /api/operations/telemetry`
- **Response**:
  ```json
  {
    "uptimeSeconds": 14520,
    "totalRequests": 1842,
    "successfulRequests": 1836,
    "failedRequests": 6,
    "averageLatencyMs": 485,
    "activeCascadeModel": "gemini-3.7-flash",
    "toolInvocations": {
      "github": 312,
      "postgresql": 184,
      "brave-search": 620
    }
  }
  ```

### 4. Rolling Execution Logs
- **URL**: `GET /api/operations/logs`
- **Response**: Returns the latest 50 structured HTTP request traces with execution timings.

---

## ⚡ Agency Agents Integration (`msitarzewski/agency-agents`)

MrWorldwide Agent Warehouse seamlessly integrates the open-source [agency-agents](https://github.com/msitarzewski/agency-agents) repository, expanding your operational team with 20+ specialized domain agents.

### Key Capabilities:
1. **AI Requirement Matcher**:
   - Provide a natural language description of your project or task (e.g., *"I need to build an iOS app with SwiftUI and StoreKit subscriptions"*).
   - Real-time scoring ranks agents by relevance (65%-99% match), provides explicit rationale, and allows one-click **Deploy Team Bundle**.

2. **Division Catalog**:
   - Filter personas across 8 enterprise divisions: **Engineering & Architecture**, **Design & Creative**, **Marketing & Growth**, **Product & Project**, **QA & Testing**, **Security & Governance**, **Finance & Venture**, and **Specialized & Emerging**.
   - Inspect full markdown system prompts and Model Context Protocol (MCP) tool bindings before deploying.

3. **Custom GitHub & Raw Markdown Parser**:
   - Import any agent markdown file directly by repository path (e.g., `engineering/frontend-developer.md`) or raw GitHub URL.
   - Paste raw markdown blueprints with live parsing into active warehouse agents.

### Agency Agents API Endpoints:
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/agency-agents/divisions` | Retrieve division categories with active persona counts. |
| `GET` | `/api/agency-agents/catalog` | Filter and search all agency blueprints. |
| `GET` | `/api/agency-agents/agent/:id` | Fetch single blueprint and system prompt. |
| `POST` | `/api/agency-agents/recommend` | AI semantic matcher scoring blueprints against project requirements. |
| `POST` | `/api/agency-agents/import` | Mount and register agent(s) into live warehouse session & system prompts. |
| `POST` | `/api/agency-agents/fetch-remote` | Live fetch from GitHub or parse custom markdown. |

---

## 🛡️ Zero-Trust Access Control (RBAC) Matrix

MrWorldwide enforces a strict role-based access matrix preventing unauthorized tool invocations:

| Agent Role | GitHub | PostgreSQL | Stripe | Brave Search | File System | Vector RAG |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Full-Stack Developer** | ✅ Read/Write | ✅ Read-Only | ❌ Restricted | ✅ Enabled | ✅ Read/Write | ✅ Enabled |
| **AI Architect** | ❌ Restricted | ❌ Restricted | ❌ Restricted | ✅ Enabled | ✅ Read-Only | ✅ Full Access |
| **Product Manager** | ❌ Restricted | ❌ Restricted | ❌ Restricted | ✅ Enabled | ✅ Read-Only | ✅ Enabled |
| **Growth Marketer** | ❌ Restricted | ❌ Restricted | ✅ Read-Only | ✅ Enabled | ❌ Restricted | ✅ Enabled |
| **DevOps Engineer** | ✅ Full Access | ❌ Restricted | ❌ Restricted | ✅ Enabled | ✅ Full Access | ✅ Enabled |
| **Security Auditor** | ✅ Read-Only | ✅ Audit Only | ❌ Restricted | ✅ Enabled | ✅ Audit Only | ✅ Full Access |
| **Shopify Expert** | ❌ Restricted | ❌ Restricted | ✅ Read-Only | ✅ Enabled | ❌ Restricted | ✅ Enabled |
| **Global Seller Agent** | ❌ Restricted | ✅ Read-Only | ❌ Restricted | ✅ Enabled | ❌ Restricted | ✅ Enabled |

---

## 🔧 Troubleshooting & Error Resolution

| Symptom | Probable Cause | Corrective Action |
| :--- | :--- | :--- |
| **"API Key Not Found" Error** | `.env` file is missing or `GEMINI_API_KEY` is empty | Copy `.env.example` to `.env`, insert your Gemini API key, and restart the dev server (`npm run dev`). |
| **503 / 429 Rate Limit Warning** | High Gemini API concurrency | The automatic cascade will switch to `gemini-3.6-flash`. You can also lower temperature or increase thinking budget delay in Parameter Tuning. |
| **Sandbox Iframe Not Rendering** | Code artifact contains malformed script tags | Switch to the **Code Source** tab in the Artifact Viewer to inspect raw HTML/JS and repair syntax errors. |
| **Tool Execution Blocked** | Action flagged as High Risk | Review the proposed operation in the **HITL Authorization Modal** and click **Approve Execution**. |
| **Voice Transcription Unresponsive** | Microphone permissions denied in browser | Allow microphone access in your browser's site settings or open the app in a dedicated browser tab. |

---

<div align="center">
  <sub>Designed & Engineered for Enterprise Multi-Agent Operations • Powered by Google Gemini 3.7 Flash</sub>
</div>

