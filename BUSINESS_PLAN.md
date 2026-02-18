# doxia.ai — Business Plan

**Predictive Population Intelligence Platform**

Version 1.0 | February 2026

---

## Executive Summary

**doxia.ai** is a SaaS platform that enables organizations to simulate how any population will respond to any scenario — before it happens. Built on the Extropy engine, doxia.ai replaces traditional market research surveys and focus groups with statistically grounded, socially connected, temporally evolving AI agent simulations.

Unlike competitors that simply wrap LLMs in persona prompts to answer interview questions (Synthetic Users, Aaru, Yabble), doxia.ai simulates **emergent population behavior**: agents reason individually, influence each other through social networks, update their beliefs over time, and produce distributional outcomes that no single-agent interview can capture.

**The category is validated and massively funded.** Simile raised $100M in a Series A from Index Ventures (Feb 2026) — founded by the Stanford team behind the "Generative Agents" paper and the term "foundation model." Aaru raised at a $1B headline valuation (Dec 2025, Redpoint Ventures). Combined: **$1.1B+ deployed into synthetic human simulation in 3 months.** Qualtrics reports 52% of enterprise users already replace human respondents with synthetic data. Both a16z and Foundation Capital have published investment theses predicting generative AI will transform the $140B market research industry. But every existing product treats respondents as isolated individuals — none simulate the social dynamics that actually drive real-world outcomes.

**doxia.ai is the first platform to offer population simulation, not synthetic surveys.**

### Key Numbers

| Metric | Value |
|--------|-------|
| TAM (Global Market Research) | $140B (HBR, a16z, Foundation Capital) |
| SAM (AI-Powered Research Tools) | $5-10B (2025), $20-30B (2030) |
| SOM (Synthetic/Simulated Research) | $200-500M (2025), $1-2B (2030) |
| Simile Series A (Index Ventures) | $100M (Feb 2026) |
| Aaru valuation (Redpoint Ventures) | $1B (Dec 2025) |
| Combined category funding (3 months) | $1.1B+ |
| Extropy validation | 12 studies vs. real ground truth, 9/12 pass |
| Cost vs. traditional research | 10-50x cheaper |
| Speed vs. traditional research | 100x faster |
| Core differentiator | Social network simulation + temporal evolution |

---

## 1. Problem

### The Market Research Industry Is Broken

**$90B spent annually on market research** — and it's slow, expensive, and often wrong.

| Problem | Traditional Research | Current AI Tools |
|---------|---------------------|-----------------|
| **Speed** | Weeks to months | Minutes (but shallow) |
| **Cost** | $15K-$50K per study | $2-$27 per interview |
| **Social dynamics** | Not captured | Not simulated |
| **Temporal evolution** | Snapshot only | Snapshot only |
| **Network effects** | Ignored | Ignored |
| **Methodology transparency** | Varies | Black box |

### What Current AI Tools Get Wrong

Every competitor — Simile, Synthetic Users, Aaru, Ditto, Qualtrics Edge — commits the same fundamental error: **they treat respondents as isolated individuals.**

In reality, people don't form opinions in isolation. They:
- **Talk to their neighbors** about the new congestion tax
- **See their friends' reactions** to a product launch on social media
- **Update their beliefs** after hearing the same message from multiple trusted sources
- **Resist changing positions** once they've committed publicly

None of this is captured by "interview a synthetic persona." Even Columbia Business School's Digital Twins Initiative — which created 2,000+ digital twins with 88% relative accuracy — replicated only ~50% of behavioral economics effects, concluding that "digital twins show promise, but are not fully ready for prime time yet." The fundamental issue: individual accuracy is necessary but insufficient. Real-world outcomes emerge from **population dynamics**.

### The Gap

> "People influence one another's choices through social proof, peer pressure, and group dynamics, and simulated individuals typically don't model multiuser interactions."
> — ACM Interactions, 2025

> "Current synthetic user simulations... lack the social dynamics that drive real-world decision-making."
> — Nielsen Norman Group, 2025

### Four Strategic Gaps Nobody Fills

1. **Nobody combines interviews + simulation.** Synthetic Users lets you talk to agents but doesn't simulate population dynamics. Extropy simulates populations but you never "talk" to an agent. Simile is a black box. *Imagine*: run a simulation, see 12% churn, then click on an at-risk agent and ask "why did you cancel?" — grounded in their simulation history.

2. **Nobody closes the loop with real data.** All products are fire-and-forget. Nobody offers: predict → implement → measure real outcomes → recalibrate the model. This feedback loop transforms a research tool into a **continuous predictive intelligence system**.

3. **The say-do gap is underexploited.** The difference between what people say and what they do is where all the value lies — in boycotts, politics, pricing. Extropy already models public vs. private positions, but no product makes this the central feature.

4. **Nobody combines proprietary data + transparent simulation.** Simile has proprietary data but is a black box. Extropy is transparent but uses public data. Synthetic Users has RAG but doesn't simulate. The combination remains unowned.

**doxia.ai fills all four gaps.**

---

## 2. Solution

### doxia.ai: Simulation, Not Surveys

doxia.ai is a web platform that lets anyone — product managers, policy analysts, consultants, political strategists, researchers — simulate how a population will respond to any scenario.

### How It Works (User Experience)

```
1. DESCRIBE     → "500 Austin commuters, ages 25-65"
2. CONFIGURE    → Add scenario: "$5 congestion tax on downtown driving"
3. SIMULATE     → Watch opinions form and propagate across 10 timesteps
4. ANALYZE      → Explore results by segment, network cluster, and timeline
```

### Platform vs. CLI: The UI Vision

The current Extropy engine runs as a Python CLI. doxia.ai wraps this engine in a modern web application that makes simulation accessible to non-technical users.

| Capability | CLI (Extropy) | UI (doxia.ai) |
|-----------|---------------|---------------|
| Population creation | `extropy spec "..."` | Visual builder with distribution previews |
| Attribute configuration | YAML editing | Drag-and-drop attribute cards with real-time distribution charts |
| Network visualization | JSON output | Interactive force-directed graph (zoom, filter, inspect agents) |
| Scenario definition | `extropy scenario "..."` | Guided wizard with event type selection, exposure channel config |
| Simulation execution | `extropy simulate` | Real-time dashboard with live progress, agent reasoning feed |
| Results exploration | `extropy results --segment` | Interactive segmentation explorer, filterable charts, export |
| Cost estimation | `extropy estimate` | Live cost calculator that updates as parameters change |
| Collaboration | Single user | Teams, shared studies, commenting, version history |
| History & comparison | Manual file management | Study library, A/B scenario comparison, saved templates |

### UI Product Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    doxia.ai Web Platform                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Study    │  │Population│  │ Scenario │  │Simulation│   │
│  │ Manager  │  │ Builder  │  │ Designer │  │ Console  │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │              │              │              │         │
│  ┌────┴──────────────┴──────────────┴──────────────┴─────┐  │
│  │              Results & Analytics Dashboard             │  │
│  │  ┌─────────┐ ┌──────────┐ ┌─────────┐ ┌───────────┐  │  │
│  │  │Segment  │ │ Network  │ │Timeline │ │  Agent    │  │  │
│  │  │Explorer │ │ Viz      │ │ View    │ │  Inspector│  │  │
│  │  └─────────┘ └──────────┘ └─────────┘ └───────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                     API Gateway (REST + WebSocket)            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Extropy Simulation Engine                 │   │
│  │  Population │ Network │ Scenario │ Simulation │ Results│   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌───────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ LLM Layer │  │ State DB │  │ Job Queue│  │ Auth/Team│  │
│  │(multi-prov)│  │ (Postgres)│  │ (Redis)  │  │ (Clerk)  │  │
│  └───────────┘  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Key UI Screens

**1. Study Dashboard**
- Library of all studies with status (draft, running, complete)
- Quick-create from templates (Market Research, Policy Analysis, Product Launch)
- Clone & compare: duplicate a study, change one variable, compare results

**2. Population Builder**
- Natural language input → AI-discovered attributes
- Visual distribution editor: adjust distributions with sliders, see histograms update in real-time
- Dependency graph: see which attributes depend on others
- Sample preview: generate 10 preview agents to inspect before committing

**3. Network Visualizer**
- Force-directed graph rendered with WebGL (handles 1000+ nodes)
- Color-coded by any attribute (income, age, sentiment)
- Click any agent to inspect their full profile
- Edge types shown with different line styles (partner, coworker, neighbor)

**4. Scenario Designer**
- Event builder: drag event blocks onto a timeline
- Exposure channel config: broadcast, targeted, organic with visual rule builder
- Outcome specification: choose outcome type (categorical, boolean, float, open-ended)
- Preview mode: see which agents would be exposed at each timestep

**5. Simulation Console**
- Real-time progress: exposure rate, position distribution, active agents
- Live agent feed: watch individual reasoning traces as they happen
- Pause/resume controls
- Cost meter updating in real-time

**6. Results Explorer**
- Segmentation: slice results by any attribute combination
- Timeline scrubber: drag through timesteps to see opinion evolution
- Network overlay: see how opinions propagated through the network
- Export: CSV, JSON, PDF report, API access

---

## 3. Technology & Architecture

### The Extropy Engine (Core IP)

The simulation engine is the technological moat. It implements:

**Population Construction**
- LLM-powered attribute discovery with sufficiency checking
- Statistical distributions sourced from real-world data (census, surveys, published research)
- Attribute dependency resolution (topological sorting)
- Household generation with correlated partners
- Culturally-appropriate name generation

**Social Network Generation**
- Structural edges (partner, household, coworker, neighbor, congregation)
- Similarity-based edges with weighted connections
- Small-world topology properties
- Directional influence scores

**Two-Pass LLM Reasoning**
- Pass 1 (Role-play): Agent reasons about the scenario in character with full context
- Pass 2 (Classification): Structured extraction of position, sentiment, conviction
- Eliminates central tendency bias that plagues single-pass approaches
- **Roadmap: State-Decomposed Prompting** — Inspired by Stanford's HumanLM paper (16.3% improvement over baselines), we will evolve to explicitly generate 6 psychological dimensions (Belief, Goal, Emotion, Value, Stance, Communication) *before* reasoning, not extract them *after*. This architecturally enforces the say-do gap (Stance vs. Belief/Value) and enables psychologically consistent agents across timesteps. Maps directly to Extropy's existing public/private position model.

**Network Propagation**
- Conviction-gated sharing (uncertain agents don't propagate)
- Flip resistance (firm agents resist changing position)
- Bounded confidence dynamics
- Sliding-window memory traces

**Temporal Evolution**
- Multi-timestep simulation with checkpointing
- Timeline events (new developments mid-simulation)
- Early stopping detection
- Progressive exposure tracking

### Multi-Provider LLM Architecture

| Provider | Models | Use Case |
|----------|--------|----------|
| OpenAI | GPT-5, GPT-5-mini | Default, highest throughput |
| Anthropic | Claude Sonnet 4.5, Haiku 4.5 | Best reasoning quality |
| Azure OpenAI | GPT-5 (Azure-hosted) | Enterprise compliance |
| DeepSeek | DeepSeek Chat | Cost optimization |
| OpenRouter | Multi-model | Flexibility |
| Together.ai | Open models | Research/academic |
| Groq | Fast inference | Low-latency applications |

### Platform Technology Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Frontend | Next.js 15 + React 19 | Server components, streaming UI |
| Styling | Tailwind CSS 4 | Design system consistency |
| Visualization | D3.js + Three.js/WebGL | Network graphs at scale |
| Charts | Recharts | Segment analysis, timelines |
| Backend API | FastAPI (Python) | Native Extropy integration |
| WebSocket | FastAPI WebSocket | Real-time simulation streaming |
| Database | PostgreSQL | Study data, user management |
| Simulation State | SQLite (per-study) | Extropy engine compatibility |
| Job Queue | Redis + Celery | Background simulation execution |
| Auth | Clerk | Teams, SSO, enterprise auth |
| Payments | Stripe | Usage-based billing |
| Hosting | Vercel (frontend) + AWS/GCP (engine) | Edge + compute separation |
| LLM Routing | Internal (Extropy provider layer) | Multi-provider with fallback |

### API Design

```
POST   /api/studies                  # Create study
GET    /api/studies/:id              # Get study details
POST   /api/studies/:id/population   # Generate population spec
PUT    /api/studies/:id/population   # Edit population spec
POST   /api/studies/:id/sample       # Sample agents
POST   /api/studies/:id/network      # Generate network
POST   /api/studies/:id/scenario     # Define scenario
POST   /api/studies/:id/simulate     # Start simulation
GET    /api/studies/:id/simulate/ws  # WebSocket for live progress
POST   /api/studies/:id/stop         # Stop simulation
GET    /api/studies/:id/results      # Get results
GET    /api/studies/:id/results/segment?by=income  # Segmented results
GET    /api/studies/:id/agents/:id   # Agent detail
POST   /api/studies/:id/estimate     # Cost estimation
POST   /api/studies/:id/clone        # Clone study for A/B testing
```

---

## 4. Market Analysis

### Market Size

| Level | 2025 | 2030 | CAGR |
|-------|------|------|------|
| **TAM** — Global Market Research | $90-140B | $110-160B | 3.8-4.4% |
| **SAM** — AI-Powered Research Tools | $5-10B | $20-30B | ~25% |
| **SOM** — Synthetic/Simulated Research | $200-500M | $1-2B | ~35-40% |

### Competitive Landscape

#### Tier 1: Direct Competitors (Population Simulation / Digital Twins)

| Company | Funding | Approach | Weakness vs. doxia.ai |
|---------|---------|----------|----------------------|
| **Simile** | $100M Series A (Index Ventures, Feb 2026) | Digital twins from real interviews, proprietary foundation model. Stanford founders (Generative Agents paper). Clients: CVS Health, Wealthfront, Banco Itau, Suntory, Telstra/Accenture. Gallup partnership. | Complete black box — no auditable methodology, no public benchmark, no reproducibility |
| **Aaru** | $1B valuation (Redpoint, Dec 2025) | Enterprise synthetic research. EY recreated Global Wealth Report in 1 day (90% median correlation). Predicted NYC Democratic primary. | Primarily financial services vertical, no documented social network or temporal dynamics, black box |
| **Electric Twin** | £10M (Atomico, LocalGlobe. Angels: Marc Andreessen, Cal Henderson/Slack) | Synthetic audiences from real surveys + LLMs. 40K+ evaluations across 155 countries. Founders: Dr. Ben Warner (former UK PM digital adviser) + Alex Cooper (Downing Street, COVID response). | Young company, limited technical documentation, no simulation engine |

#### Tier 2: Synthetic Interviews / Personas

| Company | Funding | Approach | Weakness vs. doxia.ai |
|---------|---------|----------|----------------------|
| **Synthetic Users** | Bootstrapped. SOC 2. LA/Lisbon/London. | Multi-agent interviews (Router + LLM ensemble + OCEAN personality + RAG). $2-27/interview. Gartner recognized leader. | Isolated respondents, no population dynamics, no temporal simulation |
| **Ditto** | Undisclosed (Harvard MBA/Cambridge founder, YC alum) | 300K+ pre-built personas, 50+ countries. 92% overlap with focus groups (50+ parallel studies). Figma/Canva/Framer integrations. | $50-75K/year. No social simulation, no temporal dynamics, census-grounded but static |
| **Artificial Societies** | Undisclosed | 500K+ AI personas from social media data. 80%+ social media prediction accuracy. $40/month unlimited. | Narrow social media focus, no scenario simulation, no network propagation |
| **SYMAR** (formerly OpinioAI) | Undisclosed. Czech Republic/EU. | Synthetic surveys + focus groups. Native GDPR. Academic partnerships. 90-95% cost reduction claim. | Smaller scale, no simulation engine, survey paradigm |

#### Tier 3: Adjacent / Incumbent Players

| Company | Funding | Approach |
|---------|---------|----------|
| **Qualtrics Edge** | Public ($8B+) | Synthetic respondents as toggle inside largest survey platform. 25+ years of data. |
| **Outset.ai** | $30M Series B | AI-moderated interviews with *real* humans (not synthetic). |
| **DoppelIQ** | Undisclosed. India. | Customer digital twins from first-party CRM/CDP data. Continuous twin evolution. 80%+ accuracy (own claim). |

#### doxia.ai Positioning Matrix

| Capability | Simile | Synthetic Users | Aaru | Ditto | **doxia.ai** |
|-----------|--------|----------------|------|-------|------------|
| Statistical population grounding | Proprietary data | No | Partial | Census-based | **Yes (distributions + sources)** |
| Social network simulation | Not documented | No | No | No | **Yes** |
| Temporal evolution (multi-timestep) | Not documented | No | No | No | **Yes** |
| Agent memory & conviction | Not documented | No | No | No | **Yes** |
| Two-pass reasoning | Proprietary | No | Unknown | No | **Yes (open)** |
| Network propagation | Not documented | No | No | No | **Yes** |
| Say-do gap modeling | Not documented | No | No | No | **Yes** |
| Interactive agent interviews | No | Yes | No | No | **Planned (post-simulation)** |
| RAG / proprietary data | Yes | Yes | Partial | No | **Planned** |
| Open / auditable methodology | No (black box) | Partial | No | No | **Yes (full)** |
| Public benchmark vs. ground truth | No | SOP 85-92% | 90% correlation (1 study) | 92% focus group overlap | **12 studies, 9/12 pass** |
| Speed (per study) | Not documented | Minutes | Not documented | Minutes | Minutes-Hours |
| Pricing | Enterprise (est. $100K+/yr) | $2-27/interview | Enterprise | $50-75K/year | **Free tier + $199-499/mo** |

### Extropy Validation: 12 Studies vs. Real Ground Truth

| Study | Ground Truth | Extropy Prediction | Result |
|-------|-------------|-------------------|--------|
| Netflix Password Sharing | >80% retention | 94.2% | Pass |
| Bud Light Boycott | 80-90% continued buying | 85.8% | Pass |
| Spotify Price Hike | 95-98% retention | 95.8% | Pass |
| NYC Congestion Pricing | 15-20% support | 48.3% | Miss |
| *+ 8 additional studies* | — | — | *6 pass, 2 miss* |

This is the **only reproducible public benchmark** in the entire market. All artifacts (YAML specs, seeds, configs) are publicly available.

### Market Validation Signals

1. **Simile's $100M Series A** (Feb 2026, Index Ventures) — "market pull comparable to the early days of Wiz" (Shardul Shah, Index)
2. **Aaru's $1B valuation** (Dec 2025, Redpoint) — EY recreated 6-month Global Wealth Report in 1 day
3. **$1.1B+ combined funding in 3 months** — fastest-growing AI category since code generation
4. **a16z investment thesis**: published thesis predicting AI transforms $140B market research industry
5. **Foundation Capital thesis**: published investment framework for AI user research
6. **52% of Qualtrics users** already fully replace human input with synthetic in some cases
7. **71% of market researchers** agree synthetic responses will dominate data collection within 3 years
8. **Columbia DTI** (academic, open-source): 2,000+ digital twins with 88% relative accuracy — validates the approach
9. **YouGov acquired Yabble** for $5.75M — proves M&A interest but also that undifferentiated tools are undervalued

---

## 5. Business Model

### Pricing Architecture: Usage-Based SaaS

doxia.ai uses a **platform subscription + simulation credits** model that aligns revenue with value delivered.

#### Tier Structure

| Plan | Monthly Price | Included Credits | Extra Credits | Target User |
|------|-------------|-----------------|---------------|-------------|
| **Starter** | $0 (free) | 5 studies/mo, 100 agents max | N/A | Individual researchers, evaluators |
| **Pro** | $199/mo | 20 studies/mo, 1,000 agents max | $0.02/agent-timestep | Product teams, small consultancies |
| **Team** | $499/mo (up to 5 seats) | 50 studies/mo, 5,000 agents max | $0.015/agent-timestep | Mid-market teams, agencies |
| **Enterprise** | Custom | Unlimited | Custom volume pricing | Large consultancies, policy orgs |

#### Credit Economics

A "credit" maps to **one agent reasoning through one timestep**. This is the atomic unit of simulation work and directly correlates with LLM API cost.

| Simulation Size | Agents | Timesteps | Credits Used | Estimated LLM Cost | Price to User |
|----------------|--------|-----------|-------------|-------------------|---------------|
| Quick pulse | 100 | 3 | 300 | $0.45 | $6.00 |
| Standard study | 500 | 5 | 2,500 | $3.75 | $50.00 |
| Deep study | 1,000 | 10 | 10,000 | $15.00 | $200.00 |
| Enterprise study | 5,000 | 10 | 50,000 | $75.00 | $750.00 |

**Gross margin target: 75-80%** (4-5x markup on LLM API costs)

#### Revenue Model Comparison

| Metric | vs. Traditional Research | vs. Synthetic Users | vs. Aaru |
|--------|------------------------|--------------------|---------|
| Cost per study | $50-$750 | Similar | Lower |
| Depth per study | 10-100x deeper | 10-50x deeper | 5-10x deeper |
| Time to results | Minutes-hours | Similar | Similar |
| Network effects captured | Yes (unique) | No | No |
| Temporal dynamics | Yes (unique) | No | No |

### Revenue Projections

| Year | MRR | ARR | Customers | Avg. Revenue/Customer |
|------|-----|-----|-----------|----------------------|
| Y1 (2026) | $15K | $180K | 50 | $300/mo |
| Y2 (2027) | $80K | $960K | 200 | $400/mo |
| Y3 (2028) | $300K | $3.6M | 500 | $600/mo |
| Y4 (2029) | $800K | $9.6M | 1,000 | $800/mo |
| Y5 (2030) | $2M | $24M | 2,000 | $1,000/mo |

**Assumptions:**
- Average 30% plan upgrade rate year-over-year
- 5% monthly churn (improving to 3% as product matures)
- Enterprise customers from Y2 onward ($2K-$10K/mo)
- Usage growth within accounts drives revenue expansion (net revenue retention 120%+)

### Additional Revenue Streams

1. **API Access** — Developers integrate simulation into their own products ($0.03/agent-timestep)
2. **Custom Model Training** — Fine-tuned models for specific industries ($10K-$50K)
3. **Managed Studies** — White-glove service for enterprise clients ($5K-$25K per study)
4. **Academic Licenses** — Discounted access for universities ($49/mo per researcher)
5. **Marketplace** — Community-created population templates and scenario templates (rev share)

---

## 6. Go-to-Market Strategy

### Phase 1: Developer-Led Growth (Months 1-6)

**"Win the builders first"**

- Open-source Extropy CLI remains free and maintained
- doxia.ai platform launched as the "managed Extropy" with UI
- Content marketing: simulation case studies, methodology papers
- Developer community: Discord, GitHub Discussions
- Conference talks: NeurIPS, CHI, AAAI (academic credibility)

**Key channels:**
- GitHub → CLI users → doxia.ai conversion
- Twitter/X: simulation results as viral content (opinion maps, network visualizations)
- Blog: "We simulated [topic] with 1,000 AI agents" content series
- Product Hunt launch

**Target metrics:**
- 500 CLI users
- 50 platform sign-ups
- 10 paying customers
- 3 case studies published

### Phase 2: Vertical Penetration (Months 6-18)

**"Own three verticals"**

| Vertical | Entry Point | Champion | Expansion |
|----------|------------|----------|-----------|
| **Consulting** | "Pre-test client recommendations" | Associate/Manager | Firm-wide license |
| **Policy** | "Model constituent response" | Policy analyst | Department adoption |
| **Product** | "Simulate launch scenarios" | Product manager | Team rollout |

**Key activities:**
- Partnership with 2-3 consulting firms (pilot programs)
- Integration with existing research tools (Qualtrics data import, SurveyMonkey enrichment)
- Case study pipeline: 1 new study per month with named customer
- SOC 2 Type II compliance for enterprise sales

**Target metrics:**
- 200 paying customers
- $80K MRR
- 3 enterprise contracts ($2K+/mo)
- 90% customer satisfaction score

### Phase 3: Platform Expansion (Months 18-36)

**"Become the simulation infrastructure"**

- API-first platform for developers building on top of doxia.ai
- Marketplace for population and scenario templates
- Integration ecosystem: Slack, Notion, Tableau, Power BI
- White-label offering for research agencies
- International expansion (multi-language population support)

---

## 7. Competitive Moat & Defensibility

### Why Simile's $100M Doesn't Kill Us

Simile is the most formidable competitor — Stanford pedigree, Index Ventures backing, Fortune 500 clients. But their strategy has a structural weakness: **Simile is a black box.** No public benchmark, no reproducible methodology, no auditable artifacts. For any customer who cares about *why* a prediction was made (regulators, academics, consultancies defending recommendations), Simile's opacity is a dealbreaker. doxia.ai is the "auditable alternative" — Simile for people who need to show their work.

Additionally, Simile builds digital twins of *real* individuals from interviews and transactions. doxia.ai creates *synthetic* populations from statistical distributions. These are complementary paradigms — Simile excels when you have access to real customer data, doxia.ai excels when you need to simulate populations you don't yet have access to (new markets, policy proposals, hypothetical scenarios).

### Technical Moat

1. **Two-Pass Reasoning Architecture** — Methodology that produces more authentic agent behavior than single-pass approaches. Evolving toward HumanLM-style state decomposition (6 psychological dimensions). Requires deep LLM orchestration expertise to replicate.

2. **Network Propagation Engine** — Conviction-gated sharing, bounded confidence dynamics, and flip resistance create emergent social behavior that cannot be approximated with prompt engineering alone. **No competitor in the market replicates this.**

3. **Statistical Population Grounding** — Attribute discovery with sufficiency checking, real-world distribution sourcing, and dependency-aware sampling. Produces populations that withstand academic scrutiny.

4. **Temporal Memory System** — Agents maintain sliding-window memory traces and emotional trajectories across timesteps. This statefulness is architecturally complex and fundamentally different from stateless Q&A.

5. **Say-Do Gap Architecture** — Explicit modeling of public vs. private positions, convictions, and sentiments. The difference between stated preference and actual behavior is where all the value lies in boycotts, politics, and pricing decisions. **No competitor architecturally enforces this.**

### 5-Layer Product Vision (Strategic Moat)

Each layer builds on the previous, creating compounding defensibility:

```
Layer 5: UI/Platform (web dashboard, collaboration, API)
Layer 4: Continuous Intelligence Loop (predict → measure → recalibrate)
Layer 3: Post-Simulation Interviews (talk to agents grounded in simulation history)
Layer 2: Social Network Simulation (already built — unique in market)
Layer 1: Population Compiler (already built — auditable specs, deterministic sampling)
```

- **Layer 1-2** exist today (Extropy engine). No competitor replicates them.
- **Layer 3** (post-simulation interviews) is the killer feature: qualitative interviews grounded in quantitative simulation. Nobody offers this.
- **Layer 4** (continuous loop) transforms a research tool into a predictive intelligence system that improves over time.
- **Layer 5** (platform) makes it accessible to non-technical users.

### Data Moat (Builds Over Time)

1. **Population Templates** — Every simulation generates validated population specifications that can be reused and refined. The library grows with usage.

2. **Scenario Library** — Proven scenarios with known outcome distributions become templates for new studies. "How did similar populations respond to similar policies?"

3. **Calibration Data** — When customers validate simulation results against real-world outcomes, doxia.ai builds a calibration dataset that improves accuracy over time. **This is the moat nobody else is building.**

4. **Network Topology Models** — Learned patterns about social structure in different populations (urban vs. rural, young vs. old, etc.) improve network generation quality.

### Switching Costs

1. **Study History** — Accumulated studies and institutional knowledge locked in the platform
2. **Team Workflows** — Collaboration patterns, templates, and processes built around doxia.ai
3. **API Integrations** — Downstream systems consuming doxia.ai data via API
4. **Methodology Adoption** — Organizations that adopt simulation methodology can't easily revert to surveys
5. **Calibration Investment** — Real-world validation data accrued over time is irreplaceable

---

## 8. Team Requirements

### Core Team (Phase 1: 4 people)

| Role | Focus | Key Skills |
|------|-------|-----------|
| **CEO / Product** (Founder) | Vision, product, customers | Domain expertise, product management |
| **CTO / Engine** (Founder) | Extropy engine, LLM architecture | Python, LLMs, distributed systems |
| **Full-Stack Engineer** | Platform UI, API, infrastructure | Next.js, FastAPI, PostgreSQL, WebSocket |
| **Designer** | Product design, visualization | Data viz, D3.js, UX research |

### Growth Team (Phase 2: +4 people)

| Role | Focus |
|------|-------|
| **DevRel / Growth** | Community, content, developer adoption |
| **Backend Engineer** | Scaling, job queue, multi-tenancy |
| **Frontend Engineer** | Visualization, real-time dashboard |
| **Sales** | Enterprise accounts, partnerships |

### Scale Team (Phase 3: +4 people)

| Role | Focus |
|------|-------|
| **ML Engineer** | Model calibration, accuracy improvement |
| **Enterprise Sales** | Large accounts, consulting firms |
| **Customer Success** | Onboarding, retention, expansion |
| **Security/Compliance** | SOC 2, GDPR, enterprise requirements |

---

## 9. Financial Plan

### Startup Costs (Year 1)

| Category | Monthly | Annual |
|----------|---------|--------|
| Salaries (4 people, avg $8K) | $32K | $384K |
| Cloud infrastructure (AWS/GCP) | $2K | $24K |
| LLM API costs (own usage + R&D) | $1K | $12K |
| SaaS tools (GitHub, Clerk, Stripe, etc.) | $500 | $6K |
| Marketing & content | $1K | $12K |
| Legal & compliance | $500 | $6K |
| **Total** | **$37K** | **$444K** |

### Unit Economics (Target at Scale)

| Metric | Target |
|--------|--------|
| Customer Acquisition Cost (CAC) | $200-$500 |
| Average Revenue Per Account (ARPA) | $600/mo |
| Gross Margin | 75-80% |
| LTV (36-month, 5% churn) | $12,000+ |
| LTV:CAC Ratio | 24:1 - 60:1 |
| Payback Period | <2 months |
| Net Revenue Retention | 120%+ |

### Funding Requirements

| Round | Amount | Timing | Use of Funds |
|-------|--------|--------|--------------|
| **Pre-seed** | $300K-$500K | Now | MVP platform, 4-person team for 12 months |
| **Seed** | $1.5M-$2.5M | Month 12 | Scale team to 8, enterprise features, SOC 2 |
| **Series A** | $8M-$15M | Month 24 | Scale to 15+ people, international, marketplace |

### Path to Profitability

With 75-80% gross margins and a developer-led growth engine, doxia.ai can reach **cash-flow positive at ~$300K MRR** (~500 customers) — achievable in Year 3 without aggressive enterprise sales.

---

## 10. Risk Analysis

| Risk | Severity | Probability | Mitigation |
|------|----------|-------------|-----------|
| **Simile dominates category** | Critical | Medium | Simile is a black box — differentiate on transparency, open methodology, public benchmarks. Target segments that need auditability (policy, consulting, academic). Simile's digital twins require real data access; doxia.ai works from statistical distributions for hypothetical scenarios. |
| **Aaru captures enterprise** | High | Medium | Different paradigm — Aaru is consulting-grade analytics, doxia.ai is simulation-as-a-service. Target product teams and self-serve market that Aaru doesn't address. |
| **Ditto captures mid-market** | Medium | High | Ditto ($50-75K/yr) is census-grounded but static — no temporal dynamics, no network propagation. Compete on depth of insight and lower price point for simulation. |
| **Qualtrics builds similar** | High | Low | Qualtrics is survey-first; simulation requires different architecture. But their 25 years of data and existing customer base create lock-in risk. |
| **LLM cost increase** | High | Low | Multi-provider architecture (7+ providers), cost optimization, open model support (DeepSeek, Together.ai). |
| **LLM quality plateau** | Medium | Medium | Two-pass architecture less dependent on raw model quality. HumanLM state decomposition further reduces dependency. |
| **Accuracy skepticism** | Medium | High | 12-study public benchmark already exists. Expand calibration studies, maintain open methodology, pursue academic partnerships. |
| **Slow enterprise adoption** | Medium | Medium | Lead with self-serve, build bottom-up before top-down sales. $40/mo tier (like Artificial Societies) captures explorers. |
| **Regulatory restrictions on AI research** | Medium | Low | Transparent methodology, opt-in data, no PII simulation. GDPR-friendly architecture (unlike SYMAR, we don't need real PII). |
| **Team scaling** | Medium | Medium | Strong open-source community provides talent pipeline. |

---

## 11. Milestones & Timeline

### Year 1 (2026)

| Quarter | Milestone | Deliverable |
|---------|-----------|-------------|
| **Q1** | Platform MVP | Population builder + simulation console + results dashboard |
| **Q1** | Alpha launch | 20 beta users, 3 design partners |
| **Q2** | Public launch | Product Hunt, Hacker News, open beta |
| **Q2** | Pricing live | Stripe integration, usage tracking |
| **Q3** | Network visualization | Interactive WebGL network graphs |
| **Q3** | Templates marketplace | 10 pre-built population + scenario templates |
| **Q4** | Team collaboration | Multi-user workspaces, study sharing |
| **Q4** | API v1 | Public REST API for developers |

### Year 2 (2027)

| Quarter | Milestone |
|---------|-----------|
| **Q1** | Enterprise tier: SSO, audit logs, SOC 2 |
| **Q2** | **Post-simulation interviews** (Layer 3): chat with agents grounded in simulation history — the killer feature nobody has |
| **Q2** | RAG-grounded populations: upload CRM/survey data to calibrate distributions |
| **Q3** | State-decomposed prompting: implement HumanLM-style 6-dimension reasoning |
| **Q3** | A/B scenario comparison (side-by-side simulation) |
| **Q4** | International: multi-language population support |

### Year 3 (2028)

| Quarter | Milestone |
|---------|-----------|
| **Q1** | **Continuous Intelligence Loop** (Layer 4): predict → measure → recalibrate |
| **Q1** | White-label platform for agencies |
| **Q2** | Real-time API: simulation-as-a-service |
| **Q3** | Marketplace: community templates with revenue share |
| **Q4** | Published calibration benchmarks: prediction vs. real-world accuracy by vertical |

---

## 12. Vision

### Short-term (2026-2027)
**"The best way to simulate a population."**
Replace expensive, slow market research with fast, deep, affordable simulation.

### Medium-term (2027-2029)
**"The simulation layer for every decision."**
Every product launch, policy proposal, campaign message, and pricing change is pre-tested on doxia.ai before going live.

### Long-term (2029+)
**"The world model for human behavior."**
doxia.ai becomes the reference platform for understanding how populations think, behave, and change — a continuously improving model of human social dynamics that powers decisions across every industry.

---

## Appendix A: Why "Simulation, Not Surveys"

### The Fundamental Category Difference

| Synthetic Surveys (Competitors) | Population Simulation (doxia.ai) |
|-------------------------------|--------------------------------|
| Ask an AI persona a question | Simulate what happens when an event hits a population |
| Stated preference | Emergent behavior |
| Individual response | Distributional outcome |
| Snapshot in time | Evolution over time |
| No social influence | Network propagation |
| Interview transcript | Agent reasoning traces + network dynamics |
| "What would you do?" | "What would actually happen?" |

### Academic Foundation

doxia.ai's approach builds on established research:

1. **"Out of One, Many" (Argyle et al., 2022)** — Demonstrated "algorithmic fidelity" in LLM persona simulation
2. **"Homo Silicus" (Horton, 2023)** — LLMs can simulate economic decision-making via persona adoption
3. **"Using GPT for Market Research" (Brand, Israeli & Ngwe, 2023)** — LLM consumer preferences align with real survey data
4. **"Simulating Opinion Dynamics with LLM-based Agents" (2023)** — Multi-agent opinion dynamics with social network effects
5. **"Generative Agents" (Park, O'Brien et al., Stanford, 2023)** — Foundational framework for AI agent societies (Simile founders' paper)
6. **"HumanLM: State Alignment for Synthetic Human Simulation" (Wu et al., Stanford, 2025)** — 16.3% improvement via state-decomposed prompting across 6 psychological dimensions. Maps directly to Extropy's two-pass architecture and informs our technical roadmap.
7. **Columbia DTI (2025)** — 2,000+ digital twins, 88% relative accuracy, open-sourced methodology

doxia.ai is the **first commercial productization** of population-level simulation research — not just individual persona fidelity, but emergent social dynamics.

---

## Appendix B: Extropy Engine Technical Specifications

### Population Construction
- Attribute types: categorical, numerical (normal, uniform), boolean
- Dependency resolution: topological sorting with constraint satisfaction
- Household generation: correlated partners, NPC dependents
- Name generation: culturally-appropriate frequency tables
- Sufficiency checking: minimum attribute coverage validation

### Social Network
- Edge types: partner, household, coworker, neighbor, congregation, school parent, online contact
- Topology: small-world with clustering
- Weights: similarity-based with directional influence scores
- Traversal: bidirectional for propagation

### Simulation Engine
- Two-pass reasoning (role-play → classification)
- 5-level conviction: VERY_UNCERTAIN (0.1) → LEANING (0.3) → MODERATE (0.5) → FIRM (0.7) → ABSOLUTE (0.9)
- Conviction-gated sharing
- Flip resistance
- Bounded confidence dynamics
- Sliding-window memory traces
- Timeline events mid-simulation
- Checkpoint/resume capability
- Early stopping detection

### LLM Integration
- 7+ providers: OpenAI, Anthropic, Azure, DeepSeek, OpenRouter, Together.ai, Groq
- Two-tier model system: fast (cheap) + strong (quality)
- Rate limiting: dual-tier (pivotal + routine)
- Cost tracking: per-call, per-model, per-study

### Output Formats
- Structured results: categorical, boolean, float, open-ended outcomes
- Segmentation: by any attribute or attribute combination
- Timeline: per-timestep position distributions
- Agent-level: individual reasoning traces and state history
- Network: propagation paths and influence flows

---

## Appendix C: Full Competitive Map (10+ Players)

### By Technical Paradigm

```
SYNTHETIC PERSONAS (population/segment)          DIGITAL TWINS (real individual)
+-- doxia.ai (simulation + social network)       +-- Simile (foundation model, $100M)
+-- Ditto (census-grounded, self-serve)          +-- DoppelIQ (first-party CRM/CDP)
+-- Artificial Societies (social media sim)      +-- Electric Twin (surveys + LLM, £10M)
+-- SYMAR (surveys + focus groups)               +-- Columbia DTI (academic, open-source)
+-- Qualtrics Edge (survey add-on)
+-- Synthetic Users (multi-agent interviews)

AI-MODERATED RESEARCH (real humans)              ENTERPRISE ANALYTICS
+-- Outset.ai ($30M, AI + real interviews)       +-- Aaru ($1B val, consulting-grade)
```

### By Pricing and Accessibility

```
Free             $40/month       $199-499/mo      $50-75K/year     $100K+/year
  |                |                |                  |                |
doxia.ai       Artificial        doxia.ai           Ditto            Simile
(OSS tier)     Societies         (Pro/Team)                          Aaru
                                                    SYMAR          Qualtrics
                                                                   Electric Twin
```

### By Published Validation Rigor

| Level | Player | Evidence |
|---|---|---|
| **Reproducible benchmark vs. ground truth** | doxia.ai (Extropy) | 12 studies, 9/12 pass, public artifacts and seeds |
| **Validation vs. focus groups** | Ditto | 92% overlap in 50+ parallel studies |
| **Enterprise correlation** | Aaru | 90% median correlation with EY Global Wealth Report |
| **Proprietary SOP metric** | Synthetic Users | 85-92% synthetic organic parity |
| **Social media accuracy** | Artificial Societies | 80%+ social media performance prediction |
| **Academic open-source** | Columbia DTI | 88% relative accuracy, 2,000+ twins |
| **Testimonials only** | Simile, Electric Twin, Outset | No public benchmark |

### Unique Capability Matrix

| Capability | Who Has It | Who Doesn't |
|---|---|---|
| **Multi-timestep temporal simulation** | doxia.ai | All others |
| **Social network + propagation** | doxia.ai | All others |
| **Say-do gap (public vs private)** | doxia.ai | All others |
| **Reproducible public benchmark** | doxia.ai | All others |
| **Post-simulation interviews** | doxia.ai (planned) | All others |
| **Continuous calibration loop** | doxia.ai (planned) | All others |
| **Interactive agent interviews** | Synthetic Users | Simile, doxia.ai (coming), Ditto |
| **RAG with proprietary data** | Synthetic Users, DoppelIQ, Simile | doxia.ai (coming), Ditto |
| **Gallup partnership** | Simile | All others |
| **Design tool integrations** | Ditto (Figma/Canva/Framer) | All others |
| **Native GDPR compliance** | SYMAR | Most others |

### Positioning Statement

> "Simile sells you predictions you can't audit.
> Synthetic Users sells you interviews that don't simulate the real world.
> doxia.ai gives you auditable simulations you can interrogate."
>
> **"Predict what will happen. Understand why. Validate with real data."**

---

*doxia.ai — Predictive Population Intelligence*

*"Don't ask what people think. Simulate what they'd do."*
