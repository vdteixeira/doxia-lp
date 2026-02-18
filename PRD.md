# doxia.ai — Product Requirements Document (PRD)

**Predictive Population Intelligence Platform**

Version 1.0 | February 2026

---

## 1. Product Overview

### 1.1 What Is doxia.ai?

doxia.ai is a web platform that enables organizations to **simulate how any population will respond to any scenario** — then **interrogate individual agents** about their reasoning. It combines:

- **Population simulation engine** (statistically grounded populations, social network propagation, two-pass LLM reasoning, temporal evolution)
- **Post-simulation interview paradigm** (multi-agent conversational interviews with personality modeling and RAG grounding)

The result is a product that no competitor offers: **quantitative population simulation + qualitative agent interviews**, grounded in the same simulation context.

### 1.2 Core Value Proposition

> "Predict what will happen. Understand why. Validate with real data."

| Capability | What It Means |
|-----------|---------------|
| **Simulate** | Build a synthetic population, connect them in a social network, expose them to a scenario, watch opinions form and propagate across timesteps |
| **Interrogate** | After simulation, open a chat with any agent — they respond based on their persona, their simulation history, the influences they received, and their conviction trajectory |
| **Calibrate** | Compare predictions against real-world outcomes, recalibrate the model, predict better next time |

### 1.3 Category Definition

doxia.ai is **not** a survey tool, **not** an interview tool, and **not** a chatbot. It is a **population simulation platform** with a built-in qualitative interview layer. The simulation produces distributional outcomes (what % supports, opposes, switches). The interview layer lets you understand *why* individual agents within those distributions made the choices they did.

### 1.4 Positioning vs. Competitors

| | Simile ($100M) | Synthetic Users | Aaru ($1B) | Ditto | **doxia.ai** |
|---|---|---|---|---|---|
| **Paradigm** | Digital twins (real data) | Synthetic interviews | Enterprise analytics | Census personas | **Population simulation** |
| **Social dynamics** | Not documented | No | No | No | **Yes** |
| **Temporal evolution** | Not documented | No | No | No | **Yes** |
| **Agent interviews** | No | Yes | No | No | **Yes (post-simulation)** |
| **Auditability** | Black box | Partial | Black box | Partial | **Full transparency** |
| **Feedback loop** | No | No | No | No | **Yes (planned)** |

---

## 2. User Personas

### 2.1 Primary Personas

**P1: Product Manager (Mid-market SaaS)**
- **Goal**: Test pricing changes, feature launches, onboarding flows on simulated user base before shipping
- **Pain**: Can't afford $15K focus groups for every decision; existing AI tools give shallow stated-preference data
- **Value**: Sees how a price increase propagates through user network, identifies at-risk segments, interviews specific churning agents to understand reasoning
- **Technical level**: Non-technical, needs point-and-click UI

**P2: Strategy Consultant (Big 4 / Boutique)**
- **Goal**: Pre-test client recommendations on simulated populations before presenting to stakeholders
- **Pain**: Client decisions worth millions; need defensible methodology beyond "we think"
- **Value**: Auditable simulation with full methodology transparency. Can show the YAML spec, the reasoning traces, the network propagation. Client can inspect any agent.
- **Technical level**: Moderate; comfortable with data but not code

**P3: Policy Analyst (Government / Think Tank)**
- **Goal**: Model constituent response to proposed policies (tax, zoning, healthcare)
- **Pain**: Public comment periods are slow, biased, and unrepresentative. Traditional surveys miss network effects.
- **Value**: Simulates 5,000 constituents with realistic demographics, social connections, and temporal opinion evolution. Can interview "swing voters" to understand what would change their mind.
- **Technical level**: Low to moderate

**P4: Political Strategist**
- **Goal**: Test campaign messaging, predict vote shifts, understand persuadable segments
- **Pain**: Polling is expensive and snapshot-only. Doesn't capture how messages propagate through social networks.
- **Value**: Simulates message propagation through social network with say-do gap modeling. Public vs. private positions reveal true persuadability.
- **Technical level**: Low

### 2.2 Secondary Personas

**P5: Academic Researcher**
- **Goal**: Run computational social science experiments at scale
- **Value**: Open methodology, reproducible seeds, exportable data. API access for advanced programmatic usage.
- **Technical level**: High

**P6: Market Research Agency**
- **Goal**: Offer AI-powered simulation as a service to their clients
- **Value**: White-label platform, managed studies, client-facing reports
- **Technical level**: Moderate

---

## 3. Product Architecture

### 3.1 Five-Layer Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                    Layer 5: Web Platform & API                       │
│  Study Manager │ Population Builder │ Scenario Designer │ Console   │
│  Results Explorer │ Interview Studio │ Team Collaboration           │
├─────────────────────────────────────────────────────────────────────┤
│                 Layer 4: Continuous Intelligence Loop                │
│  Prediction Registry │ Real Data Ingestion │ Comparison Engine      │
│  Recalibration Pipeline │ Accuracy Tracking                         │
├─────────────────────────────────────────────────────────────────────┤
│               Layer 3: Post-Simulation Interviews                   │
│  Agent Context Builder │ Interview Engine │ Multi-Agent Agents      │
│  Conversation Memory │ Insight Extraction │ Report Generation       │
├─────────────────────────────────────────────────────────────────────┤
│             Layer 2: Social Network Simulation Engine                │
│  Two-Pass Reasoning │ Network Propagation │ Conviction Dynamics     │
│  Memory Traces │ Say-Do Gap │ Timeline Events │ Checkpointing       │
├─────────────────────────────────────────────────────────────────────┤
│              Layer 1: Population Compiler & Sampler                  │
│  Attribute Discovery │ Distribution Hydration │ Dependency Binding  │
│  Statistical Sampling │ Network Generation │ Persona Rendering      │
│  RAG-Grounded Populations (proprietary data ingestion)              │
└─────────────────────────────────────────────────────────────────────┘
```

### 3.2 System Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                         Client (Browser)                          │
│  Next.js 15 + React 19 │ Tailwind CSS 4 │ D3.js │ Recharts      │
│  Three.js/WebGL (network) │ WebSocket client                     │
└──────────────────────┬───────────────────────────────────────────┘
                       │ HTTPS + WSS
┌──────────────────────┴───────────────────────────────────────────┐
│                       API Gateway                                 │
│  FastAPI (Python) │ REST + WebSocket │ JWT Auth │ Rate Limiting   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                  doxia Simulation Engine (Core)             │  │
│  │  PopulationSpec │ ScenarioSpec │ SimulationEngine           │  │
│  │  StateManager │ Reasoning │ Propagation │ Persona           │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │ Interview    │  │ Calibration  │  │ RAG Engine           │   │
│  │ Engine       │  │ Engine       │  │ (vector store +      │   │
│  │ (Layer 3)    │  │ (Layer 4)    │  │  document ingestion) │   │
│  └──────────────┘  └──────────────┘  └──────────────────────┘   │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │ PostgreSQL   │  │ Redis +      │  │ LLM Provider Layer   │   │
│  │ (platform    │  │ Celery       │  │ (OpenAI, Claude,     │   │
│  │  state)      │  │ (job queue)  │  │  Azure, DeepSeek...) │   │
│  └──────────────┘  └──────────────┘  └──────────────────────┘   │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐                              │
│  │ Simulation   │  │ S3/GCS      │                              │
│  │ State Store  │  │ (file       │                              │
│  │ (per-study)  │  │  storage)   │                              │
│  │              │  │             │                              │
│  └──────────────┘  └──────────────┘                              │
└──────────────────────────────────────────────────────────────────┘
```

---

## 4. Feature Specifications

### 4.1 Study Management

**Description**: Central hub for creating, managing, and organizing simulation studies.

**User Stories**:
- As a PM, I can create a new study from a template (Market Research, Policy Analysis, Product Launch) so I don't start from scratch
- As a consultant, I can clone an existing study, change one variable, and compare results side-by-side
- As a team lead, I can see all studies across my team with status (draft, running, complete, archived)

**Data Model**:
```
Study {
  id: uuid
  name: string
  description: string
  template: string | null
  status: "draft" | "configuring" | "sampling" | "ready" | "running" | "paused" | "complete" | "archived"
  owner_id: uuid (FK → User)
  team_id: uuid | null (FK → Team)
  population_spec: PopulationSpec (JSON)
  scenario_spec: ScenarioSpec | null (JSON)
  run_config: SimulationRunConfig | null (JSON)
  study_db_path: string                        -- Path to SQLite study DB
  created_at: datetime
  updated_at: datetime
  completed_at: datetime | null
  cloned_from: uuid | null
  tags: string[]
}
```

**Key Screens**:

| Screen | Description |
|--------|-------------|
| Study Library | Grid/list of all studies with status badges, search, filter by tag/status/date |
| Study Detail | Tabbed view: Population → Network → Scenario → Simulation → Results → Interviews |
| Clone Study | Select study, choose which parts to duplicate (population, scenario, or both), modify variables |
| Compare View | Side-by-side results from two studies with the same population but different scenarios |

**API Endpoints**:
```
POST   /api/studies                       -- Create study
GET    /api/studies                       -- List studies (paginated, filterable)
GET    /api/studies/:id                   -- Get study detail
PATCH  /api/studies/:id                   -- Update study metadata
DELETE /api/studies/:id                   -- Archive study
POST   /api/studies/:id/clone             -- Clone study
GET    /api/studies/:id/compare/:other_id -- Compare two studies
```

---

### 4.2 Population Builder

**Description**: Visual interface for creating and configuring synthetic populations. Guides users through a multi-step builder flow.

**User Stories**:
- As a PM, I can describe my population in natural language ("500 Austin commuters, ages 25-65") and the system discovers relevant attributes
- As a researcher, I can adjust attribute distributions with sliders and see histograms update in real-time
- As a consultant, I can upload proprietary data (CRM export, survey results) to ground my population in real data instead of public statistics

**Workflow**:

```
Step 1: DESCRIBE
  User inputs natural language description
  → System performs sufficiency check
  → Returns: size, geography, agent_focus, sufficiency assessment
  → If insufficient, suggests enrichments

Step 2: DISCOVER ATTRIBUTES
  System discovers scenario-relevant attributes via LLM
  → Returns DiscoveredAttribute list (name, type, category, description, rationale)
  → User can add/remove/edit attributes
  → Visual: attribute cards with drag-and-drop reordering

Step 3: HYDRATE DISTRIBUTIONS
  System researches real-world distributions for each attribute
  → Returns HydratedAttribute list (with Distribution, GroundingInfo)
  → Visual: histogram for each attribute showing distribution shape
  → User can adjust:
    - Normal/Lognormal: mean, std, min, max via sliders
    - Categorical: drag option weights
    - Boolean: probability slider
  → Grounding badges (strong/medium/low) with source citations

Step 4: CONFIGURE DEPENDENCIES
  System detects attribute dependencies
  → Returns SamplingConfig with depends_on, modifiers
  → Visual: dependency graph (DAG) showing which attributes depend on others
  → User can add conditional modifiers (e.g., "if age > 60, increase probability of retired")

Step 5: PREVIEW SAMPLE
  Generate 10-20 preview agents
  → Visual: agent cards with all attributes
  → User inspects for realism before committing to full sample
  → Stats panel: mean, std, distribution overlays vs. target

Step 6: GENERATE FULL SAMPLE
  Run full sampling with household generation, name generation
  → Progress bar with count
  → Persists to study database
  → Stats comparison: target vs. actual distributions
```

**RAG-Grounded Populations (New Capability)**:

At Step 3 (Hydrate), users can upload proprietary data to override or refine LLM-researched distributions:

| Data Source | Format | What It Does |
|------------|--------|-------------|
| CRM/CDP export | CSV | Extracts real attribute distributions from customer data |
| Past survey results | CSV/JSON | Uses actual response distributions instead of LLM estimates |
| Interview transcripts | TXT/PDF | Extracts behavioral themes to calibrate personality/psychographic attributes |
| Behavioral data | CSV | Maps behavioral patterns to population attributes (inspired by Synthetic Users' OCEAN remapping) |

**Implementation**: RAG pipeline ingests uploaded documents into a vector store. During hydration, the hydrator queries the vector store before/alongside LLM research. If proprietary data provides a distribution, it takes precedence over LLM-estimated distributions. Grounding level is automatically upgraded to "strong" with source = "proprietary data."

**Data Model Extension**:
```
StudyDataSource {
  id: uuid
  study_id: uuid (FK → Study)
  name: string
  type: "crm" | "survey" | "interviews" | "behavioral" | "other"
  file_path: string
  file_size: int
  row_count: int | null
  columns: string[] | null
  uploaded_at: datetime
  processing_status: "pending" | "processing" | "ready" | "error"
  vector_store_id: string | null
}
```

**API Endpoints**:
```
POST   /api/studies/:id/population/describe    -- NL description → sufficiency check
POST   /api/studies/:id/population/discover    -- Discover attributes
POST   /api/studies/:id/population/hydrate     -- Hydrate distributions
POST   /api/studies/:id/population/bind        -- Bind dependencies
POST   /api/studies/:id/population/preview     -- Sample 10-20 agents
POST   /api/studies/:id/population/generate    -- Full sampling
GET    /api/studies/:id/population/spec        -- Get current PopulationSpec
PUT    /api/studies/:id/population/spec        -- Update PopulationSpec directly (power users)
POST   /api/studies/:id/population/upload-data -- Upload proprietary data for RAG
GET    /api/studies/:id/population/data-sources -- List uploaded data sources
```

---

### 4.3 Network Visualizer

**Description**: Interactive visualization of the social network connecting agents.

**User Stories**:
- As a PM, I can see how my population is socially connected and identify clusters
- As a researcher, I can color-code nodes by any attribute (income, age, political leaning) to see network segregation
- As a policy analyst, after simulation, I can see how opinions propagated through the network (overlay simulation results on the graph)

**Visualization**:
- **Technology**: WebGL via Three.js or Sigma.js (handles 5,000+ nodes)
- **Layout**: Force-directed (default), circular, hierarchical
- **Node encoding**: Size = degree, Color = user-selected attribute or simulation outcome
- **Edge encoding**: Thickness = weight, Style = edge_type (dashed for weak ties), Color = influence direction
- **Interaction**: Zoom, pan, click-to-inspect agent, hover-to-highlight connections
- **Post-simulation overlay**: Animate opinion propagation timestep-by-timestep (color transitions)

**Key Features**:

| Feature | Description |
|---------|-------------|
| Attribute coloring | Color nodes by any population attribute (categorical → discrete palette, numerical → gradient) |
| Cluster highlighting | Highlight Louvain communities, show modularity score |
| Agent inspection | Click node → sidebar shows full agent profile, all attributes, network metrics (degree, PageRank, betweenness) |
| Edge inspection | Click edge → shows relationship type, weight, influence score, shared attributes |
| Propagation replay | After simulation: timeline scrubber that replays opinion changes on the graph (color = position, size = conviction) |
| Filter | Hide/show agents by attribute values, degree range, cluster membership |
| Network metrics panel | Global stats: avg degree, clustering coefficient, avg path length, modularity, assortativity |

**Data Source**: NetworkResult model (edges, node_metrics, network_metrics).

**API Endpoints**:
```
POST   /api/studies/:id/network/generate       -- Generate network
GET    /api/studies/:id/network                 -- Get network data (edges + metrics)
GET    /api/studies/:id/network/node/:agent_id  -- Get node detail
GET    /api/studies/:id/network/metrics         -- Get network-level metrics
```

---

### 4.4 Scenario Designer

**Description**: Visual tool for defining scenarios, events, exposure channels, outcomes, and timeline.

**User Stories**:
- As a PM, I can describe my scenario in natural language and the system generates the full configuration
- As a consultant, I can add timeline events (e.g., "at day 3, competitor responds with counter-offer") to model multi-stage scenarios
- As a policy analyst, I can define multiple outcome dimensions (support/oppose + likelihood to comply + intensity of response)

**Workflow**:

```
Step 1: DESCRIBE SCENARIO
  Natural language input
  → doxia scenario compiler parses into Event, ExposureChannels, Outcomes
  → User reviews and edits

Step 2: CONFIGURE EVENT
  - Event type: announcement | news | rumor | policy_change | product_launch | emergency | observation
  - Content (what happened)
  - Source (who said it)
  - Credibility (0-1 slider)
  - Ambiguity (0-1 slider)
  - Emotional valence (-1 to +1 slider)

Step 3: CONFIGURE EXPOSURE
  - Channels: broadcast, targeted, organic
  - Rules: who gets exposed, when, with what probability
  - Visual: preview which agents would be exposed at each timestep
  - Seed exposure rate estimation

Step 4: CONFIGURE OUTCOMES
  - Add outcome dimensions:
    - Categorical: "support" | "oppose" | "neutral" (with option_friction per option)
    - Boolean: "will_switch" true/false
    - Float: "willingness_to_pay" 0-100
    - Open-ended: "reasoning" (free text)
  - Each outcome: name, type, description, options/range

Step 5: CONFIGURE TIMELINE (optional)
  - Visual timeline editor: drag event blocks onto timestep positions
  - Each timeline event: timestep, new Event, optional exposure override
  - Preview: "at timestep 3, competitor responds" → "at timestep 7, media coverage increases"

Step 6: CONFIGURE SIMULATION PARAMETERS
  - Max timesteps (1-20)
  - Timestep unit (minute, hour, day, week, month)
  - Stop conditions
  - Fidelity level (low/medium/high) — controls reasoning depth and cost
  - Model selection (fast/strong)
  - Cost estimate (live update as parameters change)
```

**Data Source**: ScenarioSpec model.

**API Endpoints**:
```
POST   /api/studies/:id/scenario/describe      -- NL description → scenario config
GET    /api/studies/:id/scenario                -- Get current ScenarioSpec
PUT    /api/studies/:id/scenario                -- Update ScenarioSpec
POST   /api/studies/:id/scenario/estimate       -- Cost estimation
POST   /api/studies/:id/scenario/validate       -- Validate scenario
```

---

### 4.5 Simulation Console

**Description**: Real-time dashboard showing simulation progress as it runs.

**User Stories**:
- As a PM, I can watch my simulation run in real-time and see opinions form
- As a researcher, I can pause a running simulation, inspect agent states, then resume
- As a consultant, I can monitor cost in real-time and stop if it exceeds budget

**Real-time Data (via WebSocket)**:

Every timestep, the server pushes:
```json
{
  "type": "timestep_update",
  "timestep": 5,
  "exposure_rate": 0.78,
  "position_distribution": {"support": 0.42, "oppose": 0.31, "neutral": 0.27},
  "average_sentiment": 0.12,
  "average_conviction": 0.45,
  "new_exposures": 89,
  "agents_reasoned": 156,
  "shares_occurred": 34,
  "cost_so_far": {"total_usd": 12.45, "tokens_used": 450000}
}
```

Additionally, individual agent reasoning events stream:
```json
{
  "type": "agent_reasoned",
  "agent_id": "a_042",
  "agent_name": "Maria Santos",
  "position": "support",
  "conviction": "firm",
  "reasoning_snippet": "As a daily commuter who spends 45 minutes in traffic..."
}
```

**Dashboard Layout**:

```
┌─────────────────────────────────────────────────────────────────┐
│  SIMULATION: Austin Congestion Tax Study          [Pause] [Stop]│
│  Status: Running │ Timestep 5/10 │ Cost: $12.45                 │
├────────────────────────────┬────────────────────────────────────┤
│                            │                                    │
│  Position Distribution     │  Sentiment Over Time               │
│  ┌─────────────────────┐  │  ┌─────────────────────────────┐   │
│  │ ██████████ 42% Sup  │  │  │  ——— avg sentiment          │   │
│  │ ███████   31% Opp   │  │  │  --- avg conviction          │   │
│  │ █████     27% Neu   │  │  │  ... sentiment variance      │   │
│  └─────────────────────┘  │  └─────────────────────────────┘   │
│                            │                                    │
├────────────────────────────┼────────────────────────────────────┤
│  Exposure Progress         │  Live Agent Feed                   │
│  ▓▓▓▓▓▓▓▓▓▓▓▓░░░ 78%     │  Maria Santos: "As a daily..."    │
│  New this step: +89        │  John Park: "I'm worried about..." │
│  Total reached: 390/500    │  Li Wei: "The $5 fee is nothing.."│
│                            │  [auto-scrolling]                  │
├────────────────────────────┴────────────────────────────────────┤
│  Network Activity (mini-map)                                    │
│  [Simplified network view showing active nodes flashing]        │
└─────────────────────────────────────────────────────────────────┘
```

**Controls**:
- **Pause**: Suspends simulation after current timestep completes. Uses the checkpoint system.
- **Resume**: Continues from checkpoint.
- **Stop**: Terminates early, saves partial results.
- **Speed**: Adjust update frequency (not simulation speed — that's LLM-bound).

**API Endpoints**:
```
POST   /api/studies/:id/simulate/start     -- Start simulation (returns run_id)
POST   /api/studies/:id/simulate/pause     -- Pause at next checkpoint
POST   /api/studies/:id/simulate/resume    -- Resume from checkpoint
POST   /api/studies/:id/simulate/stop      -- Stop immediately
GET    /api/studies/:id/simulate/status     -- Current status + latest timestep summary
WS     /api/studies/:id/simulate/stream    -- WebSocket for real-time updates
```

---

### 4.6 Results Explorer

**Description**: Interactive exploration of simulation outcomes with segmentation, timeline, and export.

**User Stories**:
- As a PM, I can segment results by any attribute (age, income, location) to find at-risk segments
- As a consultant, I can scrub through the timeline to see how opinions evolved over time
- As a researcher, I can export raw data (CSV, JSON) for further analysis in R/Python

**Key Views**:

**A. Summary Dashboard**
- Overall outcome distribution (bar/pie chart)
- Key metrics: exposure rate, average sentiment, average conviction, convergence timestep
- Top insights (auto-generated): "The 25-34 age group is 3x more likely to oppose than 55+"

**B. Segmentation Explorer**
- Select any attribute(s) as segment dimension
- Cross-tabulation table: rows = segments, columns = outcome options, cells = % + count
- Visual: grouped bar chart / stacked bar chart
- Multi-dimension: segment by (age_bracket × income_level) for deep cuts

**C. Timeline Scrubber**
- X-axis: timesteps, Y-axis: position distribution (stacked area chart)
- Overlay: sentiment mean ± variance, conviction trajectory
- Scrub through timesteps; all other views update to show state at that point in time
- Mark timeline events on the axis (new developments mid-simulation)

**D. Agent Inspector**
- Search/filter agents by attributes, outcome, conviction level
- Click agent → full profile:
  - All attributes
  - Position trajectory (per-timestep)
  - Conviction trajectory
  - Public vs. private position comparison (say-do gap visualization)
  - Memory trace (reasoning summaries per timestep)
  - Exposure history (who/when/how they heard about the event)
  - Network connections (who influenced them, who they influenced)
  - Full reasoning text (expandable)
- **"Interview This Agent" button** → opens Layer 3 interview (see 4.7)

**E. Network Overlay**
- Same network visualization as 4.3, but colored by simulation outcome
- Propagation replay: animate how opinions spread through the network
- Highlight: "agents who changed position", "agents influenced by specific peer"

**F. Export**
- CSV: agent-level data (all attributes + outcomes + conviction)
- JSON: full simulation results
- PDF: auto-generated report with charts and key insights
- API: programmatic access to all results data

**Data Source**: SimulationResults, TimestepSummary, AgentState, SegmentAggregate models.

**API Endpoints**:
```
GET    /api/studies/:id/results                   -- Full results summary
GET    /api/studies/:id/results/segments?by=age   -- Segmented results
GET    /api/studies/:id/results/timeline           -- Timeline data
GET    /api/studies/:id/results/agents             -- Agent-level results (paginated)
GET    /api/studies/:id/results/agents/:agent_id   -- Single agent detail
GET    /api/studies/:id/results/export?format=csv  -- Export
GET    /api/studies/:id/results/insights           -- Auto-generated insights
```

---

### 4.7 Post-Simulation Interviews (Layer 3) — THE KILLER FEATURE

**Description**: After a simulation completes, users can open conversational interviews with any agent. The agent responds in-character, grounded in their persona, their full simulation history, the network influences they received, and their conviction trajectory.

**This is the feature nobody else offers.** Synthetic Users conducts interviews without simulation context. Simile and Aaru don't allow interviews at all. doxia.ai offers interviews that are grounded in quantitative simulation — the agent didn't just "imagine" being a 35-year-old Austin commuter, they *lived through* the simulation.

### Why This Feature Matters

| Scenario | Without Interviews | With Post-Simulation Interviews |
|----------|-------------------|-------------------------------|
| 12% of agents switched to opposition | "12% oppose" | Click on a switching agent: "Why did you switch?" → "I was leaning support, but after my neighbor Carlos showed me the cost breakdown and my coworker Priya said she'd avoid downtown entirely, I realized the tax would cost me $25/week. That's my grocery budget." |
| Conviction gap between age groups | "Young people have lower conviction" | Interview a low-conviction 28-year-old: "I see both sides. My friends on Instagram are all against it, but the environmental argument resonates with me. If they added a public transit credit, I'd probably support it." |
| Say-do gap detected | "15% of supporters wouldn't actually comply" | Interview a say-do gap agent: "Publicly I say I support it because my coworkers do, but honestly I'd just drive around downtown. The fine seems hard to enforce." |

### Interview Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Interview Session                      │
│                                                          │
│  User Question                                           │
│  ↓                                                       │
│  ┌────────────────────────────────────────────────┐      │
│  │           Agent Context Builder                 │      │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────┐   │      │
│  │  │ Persona  │ │Simulation│ │ Network      │   │      │
│  │  │ (all     │ │ History  │ │ Influences   │   │      │
│  │  │  attrs + │ │ (memory  │ │ (peer        │   │      │
│  │  │  persona │ │  traces, │ │  opinions,   │   │      │
│  │  │  text)   │ │  position│ │  exposure    │   │      │
│  │  │          │ │  changes,│ │  records,    │   │      │
│  │  │          │ │  convict │ │  propagation │   │      │
│  │  │          │ │  history)│ │  path)       │   │      │
│  │  └──────────┘ └──────────┘ └──────────────┘   │      │
│  │                                                │      │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────┐   │      │
│  │  │ RAG Data │ │Scenario  │ │ Conversation │   │      │
│  │  │ (if user │ │ Context  │ │ History      │   │      │
│  │  │  uploaded│ │ (event,  │ │ (prior turns │   │      │
│  │  │  propri- │ │  timeline│ │  in this     │   │      │
│  │  │  etary   │ │  , back- │ │  interview)  │   │      │
│  │  │  data)   │ │  ground) │ │              │   │      │
│  │  └──────────┘ └──────────┘ └──────────────┘   │      │
│  └────────────────────────────────────────────────┘      │
│  ↓                                                       │
│  ┌────────────────────────────────────────────────┐      │
│  │         Multi-Agent Interview System            │      │
│  │                                                 │      │
│  │  Interviewer Agent: Conducts the interview,     │      │
│  │    asks follow-ups, stays on brief              │      │
│  │                                                 │      │
│  │  Critic Agent: Reviews responses for            │      │
│  │    consistency with simulation history,          │      │
│  │    flags contradictions, suggests probes         │      │
│  │                                                 │      │
│  │  Respondent Agent: The synthetic agent,          │      │
│  │    grounded in full context above                │      │
│  └────────────────────────────────────────────────┘      │
│  ↓                                                       │
│  Agent Response (in-character, grounded in simulation)    │
└─────────────────────────────────────────────────────────┘
```

### Agent Context Document (fed to LLM at interview time)

The context builder assembles the following for each interviewed agent:

```yaml
agent_context:
  # Identity
  name: "Maria Santos"
  persona: |
    Maria is a 34-year-old marketing manager who commutes 45 minutes
    each way from Cedar Park to downtown Austin...
  attributes:
    age: 34
    income: 72000
    commute_method: car
    commute_time_minutes: 45
    political_leaning: moderate
    environmental_concern: moderate
    # ... all population attributes

  # Simulation Experience
  simulation_history:
    initial_exposure:
      timestep: 1
      channel: "local_news"
      reaction: "Concerned about personal cost impact"
    position_trajectory:
      - {timestep: 1, position: "neutral", conviction: "leaning", sentiment: 0.1}
      - {timestep: 3, position: "oppose", conviction: "moderate", sentiment: -0.3}
      - {timestep: 7, position: "oppose", conviction: "firm", sentiment: -0.5}
    key_turning_points:
      - timestep: 3
        trigger: "peer_influence"
        detail: "Neighbor Carlos shared cost analysis showing $25/week impact"
      - timestep: 5
        trigger: "coworker_opinion"
        detail: "Coworker Priya said she'd avoid downtown entirely"

  # Network Context
  network_influences:
    influential_peers:
      - {name: "Carlos Mendez", relationship: "neighbor", position: "strongly_oppose", conviction: "absolute"}
      - {name: "Priya Sharma", relationship: "coworker", position: "oppose", conviction: "firm"}
      - {name: "David Chen", relationship: "online_contact", position: "support", conviction: "leaning"}
    agents_maria_influenced:
      - {name: "Ana Rodriguez", relationship: "friend", changed_from: "neutral", changed_to: "oppose"}

  # Say-Do Gap (if present)
  public_vs_private:
    public_position: "oppose"
    private_position: "oppose"
    public_conviction: "firm"
    private_conviction: "moderate"
    gap_explanation: "Maria publicly voices strong opposition in her social circle, but privately acknowledges some environmental benefits"

  # Memory Traces
  reasoning_excerpts:
    - timestep: 3
      summary: "Reconsidered after Carlos showed her the weekly cost breakdown..."
    - timestep: 7
      summary: "Position solidified after multiple trusted sources confirmed opposition..."
```

### Interview UI

```
┌─────────────────────────────────────────────────────────────────┐
│  Interview: Maria Santos (Agent #042)                   [Close] │
├───────────────────────────────┬─────────────────────────────────┤
│                               │  Agent Profile                   │
│  Chat Interface               │  ┌─────────────────────────┐    │
│                               │  │ Maria Santos, 34         │    │
│  You: Why did you change      │  │ Marketing Manager        │    │
│  your mind about the          │  │ Cedar Park → Downtown    │    │
│  congestion tax?              │  │ Car commuter, 45min      │    │
│                               │  │ Income: $72K             │    │
│  Maria: Honestly, I was       │  │ Political: Moderate      │    │
│  open to it at first. The     │  │                          │    │
│  environmental argument        │  │ Position: Oppose (Firm)  │    │
│  resonated with me — I do     │  │ Sentiment: -0.5          │    │
│  care about air quality.      │  │ Say-Do Gap: Minor        │    │
│  But when my neighbor Carlos  │  └─────────────────────────┘    │
│  showed me the actual cost    │                                  │
│  breakdown — $25 a week,      │  Position Trajectory             │
│  that's $100 a month — I      │  ┌─────────────────────────┐    │
│  started to reconsider.       │  │ Neu → Neu → Opp → ... → │    │
│  Then Priya at work said      │  │ Opp (firm)               │    │
│  she'd just avoid downtown    │  └─────────────────────────┘    │
│  entirely, which would hurt   │                                  │
│  the restaurants I love.      │  Conviction Over Time            │
│  It felt like the city was    │  ┌─────────────────────────┐    │
│  punishing commuters instead  │  │ ▁▂▃▄▅▆▇ (rising)        │    │
│  of improving transit.        │  └─────────────────────────┘    │
│                               │                                  │
│  You: What would change       │  Key Influences                  │
│  your mind?                   │  • Carlos Mendez (neighbor)      │
│                               │    → cost analysis               │
│  Maria: [typing...]           │  • Priya Sharma (coworker)       │
│                               │    → avoidance intent            │
│  ┌─────────────────────┐      │  • David Chen (online)           │
│  │ Type your question...│      │    → weak support               │
│  └─────────────────────┘      │                                  │
│                               │  [Suggest Questions]             │
│                               │  • "How did social media         │
│                               │     influence your view?"        │
│                               │  • "Would a transit credit       │
│                               │     change your position?"       │
│                               │  • "What would you tell the      │
│                               │     mayor?"                      │
└───────────────────────────────┴─────────────────────────────────┘
```

### Batch Interviews

Users can also run **batch interviews** — automated interviews across a filtered set of agents (like Synthetic Users' core product, but grounded in simulation):

```
Batch Interview Config:
  filter: "position = 'oppose' AND conviction >= 'firm'"
  questions:
    - "What is the single biggest reason for your opposition?"
    - "What would change your mind?"
    - "How has your social circle influenced your view?"
  max_agents: 50
  output: thematic analysis + individual transcripts
```

The system interviews 50 agents matching the filter, then generates:
- **Thematic analysis**: top themes across all responses, frequency + example quotes
- **Individual transcripts**: each interview as a chatlog
- **Quantitative summary**: coded responses across all interviews

### Interview Data Model

```
InterviewSession {
  id: uuid
  study_id: uuid (FK → Study)
  agent_id: string
  interviewer_id: uuid (FK → User)
  mode: "interactive" | "batch"
  batch_config: BatchInterviewConfig | null
  status: "active" | "complete"
  messages: InterviewMessage[]
  insights: InterviewInsight[] | null  -- auto-extracted
  created_at: datetime
  completed_at: datetime | null
}

InterviewMessage {
  id: uuid
  session_id: uuid (FK → InterviewSession)
  role: "user" | "agent" | "system"
  content: string
  timestamp: datetime
  metadata: {
    tokens_used: int
    consistency_score: float | null  -- critic agent's assessment
    referenced_memory: string[] | null  -- memory entries used
  }
}

BatchInterviewResult {
  id: uuid
  study_id: uuid (FK → Study)
  config: BatchInterviewConfig
  agent_count: int
  themes: ThematicAnalysis
  transcripts: InterviewSession[]
  quantitative_summary: dict
  created_at: datetime
}
```

**API Endpoints**:
```
POST   /api/studies/:id/interviews                          -- Start interactive interview
POST   /api/studies/:id/interviews/:session_id/message      -- Send message
GET    /api/studies/:id/interviews/:session_id               -- Get interview transcript
POST   /api/studies/:id/interviews/batch                     -- Start batch interview
GET    /api/studies/:id/interviews/batch/:batch_id           -- Get batch results
GET    /api/studies/:id/interviews                           -- List all interviews
POST   /api/studies/:id/interviews/:session_id/insights      -- Extract insights from interview
```

---

### 4.8 Continuous Intelligence Loop (Layer 4)

**Description**: Close the prediction-reality loop. Compare simulation predictions against real-world outcomes, track accuracy over time, and automatically recalibrate models.

**User Stories**:
- As a PM, after launching the feature I simulated, I can upload real outcome data and see how well the simulation predicted reality
- As a consultant, I can build a track record showing "our simulations predicted X, reality was Y, accuracy was Z%"
- As a researcher, I can contribute to the calibration dataset and improve accuracy for future studies

**Workflow**:

```
Step 1: REGISTER PREDICTION
  After simulation completes, system automatically registers:
  - Predicted outcome distribution (e.g., 42% support, 31% oppose, 27% neutral)
  - Predicted segment breakdowns
  - Confidence intervals (from conviction variance)
  - Timestamp + scenario parameters

Step 2: INGEST REAL DATA (post-implementation)
  User uploads actual outcomes:
  - Survey results (CSV)
  - Sales/usage data (CSV)
  - Behavioral analytics (CSV/JSON)
  - Manual entry (form)

Step 3: COMPARE
  System generates comparison report:
  - Prediction vs. reality, overall and by segment
  - Error metrics: MAE, RMSE, correlation
  - Segment-level accuracy: "We nailed the 25-34 age group (2pp error) but missed 55+ by 15pp"
  - Confidence interval hit rate

Step 4: RECALIBRATE (automated)
  Based on comparison:
  - Adjust population distribution parameters where systematic bias detected
  - Adjust propagation parameters (share probability, conviction thresholds)
  - Adjust outcome friction parameters
  - Generate "calibrated" PopulationSpec + SimulationRunConfig for future studies

Step 5: TRACK ACCURACY
  Longitudinal accuracy tracking:
  - Accuracy by study type (pricing, policy, product launch)
  - Accuracy by population segment
  - Accuracy trend over time (improving with more calibration data)
```

**Data Model**:
```
Prediction {
  id: uuid
  study_id: uuid (FK → Study)
  outcome_distributions: dict  -- {outcome_name: {option: percentage}}
  segment_predictions: dict    -- {segment: {outcome: percentage}}
  confidence_intervals: dict
  registered_at: datetime
}

RealOutcome {
  id: uuid
  prediction_id: uuid (FK → Prediction)
  data_source: string
  outcome_distributions: dict
  segment_actuals: dict | null
  uploaded_at: datetime
  sample_size: int | null
}

CalibrationReport {
  id: uuid
  prediction_id: uuid (FK → Prediction)
  real_outcome_id: uuid (FK → RealOutcome)
  overall_error: float  -- MAE
  segment_errors: dict
  correlation: float
  recommendations: string[]
  recalibrated_params: dict | null
  generated_at: datetime
}
```

**API Endpoints**:
```
POST   /api/studies/:id/predictions              -- Register prediction
POST   /api/studies/:id/predictions/:id/actuals  -- Upload real data
GET    /api/studies/:id/predictions/:id/compare   -- Get comparison report
GET    /api/predictions/accuracy                  -- Longitudinal accuracy dashboard
POST   /api/studies/:id/recalibrate               -- Apply recalibration
```

---

### 4.9 Team Collaboration

**Description**: Multi-user workspaces for teams to collaborate on studies.

**Features**:
- **Workspaces**: Team-level grouping of studies
- **Roles**: Owner, Editor, Viewer, Commenter
- **Activity feed**: Who did what, when
- **Comments**: On any study element (population, scenario, results, interview)
- **Templates**: Shared study templates within the team
- **Version history**: Track changes to population specs and scenario configs

---

## 5. Non-Functional Requirements

### 5.1 Performance

| Metric | Target |
|--------|--------|
| Page load (initial) | < 2s |
| Population builder interactions | < 500ms |
| Network visualization (5K nodes) | 60fps |
| Simulation WebSocket latency | < 100ms |
| Interview response time | < 3s |
| Results queries (segmentation) | < 1s |
| API response (general) | < 200ms |

### 5.2 Scalability

| Dimension | Phase 1 Target | Phase 3 Target |
|-----------|---------------|----------------|
| Max agents per study | 5,000 | 50,000 |
| Max concurrent simulations | 10 | 100 |
| Max concurrent interviews | 50 | 500 |
| Study storage | 10GB per study | 100GB per study |
| Users per workspace | 10 | 100 |

### 5.3 Security

| Requirement | Implementation |
|------------|---------------|
| Authentication | Clerk (SSO, MFA, social login) |
| Authorization | Role-based access control per workspace + study |
| Data isolation | Per-study SQLite DBs, per-workspace PostgreSQL schemas |
| API security | JWT tokens, rate limiting, CORS |
| Data at rest | AES-256 encryption |
| Data in transit | TLS 1.3 |
| Compliance | SOC 2 Type II (Phase 2), GDPR (Phase 1) |
| Audit logging | All study modifications logged |
| PII handling | No real PII in simulations — synthetic data only |

### 5.4 Reliability

| Metric | Target |
|--------|--------|
| Uptime | 99.9% |
| Simulation checkpointing | Per-timestep |
| Data durability | 99.999% (PostgreSQL + S3 backups) |
| RTO (Recovery Time Objective) | < 1 hour |
| RPO (Recovery Point Objective) | < 5 minutes |

---

## 6. Technology Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Frontend | Next.js 15 + React 19 | Server components, streaming UI, App Router |
| Styling | Tailwind CSS 4 | Design system consistency, utility-first |
| Network Visualization | Three.js / Sigma.js (WebGL) | Handles 5K+ nodes at 60fps |
| Charts | Recharts / D3.js | Interactive data visualization |
| State Management | Zustand + React Query | Lightweight, server-state-aware |
| Backend API | FastAPI (Python 3.11+) | Native simulation engine integration, async, type-safe |
| WebSocket | FastAPI WebSocket | Real-time simulation streaming |
| Database (Platform) | PostgreSQL 16 | Users, teams, studies metadata |
| Database (Simulation) | SQLite per-study | Per-study isolation, easy backup/export |
| Vector Store (RAG) | pgvector (PostgreSQL extension) | Proprietary data embeddings |
| Job Queue | Redis + Celery | Background simulation execution |
| Auth | Clerk | SSO, MFA, team management |
| Payments | Stripe | Usage-based billing, subscriptions |
| File Storage | S3 / GCS | Uploaded data files, exports |
| Frontend Hosting | Vercel | Edge CDN, zero-config deployment |
| Backend Hosting | AWS ECS / GCP Cloud Run | Container-based, auto-scaling |
| LLM Routing | doxia provider layer | Multi-provider with fallback |
| Monitoring | Datadog / Grafana | Application + infrastructure monitoring |
| Error Tracking | Sentry | Frontend + backend error tracking |

---

## 7. API Design Principles

### 7.1 General Principles
- RESTful for CRUD operations, WebSocket for real-time streaming
- JSON request/response bodies
- Consistent error format: `{"error": {"code": "...", "message": "...", "details": {...}}}`
- Pagination: cursor-based for lists
- Versioning: `/api/v1/...`
- Rate limiting: per-user, per-tier

### 7.2 Authentication
- JWT Bearer tokens (from Clerk)
- API keys for programmatic access (Pro+ plans)
- WebSocket auth via token query parameter

### 7.3 Webhook Events
```
study.created
study.population.generated
study.network.generated
study.simulation.started
study.simulation.completed
study.simulation.failed
study.interview.completed
study.calibration.report_ready
```

---

## 8. Phasing & Roadmap

### Phase 1: MVP (Months 1-4) — "Simulate & Explore"

**Goal**: Web platform that runs population simulations with visual results.

| Feature | Priority | Complexity |
|---------|----------|-----------|
| Study Management (CRUD, templates) | P0 | Medium |
| Population Builder (NL input → visual spec → sample) | P0 | High |
| Scenario Designer (NL input → config → validate) | P0 | High |
| Simulation Console (start/stop + real-time dashboard) | P0 | High |
| Results Explorer (summary + segmentation + timeline) | P0 | High |
| Network Visualizer (static, post-generation) | P1 | Medium |
| Cost Estimator | P1 | Low |
| Auth + basic team management | P0 | Medium |
| Stripe billing (Starter + Pro tiers) | P1 | Medium |

**Not in MVP**: Interviews, RAG, Calibration, Compare view, Batch operations

### Phase 2: Interview Studio (Months 4-7) — "Simulate & Interrogate"

**Goal**: Post-simulation interviews — the killer feature.

| Feature | Priority | Complexity |
|---------|----------|-----------|
| Agent Context Builder | P0 | High |
| Interactive Interview UI | P0 | High |
| Multi-agent interview system (Interviewer + Critic) | P0 | High |
| Batch Interviews | P1 | Medium |
| Thematic Analysis (auto-insights from batch) | P1 | Medium |
| Interview suggested questions | P1 | Low |
| Network propagation replay (animated) | P1 | Medium |
| Agent Inspector with full history | P0 | Medium |

### Phase 3: Data Grounding (Months 7-10) — "Your Data, Our Engine"

**Goal**: RAG-grounded populations and the calibration loop.

| Feature | Priority | Complexity |
|---------|----------|-----------|
| RAG data upload (CRM, surveys, interviews) | P0 | High |
| RAG-grounded population hydration | P0 | High |
| Prediction Registry | P0 | Medium |
| Real Data Ingestion | P0 | Medium |
| Comparison Report | P0 | Medium |
| Recalibration Pipeline | P1 | High |
| Accuracy Dashboard | P1 | Medium |
| Study cloning + Compare View | P1 | Medium |

### Phase 4: Enterprise & Scale (Months 10-14) — "Platform"

| Feature | Priority | Complexity |
|---------|----------|-----------|
| Enterprise SSO (SAML/OIDC) | P0 | Medium |
| SOC 2 Type II compliance | P0 | High |
| Audit logging | P0 | Medium |
| White-label for agencies | P1 | High |
| Public REST API + API keys | P0 | Medium |
| Webhook events | P1 | Low |
| Team collaboration (comments, activity feed) | P1 | Medium |
| State-decomposed prompting (HumanLM) | P1 | High |
| Template marketplace | P2 | Medium |

---

## 9. Success Metrics

### 9.1 Product Metrics

| Metric | Phase 1 Target | Phase 2 Target | Phase 4 Target |
|--------|---------------|---------------|---------------|
| Studies created/month | 100 | 500 | 5,000 |
| Studies completed/month | 50 | 300 | 3,000 |
| Interviews conducted/month | — | 1,000 | 10,000 |
| Average agents per study | 200 | 500 | 1,000 |
| Study completion rate | 40% | 60% | 75% |
| Time to first result | < 30 min | < 20 min | < 10 min |
| NPS | > 30 | > 45 | > 60 |

### 9.2 Business Metrics

| Metric | Y1 | Y2 | Y3 |
|--------|-----|-----|-----|
| Registered users | 1,000 | 5,000 | 20,000 |
| Paying customers | 50 | 200 | 500 |
| MRR | $15K | $80K | $300K |
| Gross margin | 70% | 75% | 80% |
| Monthly churn | 7% | 5% | 3% |
| Net revenue retention | 110% | 120% | 130% |

### 9.3 Quality Metrics

| Metric | Target |
|--------|--------|
| Simulation accuracy (vs. ground truth) | > 75% of studies within 10pp of reality |
| Interview consistency (critic agent score) | > 85% |
| Platform uptime | 99.9% |
| P95 API response time | < 500ms |
| Simulation failure rate | < 2% |

---

## 10. Open Questions & Decisions Needed

| # | Question | Options | Recommendation |
|---|----------|---------|---------------|
| 1 | **Interview LLM model** | Same as simulation strong model vs. dedicated interview model | Same model initially; switch to fine-tuned interview model in Phase 3 |
| 2 | **RAG vector store** | pgvector (simpler) vs. Pinecone/Weaviate (more features) | pgvector — keeps infrastructure simple, sufficient for per-study data volumes |
| 3 | **Network visualization library** | Three.js (custom, flexible) vs. Sigma.js (graph-specific) vs. Cytoscape.js (mature) | Sigma.js — purpose-built for large graph visualization, good WebGL performance |
| 4 | **Batch interview concurrency** | Sequential vs. parallel (how many simultaneous LLM calls) | Parallel with configurable concurrency (default 10), built-in rate limiter |
| 5 | **Study DB architecture** | One SQLite per study (current) vs. migrate to PostgreSQL | Keep SQLite per study — excellent isolation, easy backup/export. PostgreSQL for platform state only. |
| 6 | **Critic agent implementation** | Separate LLM call vs. post-processing validation | Separate LLM call — more expensive but catches inconsistencies the respondent agent can't self-detect |
| 7 | **HumanLM integration timing** | Phase 2 (with interviews) vs. Phase 4 (with enterprise) | Phase 4 — state decomposition is an enhancement, not a prerequisite for interviews |
| 8 | **Pricing for interviews** | Included in plan vs. separate credit pool | Included in plan credits — interviews are cheaper than simulation reasoning (1 agent vs. N agents per timestep) |

---

## Appendix A: Data Flow Diagram

```
USER INPUT                    DOXIA ENGINE                        PLATFORM OUTPUT
─────────                     ────────────                        ───────────────

"500 Austin        ┌─────────────────────┐
 commuters"   ──→  │  Population Builder │
                   │  Sufficiency check  │  ──→  PopulationSpec
                   │  Attribute discovery│       ↓
                   │  Distribution       │       Visual Distribution Editor
                   │  hydration          │       ↓
                   └─────────────────────┘       User Adjustments
                                                  ↓
                   ┌─────────────────────┐
Upload CRM    ──→  │  RAG Engine         │
data               │  embed → vectorize  │  ──→  Grounded Distributions
                   │  → override hydrator│
                   └─────────────────────┘
                                                  ↓
                   ┌─────────────────────┐
                   │  Sampling Engine    │  ──→  500 Agents
                   │  + household gen    │       ↓
                   │  + name gen         │       Agent Preview Cards
                   └─────────────────────┘
                                                  ↓
                   ┌─────────────────────┐
                   │  Network Generator  │  ──→  NetworkResult
                   │  similarity → edges │       ↓
                   │  calibration        │       WebGL Network Graph
                   └─────────────────────┘
                                                  ↓
"$5 congestion     ┌─────────────────────┐
 tax"         ──→  │  Scenario Compiler  │  ──→  ScenarioSpec
                   │  parse → exposure   │       ↓
                   │  → outcomes         │       Visual Scenario Editor
                   └─────────────────────┘
                                                  ↓
                   ┌─────────────────────┐
                   │  Simulation Engine  │  ──→  WebSocket: real-time updates
                   │  for each timestep: │       ↓
                   │    expose           │       Live Dashboard
                   │    reason (2-pass)  │       ↓
                   │    propagate        │       Live Agent Feed
                   │    checkpoint       │       ↓
                   └─────────────────────┘       Cost Meter
                                                  ↓
                   ┌─────────────────────┐
                   │  Results Engine     │  ──→  Results Explorer
                   │  segmentation       │       ↓
                   │  timeline           │       Charts, Tables, Exports
                   └─────────────────────┘
                                                  ↓
                   ┌─────────────────────┐
Click agent   ──→  │  Interview Engine   │  ──→  Chat Interface
                   │  (Layer 3)          │       ↓
"Why did you       │  context builder    │       Agent responds in-character
 switch?"          │  multi-agent system │       grounded in simulation
                   └─────────────────────┘
                                                  ↓
Upload real        ┌─────────────────────┐
outcomes      ──→  │  Calibration Engine │  ──→  Comparison Report
                   │  (Layer 4)          │       ↓
                   │  compare → report   │       Accuracy Dashboard
                   │  → recalibrate      │       ↓
                   └─────────────────────┘       Improved Future Simulations
```

---

## Appendix B: Interview Prompt Template (Layer 3)

```
You are {agent_name}, a {age}-year-old {occupation} living in {location}.

## Your Identity
{persona_text}

## What Happened To You
You were part of a population that experienced the following event:
"{event_content}"

## Your Journey Through This Event

### Initial Reaction (Timestep {first_exposure_timestep})
You first heard about this through {exposure_channel}.
Your initial reaction: {initial_reasoning_summary}

### How Your View Evolved
{for each position_change in trajectory}
At timestep {timestep}: {reasoning_summary}
  Influenced by: {peer_influences_at_timestep}
  Your conviction went from {prev_conviction} to {new_conviction}
{end for}

### Where You Ended Up
Position: {final_position} (conviction: {final_conviction})
Public statement: "{public_statement}"
{if say_do_gap}
Note: Publicly you say "{public_position}" but privately you feel "{private_position}".
This gap exists because: {gap_context}
{end if}

### People Who Influenced You
{for each influential_peer}
- {peer_name} ({relationship}): They said "{peer_public_statement}" and were {peer_conviction} in their {peer_position} position
{end for}

### People You Influenced
{for each influenced_agent}
- {agent_name}: Changed from {from_position} to {to_position} partly because of your views
{end for}

## Conversation Rules
- Respond as {agent_name} would, based on your persona and simulation experience
- Reference specific moments from your simulation journey when relevant
- If asked about things outside your simulation experience, respond based on your persona attributes
- Maintain consistency with your recorded positions and reasoning
- If you have a say-do gap, reveal it gradually — don't volunteer it unless probed
- Show emotional authenticity consistent with your sentiment trajectory
- You may reference specific people who influenced you by name

## Current Conversation
{conversation_history}

User: {user_message}
{agent_name}:
```

---

*doxia.ai — Predict what will happen. Understand why. Validate with real data.*
