import Image from "next/image";

/* ═══════════════════════════════ NAVBAR ═══════════════════════════════ */

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src="/logo-doxia.png" alt="doxia.ai" width={811} height={263} className="h-7 w-auto" />
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#a3a3a3]">
          <a href="#how-it-works" className="hover:text-[#f5f5f0] transition-colors">How It Works</a>
          <a href="#interview" className="hover:text-[#f5f5f0] transition-colors">Interview Agents</a>
          <a href="#features" className="hover:text-[#f5f5f0] transition-colors">Features</a>
          <a href="#validation" className="hover:text-[#f5f5f0] transition-colors">Validation</a>
          <a href="#pricing" className="hover:text-[#f5f5f0] transition-colors">Pricing</a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#get-started"
            className="bg-[#0d9488] hover:bg-[#0f766e] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Get Early Access
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ═══════════════════════════════ HERO ═══════════════════════════════ */

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Teal border frame */}
      <div className="absolute inset-4 md:inset-8 border border-[#0d9488]/20 rounded-2xl pointer-events-none" />

      {/* Background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-[#0d9488]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-[#0d9488]/3 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0d9488]/30 bg-[#0d9488]/5 text-sm text-[#14b8a6] mb-8 glow-badge">
          <span className="w-2 h-2 rounded-full bg-[#14b8a6] animate-pulse" />
          <span>Predictive population intelligence platform</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1] mb-6">
          <span className="text-[#f5f5f0]">Predict what will happen.</span>
          <br />
          <span className="gradient-text">Understand why.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-[#a3a3a3] max-w-3xl mx-auto mb-10 leading-relaxed">
          Simulate any population with social networks and temporal dynamics.
          Then <span className="text-[#f5f5f0]">interview individual agents</span> about their reasoning.
          The only platform that combines quantitative simulation with qualitative interrogation.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#get-started"
            className="bg-[#0d9488] hover:bg-[#0f766e] text-white font-medium px-8 py-3.5 rounded-lg transition-colors text-base"
          >
            Request Early Access
          </a>
          <a
            href="#how-it-works"
            className="border border-[#262626] hover:border-[#0d9488]/50 text-[#f5f5f0] font-medium px-8 py-3.5 rounded-lg transition-colors text-base"
          >
            See How It Works
          </a>
        </div>

        {/* Hero Video */}
        <div className="mb-12 max-w-4xl mx-auto rounded-xl overflow-hidden border border-[#262626]">
          <video autoPlay muted loop playsInline className="w-full">
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Hero dual preview */}
        <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <HeroSimulation />
          <HeroInterview />
        </div>
      </div>
    </section>
  );
}

/* Simulation preview card */
function HeroSimulation() {
  return (
    <div className="bg-[#141414] rounded-xl border border-[#262626] overflow-hidden text-left shadow-2xl shadow-black/50">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#262626] bg-[#0a0a0a]">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/80" />
        <span className="ml-2 text-xs text-[#a3a3a3] font-mono">Simulation Console</span>
      </div>
      <div className="p-4 font-mono text-xs space-y-2">
        <p className="text-[#a3a3a3]">NYC Congestion Pricing &middot; 500 agents &middot; t=5/10</p>
        <div className="h-px bg-[#262626] my-2" />
        <p className="text-[#f5f5f0] text-[10px] uppercase tracking-wider mb-1">Position Distribution</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[#a3a3a3] w-16 text-right">Support</span>
            <div className="flex-1 bg-[#262626] rounded-full h-4 overflow-hidden">
              <div className="bg-[#14b8a6] h-full rounded-full" style={{ width: "34%" }} />
            </div>
            <span className="text-[#14b8a6] w-10">34%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#a3a3a3] w-16 text-right">Oppose</span>
            <div className="flex-1 bg-[#262626] rounded-full h-4 overflow-hidden">
              <div className="bg-[#f87171] h-full rounded-full" style={{ width: "48%" }} />
            </div>
            <span className="text-[#f87171] w-10">48%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#a3a3a3] w-16 text-right">Neutral</span>
            <div className="flex-1 bg-[#262626] rounded-full h-4 overflow-hidden">
              <div className="bg-[#a3a3a3] h-full rounded-full" style={{ width: "18%" }} />
            </div>
            <span className="text-[#a3a3a3] w-10">18%</span>
          </div>
        </div>
        <div className="h-px bg-[#262626] my-2" />
        <p className="text-[#a3a3a3]">Exposure: 78% &middot; Avg conviction: 0.45 &middot; Shares: 34</p>
        <p className="text-[#0d9488] text-[10px]">Network propagation active &middot; 3 clusters identified</p>
      </div>
    </div>
  );
}

/* Interview preview card */
function HeroInterview() {
  return (
    <div className="bg-[#141414] rounded-xl border border-[#262626] overflow-hidden text-left shadow-2xl shadow-black/50">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#262626] bg-[#0a0a0a]">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#0d9488]" />
          <span className="text-xs text-[#a3a3a3] font-mono">Interview: Maria Santos</span>
        </div>
        <span className="text-[10px] text-[#a3a3a3] bg-[#262626] px-2 py-0.5 rounded">Agent #042 &middot; Oppose (Firm)</span>
      </div>
      <div className="p-4 space-y-3 text-sm">
        {/* User message */}
        <div className="flex justify-end">
          <div className="bg-[#0d9488]/10 border border-[#0d9488]/20 rounded-xl rounded-tr-sm px-3 py-2 max-w-[85%]">
            <p className="text-[#f5f5f0] text-xs">Why did you change your mind about the tax?</p>
          </div>
        </div>
        {/* Agent response */}
        <div className="flex justify-start">
          <div className="bg-[#1a1a1a] border border-[#262626] rounded-xl rounded-tl-sm px-3 py-2 max-w-[85%]">
            <p className="text-[#e5e5e5] text-xs leading-relaxed">
              I was open to it at first — less traffic in Midtown sounded great.
              But when my neighbor Carlos showed me the cost breakdown — <span className="text-[#14b8a6]">$15 a day</span>, that&apos;s $300+/month —
              I reconsidered. Then Priya at work said she&apos;d just avoid Manhattan entirely.
              It felt like <span className="text-[#14b8a6]">punishing outer-borough commuters instead of fixing the subway</span>.
            </p>
          </div>
        </div>
        {/* User follow-up */}
        <div className="flex justify-end">
          <div className="bg-[#0d9488]/10 border border-[#0d9488]/20 rounded-xl rounded-tr-sm px-3 py-2 max-w-[85%]">
            <p className="text-[#f5f5f0] text-xs">What would change your mind?</p>
          </div>
        </div>
        {/* Typing indicator */}
        <div className="flex justify-start">
          <div className="bg-[#1a1a1a] border border-[#262626] rounded-xl rounded-tl-sm px-3 py-2">
            <div className="flex gap-1">
              <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[#a3a3a3]" />
              <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[#a3a3a3]" />
              <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[#a3a3a3]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════ HOW IT WORKS ═══════════════════════════════ */

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Simulate",
      subtitle: "Build a population. Run a scenario.",
      description: "Describe your population in natural language. doxia.ai discovers attributes, grounds them in real statistics, samples agents, connects them in a social network, and simulates how they respond to your scenario over multiple timesteps.",
      visual: (
        <div className="text-xs space-y-2.5 text-left">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-[#0d9488] animate-pulse" />
            <span className="text-[#a3a3a3] text-[10px] uppercase tracking-wider">Population Builder</span>
          </div>
          <div className="bg-[#0a0a0a] rounded-lg border border-[#262626] p-3 space-y-2">
            <p className="text-[#f5f5f0]">&quot;500 New York commuters, ages 25-65&quot;</p>
            <p className="text-[#a3a3a3]">12 attributes discovered &middot; Statistical grounding: strong</p>
            <div className="flex gap-1.5 flex-wrap">
              <span className="px-1.5 py-0.5 rounded bg-[#0d9488]/10 text-[#14b8a6] text-[10px]">age</span>
              <span className="px-1.5 py-0.5 rounded bg-[#0d9488]/10 text-[#14b8a6] text-[10px]">income</span>
              <span className="px-1.5 py-0.5 rounded bg-[#0d9488]/10 text-[#14b8a6] text-[10px]">commute_method</span>
              <span className="px-1.5 py-0.5 rounded bg-[#0d9488]/10 text-[#14b8a6] text-[10px]">political_leaning</span>
            </div>
          </div>
          <p className="text-[#14b8a6]">Support: 34% | Oppose: 48% | Neutral: 18%</p>
        </div>
      ),
    },
    {
      number: "02",
      title: "Interrogate",
      subtitle: "Interview any agent. Understand why.",
      description: "Click on any agent in your results. Ask them why they made their choice. They respond grounded in their persona, their simulation history, the network influences they received, and their conviction trajectory. No other platform offers this.",
      visual: (
        <div className="text-xs space-y-2 text-left">
          <div className="bg-[#0d9488]/10 border border-[#0d9488]/20 rounded-lg px-3 py-1.5 inline-block">
            <p className="text-[#f5f5f0]">Why did you switch to oppose?</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#262626] rounded-lg px-3 py-2">
            <p className="text-[#e5e5e5] leading-relaxed">&quot;My neighbor Carlos showed me it&apos;d cost $15/day. Then Priya said she&apos;d avoid Manhattan. It felt like punishing outer-borough drivers.&quot;</p>
          </div>
          <p className="text-[#a3a3a3] text-[10px]">Grounded in: 7 timesteps of simulation history, 3 peer influences, 2 position changes</p>
        </div>
      ),
    },
    {
      number: "03",
      title: "Calibrate",
      subtitle: "Compare prediction vs. reality. Improve.",
      description: "After implementation, upload real outcome data. See where the simulation was accurate and where it missed. The system recalibrates its models automatically. Every study makes the next one more accurate.",
      visual: (
        <div className="text-xs space-y-2 text-left">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[#a3a3a3] text-[10px] mb-1">Predicted</p>
              <p className="text-[#f5f5f0] font-mono">48% oppose</p>
            </div>
            <div>
              <p className="text-[#a3a3a3] text-[10px] mb-1">Actual</p>
              <p className="text-[#f5f5f0] font-mono">52% oppose</p>
            </div>
            <div>
              <p className="text-[#a3a3a3] text-[10px] mb-1">Error</p>
              <p className="text-[#14b8a6] font-mono">4pp</p>
            </div>
          </div>
          <div className="h-px bg-[#262626]" />
          <p className="text-[#14b8a6]">Model recalibrated. Next prediction: +12% accuracy.</p>
        </div>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#0d9488] text-sm font-medium uppercase tracking-widest mb-3">How It Works</p>
          <h2 className="text-3xl md:text-5xl font-light text-[#f5f5f0] mb-4">
            Three steps. Complete understanding.
          </h2>
          <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto">
            No other platform combines quantitative simulation with qualitative interrogation and continuous calibration.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step) => (
            <div key={step.number} className="grid md:grid-cols-2 gap-6 items-center">
              <div className={step.number === "02" ? "md:order-2" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl font-light text-[#0d9488]/30 font-mono">{step.number}</span>
                  <div>
                    <h3 className="text-2xl font-light text-[#f5f5f0]">{step.title}</h3>
                    <p className="text-sm text-[#0d9488]">{step.subtitle}</p>
                  </div>
                </div>
                <p className="text-[#a3a3a3] leading-relaxed">{step.description}</p>
              </div>
              <div className={`bg-[#141414] border border-[#262626] rounded-xl p-6 ${step.number === "02" ? "md:order-1" : ""}`}>
                {step.visual}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════ INTERVIEW DEMO ═══════════════════════════════ */

function InterviewDemo() {
  return (
    <section id="interview" className="py-24 md:py-32 border-y border-[#262626]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#0d9488] text-sm font-medium uppercase tracking-widest mb-3">The Killer Feature</p>
          <h2 className="text-3xl md:text-5xl font-light text-[#f5f5f0] mb-4">
            Post-simulation interviews
          </h2>
          <p className="text-[#a3a3a3] text-lg max-w-3xl mx-auto">
            See that 12% of your users would churn? Click on one. Ask why. They answer grounded in their
            persona, their simulation history, and the social influences they received. <span className="text-[#f5f5f0]">Nobody else offers this.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {/* Agent profile sidebar */}
          <div className="md:col-span-2 bg-[#141414] border border-[#262626] rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0d9488]/10 flex items-center justify-center text-[#0d9488] text-sm font-medium">MS</div>
              <div>
                <p className="text-[#f5f5f0] font-medium text-sm">Maria Santos</p>
                <p className="text-[#a3a3a3] text-xs">Agent #042 &middot; Marketing Manager</p>
              </div>
            </div>
            <div className="h-px bg-[#262626]" />
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-[#a3a3a3]">Age</span><span className="text-[#f5f5f0]">34</span></div>
              <div className="flex justify-between"><span className="text-[#a3a3a3]">Income</span><span className="text-[#f5f5f0]">$72,000</span></div>
              <div className="flex justify-between"><span className="text-[#a3a3a3]">Commute</span><span className="text-[#f5f5f0]">Car, 40 min</span></div>
              <div className="flex justify-between"><span className="text-[#a3a3a3]">Political</span><span className="text-[#f5f5f0]">Moderate</span></div>
            </div>
            <div className="h-px bg-[#262626]" />
            <div className="space-y-2">
              <p className="text-[10px] text-[#a3a3a3] uppercase tracking-wider">Position Trajectory</p>
              <div className="flex items-center gap-1 text-[10px]">
                <span className="px-1.5 py-0.5 rounded bg-[#a3a3a3]/10 text-[#a3a3a3]">Neutral</span>
                <span className="text-[#262626]">&rarr;</span>
                <span className="px-1.5 py-0.5 rounded bg-[#a3a3a3]/10 text-[#a3a3a3]">Neutral</span>
                <span className="text-[#262626]">&rarr;</span>
                <span className="px-1.5 py-0.5 rounded bg-[#f87171]/10 text-[#f87171]">Oppose</span>
                <span className="text-[#262626]">&rarr;</span>
                <span className="px-1.5 py-0.5 rounded bg-[#f87171]/20 text-[#f87171] font-medium">Firm</span>
              </div>
            </div>
            <div className="h-px bg-[#262626]" />
            <div className="space-y-1.5">
              <p className="text-[10px] text-[#a3a3a3] uppercase tracking-wider">Key Influences</p>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-5 h-5 rounded-full bg-[#f87171]/10 flex items-center justify-center text-[#f87171] text-[8px]">CM</div>
                <span className="text-[#e5e5e5]">Carlos Mendez</span>
                <span className="text-[#a3a3a3] text-[10px]">neighbor</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-5 h-5 rounded-full bg-[#f87171]/10 flex items-center justify-center text-[#f87171] text-[8px]">PS</div>
                <span className="text-[#e5e5e5]">Priya Sharma</span>
                <span className="text-[#a3a3a3] text-[10px]">coworker</span>
              </div>
            </div>
            <div className="h-px bg-[#262626]" />
            <div>
              <p className="text-[10px] text-[#a3a3a3] uppercase tracking-wider mb-1">Say-Do Gap</p>
              <p className="text-xs text-[#f5f5f0]">Public: <span className="text-[#f87171]">Firmly oppose</span></p>
              <p className="text-xs text-[#f5f5f0]">Private: <span className="text-[#eab308]">Some environmental sympathy</span></p>
            </div>
          </div>

          {/* Chat interface */}
          <div className="md:col-span-3 bg-[#141414] border border-[#262626] rounded-xl overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-[#262626] bg-[#0a0a0a] flex items-center justify-between">
              <span className="text-xs text-[#a3a3a3]">Interview Session</span>
              <span className="text-[10px] text-[#0d9488]">Grounded in 7 timesteps of simulation</span>
            </div>
            <div className="flex-1 p-4 space-y-3 overflow-y-auto">
              <div className="flex justify-end">
                <div className="bg-[#0d9488]/10 border border-[#0d9488]/20 rounded-xl rounded-tr-sm px-3 py-2 max-w-[80%]">
                  <p className="text-[#f5f5f0] text-sm">Why did you change your mind about congestion pricing?</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-[#1a1a1a] border border-[#262626] rounded-xl rounded-tl-sm px-3 py-2 max-w-[80%]">
                  <p className="text-[#e5e5e5] text-sm leading-relaxed">
                    Honestly, I was open to it at first. Less traffic in Midtown sounded great.
                    But when Carlos next door showed me the actual cost breakdown — $15 a day, that&apos;s over $300 a month just for driving to work —
                    I started to reconsider. Then Priya told me she&apos;d just avoid Manhattan entirely, which would hurt the restaurants I love.
                    It started feeling like the city was punishing outer-borough commuters instead of improving the subway.
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-[#0d9488]/10 border border-[#0d9488]/20 rounded-xl rounded-tr-sm px-3 py-2 max-w-[80%]">
                  <p className="text-[#f5f5f0] text-sm">Would a public transit credit change your position?</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-[#1a1a1a] border border-[#262626] rounded-xl rounded-tl-sm px-3 py-2 max-w-[80%]">
                  <p className="text-[#e5e5e5] text-sm leading-relaxed">
                    That&apos;s actually the kind of thing that would make me reconsider. If they offset the fee with a MetroCard credit,
                    I&apos;d feel like the city is investing in solutions, not just taxing problems. I know David from my online group supports it
                    for exactly that reason — he takes the L train, so it doesn&apos;t hit him. But for drivers from Brooklyn like me, we need real alternatives first.
                  </p>
                </div>
              </div>
            </div>
            {/* Input area */}
            <div className="p-3 border-t border-[#262626]">
              <div className="bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-2.5 flex items-center justify-between">
                <span className="text-sm text-[#a3a3a3]">Ask Maria anything about her simulation experience...</span>
                <svg className="w-5 h-5 text-[#0d9488]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════ FEATURES ═══════════════════════════════ */

const features = [
  {
    title: "Statistical Population Grounding",
    description: "Every attribute distribution sourced from real-world data — census, surveys, published research — with citations. Upload your own CRM or survey data for proprietary grounding.",
    tag: "Layer 1",
  },
  {
    title: "Social Network Simulation",
    description: "Small-world topology with weighted edge types (partner, coworker, neighbor). Conviction-gated sharing with flip resistance. Opinions propagate like they do in reality.",
    tag: "Layer 2",
  },
  {
    title: "Two-Pass LLM Reasoning",
    description: "Pass 1: agent reasons in character. Pass 2: structured outcome extraction. Eliminates central tendency bias that plagues single-pass approaches.",
    tag: "Layer 2",
  },
  {
    title: "Say-Do Gap Modeling",
    description: "Every agent has public and private positions. What they say vs. what they'd actually do. The gap where all the value lies in boycotts, politics, and pricing.",
    tag: "Unique",
  },
  {
    title: "Post-Simulation Interviews",
    description: "Chat with any agent after the simulation. They respond grounded in their full simulation history, network influences, and conviction trajectory.",
    tag: "Layer 3",
  },
  {
    title: "RAG-Grounded Populations",
    description: "Upload CRM data, past surveys, or interview transcripts. The system calibrates population distributions from your proprietary data instead of public statistics.",
    tag: "Layer 1",
  },
  {
    title: "Temporal Evolution",
    description: "Multi-timestep simulation with sliding-window memory. Watch attitudes shift over time as information propagates and agents update their beliefs.",
    tag: "Layer 2",
  },
  {
    title: "Continuous Calibration Loop",
    description: "Compare predictions against real outcomes. The system tracks accuracy by segment and recalibrates automatically. Every study makes the next one more accurate.",
    tag: "Layer 4",
  },
];

function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#0d9488] text-sm font-medium uppercase tracking-widest mb-3">Capabilities</p>
          <h2 className="text-3xl md:text-5xl font-light text-[#f5f5f0] mb-4">
            Everything you need to understand your audience
          </h2>
          <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto">
            Five layers of technology working together. From statistically grounded populations to deep agent interviews and continuous learning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="card-hover bg-[#141414] border border-[#262626] rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${f.tag === "Unique" ? "bg-[#0d9488]/20 text-[#14b8a6]" : "bg-[#262626] text-[#a3a3a3]"}`}>
                  {f.tag}
                </span>
              </div>
              <h3 className="text-sm font-medium text-[#f5f5f0] mb-2">{f.title}</h3>
              <p className="text-[#a3a3a3] text-xs leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════ VALIDATION ═══════════════════════════════ */

function Validation() {
  const studies = [
    { name: "Netflix Password Sharing", truth: ">80% retention", prediction: "94.2%", pass: true },
    { name: "Bud Light Boycott", truth: "80-90% continued", prediction: "85.8%", pass: true },
    { name: "Spotify Price Hike", truth: "95-98% retention", prediction: "95.8%", pass: true },
    { name: "NYC Congestion Pricing", truth: "15-20% support", prediction: "48.3%", pass: false },
  ];

  return (
    <section id="validation" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#0d9488] text-sm font-medium uppercase tracking-widest mb-3">Validation</p>
          <h2 className="text-3xl md:text-5xl font-light text-[#f5f5f0] mb-4">
            12 studies. 9 pass. Public artifacts.
          </h2>
          <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto">
            The only reproducible public benchmark in the synthetic research market. Every spec, seed, and config is publicly available.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {studies.map((s) => (
            <div key={s.name} className={`bg-[#141414] border rounded-xl p-5 ${s.pass ? "border-[#262626]" : "border-[#f87171]/20"}`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs px-2 py-0.5 rounded-full ${s.pass ? "bg-[#0d9488]/10 text-[#14b8a6]" : "bg-[#f87171]/10 text-[#f87171]"}`}>
                  {s.pass ? "Pass" : "Miss"}
                </span>
              </div>
              <h3 className="text-sm font-medium text-[#f5f5f0] mb-3">{s.name}</h3>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#a3a3a3]">Ground truth</span>
                  <span className="text-[#f5f5f0]">{s.truth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#a3a3a3]">Prediction</span>
                  <span className={s.pass ? "text-[#14b8a6]" : "text-[#f87171]"}>{s.prediction}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-[#a3a3a3]">
          + 8 additional studies (6 pass, 2 miss). Full results and methodology at{" "}
          <a href="https://doxia.ai/blog" className="text-[#14b8a6] hover:underline">doxia.ai/blog</a>
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════ USE CASES ═══════════════════════════════ */

const useCases = [
  {
    title: "Pricing Strategy",
    persona: "Product Manager",
    example: "Simulate 1,000 customers reacting to a 20% price increase. See 12% would churn. Interview the churners to understand what retention offer would keep them.",
  },
  {
    title: "Public Policy",
    persona: "Policy Analyst",
    example: "Model 5,000 constituents responding to a congestion tax. Track how opposition propagates through social networks. Interview swing voters to design better messaging.",
  },
  {
    title: "Product Launch",
    persona: "Growth Lead",
    example: "Simulate early adopter networks for a new feature. Identify which user segments become evangelists and which become detractors. Interview each to optimize onboarding.",
  },
  {
    title: "Campaign Messaging",
    persona: "Political Strategist",
    example: "Test 3 different campaign messages on simulated voter populations. See which creates the most persuadable movement. Interview undecideds to understand what resonates.",
  },
  {
    title: "Crisis Response",
    persona: "Communications Director",
    example: "Simulate how a product recall propagates through customer networks. Identify high-influence critics. Interview them to design response messaging before the crisis hits.",
  },
  {
    title: "Market Research",
    persona: "Strategy Consultant",
    example: "Replace a $50K focus group with a 2,000-agent simulation. Get distributional outcomes, network dynamics, and deep interviews — in hours instead of months.",
  },
];

function UseCases() {
  return (
    <section id="use-cases" className="py-24 md:py-32 border-y border-[#262626]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#0d9488] text-sm font-medium uppercase tracking-widest mb-3">Use Cases</p>
          <h2 className="text-3xl md:text-5xl font-light text-[#f5f5f0] mb-4">
            Every decision. Pre-tested.
          </h2>
          <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto">
            Simulate first. Interview the results. Decide with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {useCases.map((uc) => (
            <div key={uc.title} className="card-hover bg-[#141414] border border-[#262626] rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-sm font-medium text-[#f5f5f0]">{uc.title}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#262626] text-[#a3a3a3]">{uc.persona}</span>
              </div>
              <p className="text-[#a3a3a3] text-xs leading-relaxed">{uc.example}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════ PRICING ═══════════════════════════════ */

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "For individual researchers and evaluators",
    features: ["5 studies/month", "100 agents max per study", "3 timesteps max", "5 agent interviews/study", "Community support"],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Pro",
    price: "$199",
    period: "/month",
    description: "For product teams and small consultancies",
    features: ["20 studies/month", "1,000 agents per study", "Unlimited timesteps", "Unlimited interviews", "RAG data upload", "API access", "Email support"],
    cta: "Start Pro Trial",
    popular: true,
  },
  {
    name: "Team",
    price: "$499",
    period: "/month",
    description: "For mid-market teams and agencies (up to 5 seats)",
    features: ["50 studies/month", "5,000 agents per study", "Unlimited everything", "Batch interviews", "Compare studies", "Team collaboration", "Priority support"],
    cta: "Start Team Trial",
    popular: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large consultancies and policy organizations",
    features: ["Unlimited studies", "50,000+ agents", "SSO / SAML", "SOC 2 compliance", "Dedicated infrastructure", "Custom model training", "White-label available", "Dedicated CSM"],
    cta: "Contact Sales",
    popular: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#0d9488] text-sm font-medium uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="text-3xl md:text-5xl font-light text-[#f5f5f0] mb-4">
            10-50x cheaper than traditional research
          </h2>
          <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto">
            A $50K focus group or a $199/month simulation with deeper insights. You choose.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-[#141414] border rounded-xl p-6 flex flex-col ${plan.popular ? "pricing-popular" : "border-[#262626]"}`}
            >
              {plan.popular && (
                <span className="text-[10px] text-[#14b8a6] bg-[#0d9488]/10 px-2 py-0.5 rounded-full self-start mb-3">Most Popular</span>
              )}
              <h3 className="text-lg font-medium text-[#f5f5f0]">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mt-2 mb-1">
                <span className="text-3xl font-light text-[#f5f5f0]">{plan.price}</span>
                {plan.period && <span className="text-sm text-[#a3a3a3]">{plan.period}</span>}
              </div>
              <p className="text-xs text-[#a3a3a3] mb-5">{plan.description}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-[#e5e5e5]">
                    <span className="text-[#0d9488] mt-0.5">&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#get-started"
                className={`text-center text-sm font-medium py-2.5 rounded-lg transition-colors ${
                  plan.popular
                    ? "bg-[#0d9488] hover:bg-[#0f766e] text-white"
                    : "border border-[#262626] hover:border-[#0d9488]/50 text-[#f5f5f0]"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[#a3a3a3] mt-8">
          All plans include population simulation, social network modeling, and temporal evolution. Higher tiers add interviews, RAG, calibration, and team features.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════ TRANSPARENCY ═══════════════════════════════ */

function Transparency() {
  return (
    <section className="py-24 md:py-32 border-y border-[#262626]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#0d9488] text-sm font-medium uppercase tracking-widest mb-3">Full Transparency</p>
            <h2 className="text-3xl font-light text-[#f5f5f0] mb-4">
              Open methodology. Auditable results.
            </h2>
            <p className="text-[#a3a3a3] leading-relaxed mb-6">
              Every simulation is fully inspectable. Population specs, attribute distributions with sources,
              agent reasoning traces, network propagation paths, and conviction trajectories.
              No black boxes. Every result can be audited and reproduced.
            </p>
            <a
              href="#get-started"
              className="border border-[#262626] hover:border-[#0d9488]/50 text-[#f5f5f0] text-sm font-medium px-5 py-2.5 rounded-lg transition-colors inline-block"
            >
              Learn About Our Methodology
            </a>
          </div>
          <div className="bg-[#141414] border border-[#262626] rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-[#14b8a6]" />
              <span className="text-[10px] text-[#a3a3a3] uppercase tracking-wider">What You Can Inspect</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <span className="text-[#0d9488] mt-0.5">&#10003;</span>
                <span className="text-[#e5e5e5]">Population specs with statistical sources for every distribution</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#0d9488] mt-0.5">&#10003;</span>
                <span className="text-[#e5e5e5]">Full agent profiles with all sampled attributes</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#0d9488] mt-0.5">&#10003;</span>
                <span className="text-[#e5e5e5]">Network topology and connection rationale</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#0d9488] mt-0.5">&#10003;</span>
                <span className="text-[#e5e5e5]">Per-timestep reasoning traces for every agent</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#0d9488] mt-0.5">&#10003;</span>
                <span className="text-[#e5e5e5]">Propagation paths showing who influenced whom</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#0d9488] mt-0.5">&#10003;</span>
                <span className="text-[#e5e5e5]">Conviction trajectories and say-do gap analysis</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#0d9488] mt-0.5">&#10003;</span>
                <span className="text-[#e5e5e5]">Reproducible results with deterministic seeds</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════ CTA ═══════════════════════════════ */

function CTA() {
  return (
    <section id="get-started" className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-light text-[#f5f5f0] mb-6">
          Stop guessing. Start simulating.
        </h2>
        <p className="text-[#a3a3a3] text-lg mb-4 max-w-xl mx-auto">
          doxia.ai is launching in 2026. Get early access to the platform that predicts how populations respond to any scenario — then lets you interview them about why.
        </p>
        <p className="text-[#0d9488] text-sm mb-10">
          Simulate populations. Interview the results. Calibrate with reality.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:hello@doxia.ai"
            className="bg-[#0d9488] hover:bg-[#0f766e] text-white font-medium px-8 py-3.5 rounded-lg transition-colors text-base"
          >
            Request Early Access
          </a>
          <a
            href="#pricing"
            className="border border-[#262626] hover:border-[#0d9488]/50 text-[#f5f5f0] font-medium px-8 py-3.5 rounded-lg transition-colors text-base"
          >
            See Pricing
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════ FOOTER ═══════════════════════════════ */

function Footer() {
  return (
    <footer className="py-12 border-t border-[#262626]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="doxia.ai" width={180} height={54} className="h-12 w-auto opacity-60" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#a3a3a3]">
            <a href="#how-it-works" className="hover:text-[#f5f5f0] transition-colors">How It Works</a>
            <a href="#interview" className="hover:text-[#f5f5f0] transition-colors">Interview Agents</a>
            <a href="#features" className="hover:text-[#f5f5f0] transition-colors">Features</a>
            <a href="#validation" className="hover:text-[#f5f5f0] transition-colors">Validation</a>
            <a href="#pricing" className="hover:text-[#f5f5f0] transition-colors">Pricing</a>
            <a href="mailto:hello@doxia.ai" className="hover:text-[#f5f5f0] transition-colors">Contact</a>
          </div>

          <p className="text-xs text-[#a3a3a3]/50">
            &copy; 2026 doxia.ai &mdash; Predictive Population Intelligence
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════ PAGE ═══════════════════════════════ */

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <InterviewDemo />
      <Features />
      <Validation />
      <UseCases />
      <Pricing />
      <Transparency />
      <CTA />
      <Footer />
    </main>
  );
}
