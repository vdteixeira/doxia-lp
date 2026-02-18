import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  AbsoluteFill,
} from "remotion";

/* ─── Color Palette ─── */
const COLORS = {
  bg: "#0a0a0a",
  teal: "#0d9488",
  tealDark: "#0f766e",
  tealLight: "#14b8a6",
  cream: "#f5f5f0",
  muted: "#a3a3a3",
  surface: "#141414",
  border: "#262626",
  red: "#f87171",
  amber: "#f59e0b",
};

/* ─── Scene 1: Logo Reveal (0-4s, frames 0-119) ─── */

const LogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: { damping: 15, mass: 0.8 } });
  const logoOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  // Network particles
  const particles = Array.from({ length: 20 }, (_, i) => {
    const angle = (i / 20) * Math.PI * 2;
    const radius = 200 + Math.sin(frame * 0.02 + i) * 50;
    const x = Math.cos(angle + frame * 0.005) * radius;
    const y = Math.sin(angle + frame * 0.005) * radius;
    const particleOpacity = interpolate(frame, [10 + i * 2, 30 + i * 2], [0, 0.6], {
      extrapolateRight: "clamp",
    });
    return { x, y, opacity: particleOpacity, size: 3 + (i % 3) * 2 };
  });

  // Connection lines between nearby particles
  const connections: { x1: number; y1: number; x2: number; y2: number; opacity: number }[] = [];
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 200) {
        connections.push({
          x1: particles[i].x,
          y1: particles[i].y,
          x2: particles[j].x,
          y2: particles[j].y,
          opacity: interpolate(dist, [0, 200], [0.3, 0]) * interpolate(frame, [20, 50], [0, 1], { extrapolateRight: "clamp" }),
        });
      }
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: "center", alignItems: "center" }}>
      {/* Network particles */}
      <svg width="1920" height="1080" style={{ position: "absolute" }}>
        {connections.map((c, i) => (
          <line key={`line-${i}`} x1={960 + c.x1} y1={540 + c.y1} x2={960 + c.x2} y2={540 + c.y2} stroke={COLORS.teal} strokeWidth={1} opacity={c.opacity} />
        ))}
        {particles.map((p, i) => (
          <circle key={`particle-${i}`} cx={960 + p.x} cy={540 + p.y} r={p.size} fill={COLORS.tealLight} opacity={p.opacity} />
        ))}
      </svg>

      {/* Logo text */}
      <div style={{ opacity: logoOpacity, transform: `scale(${logoScale})`, textAlign: "center", zIndex: 1 }}>
        <div style={{ fontSize: 120, fontWeight: 300, color: COLORS.cream, letterSpacing: -2, fontFamily: "system-ui" }}>
          d<span style={{ color: COLORS.teal }}>o</span>xia
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Scene 2: Problem Statement (4-9s, frames 120-269) ─── */

const ProblemStatement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1Opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const line1Y = spring({ frame, fps, config: { damping: 20 } });

  const line2Opacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: "clamp" });
  const line2Y = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 20 } });

  const line3Opacity = interpolate(frame, [60, 80], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: "center", alignItems: "center", padding: 120 }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ opacity: line1Opacity, transform: `translateY(${interpolate(line1Y, [0, 1], [40, 0])}px)`, fontSize: 64, fontWeight: 300, color: COLORS.muted, lineHeight: 1.3, fontFamily: "system-ui", marginBottom: 20 }}>
          What if you could predict
        </div>
        <div style={{ opacity: line2Opacity, transform: `translateY(${interpolate(line2Y, [0, 1], [40, 0])}px)`, fontSize: 72, fontWeight: 300, color: COLORS.cream, lineHeight: 1.3, fontFamily: "system-ui", marginBottom: 20 }}>
          how people respond
        </div>
        <div style={{ opacity: line3Opacity, fontSize: 72, fontWeight: 300, lineHeight: 1.3, fontFamily: "system-ui" }}>
          <span style={{ color: COLORS.tealLight }}>before you launch</span>
          <span style={{ color: COLORS.cream }}>?</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Scene 3: Platform UI Demo (9-16s, frames 270-479) ─── */

const PlatformUIDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const panelScale = spring({ frame, fps, config: { damping: 18, mass: 0.6 } });

  // Attribute tags appear staggered
  const attributes = [
    { label: "age", delay: 40 },
    { label: "income", delay: 50 },
    { label: "commute_method", delay: 60 },
    { label: "political_leaning", delay: 70 },
    { label: "borough", delay: 80 },
    { label: "education", delay: 90 },
    { label: "housing_type", delay: 100 },
    { label: "transit_usage", delay: 110 },
  ];

  // Progress bar for population sampling
  const samplingStart = 120;
  const samplingProgress = interpolate(frame, [samplingStart, samplingStart + 60], [0, 1], { extrapolateRight: "clamp" });
  const samplingOpacity = interpolate(frame, [samplingStart - 10, samplingStart], [0, 1], { extrapolateRight: "clamp" });

  // "Done" checkmark
  const doneOpacity = interpolate(frame, [samplingStart + 65, samplingStart + 75], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: "center", alignItems: "center", padding: 80 }}>
      <div style={{ opacity: panelOpacity, transform: `scale(${interpolate(panelScale, [0, 1], [0.95, 1])})`, width: 1100, backgroundColor: COLORS.surface, borderRadius: 16, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
        {/* Title bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 24px", borderBottom: `1px solid ${COLORS.border}`, backgroundColor: "#0c0c0c" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#ef4444" }} />
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#eab308" }} />
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#22c55e" }} />
            <span style={{ marginLeft: 12, fontSize: 14, color: COLORS.muted, fontFamily: "system-ui" }}>doxia.ai</span>
          </div>
          <div style={{ display: "flex", gap: 16, fontSize: 13, color: COLORS.muted, fontFamily: "system-ui" }}>
            <span>Population</span>
            <span style={{ color: COLORS.teal }}>Scenario</span>
            <span>Simulate</span>
            <span>Results</span>
          </div>
        </div>

        {/* Content area */}
        <div style={{ padding: 32 }}>
          {/* Population description input */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 13, color: COLORS.muted, fontFamily: "system-ui", marginBottom: 8, textTransform: "uppercase", letterSpacing: 2 }}>
              Describe your population
            </div>
            <div style={{ backgroundColor: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "16px 20px", fontSize: 22, color: COLORS.cream, fontFamily: "system-ui" }}>
              {/* Typing effect */}
              {(() => {
                const text = "500 New York commuters, ages 25-65";
                const charCount = Math.floor(interpolate(frame, [10, 60], [0, text.length], { extrapolateRight: "clamp" }));
                const displayText = text.slice(0, charCount);
                const showCursor = frame >= 10 && frame < 65;
                return (
                  <>
                    {displayText}
                    {showCursor && <span style={{ color: COLORS.teal }}>|</span>}
                  </>
                );
              })()}
            </div>
          </div>

          {/* Discovered attributes */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 13, color: COLORS.muted, fontFamily: "system-ui", marginBottom: 10 }}>
              {(() => {
                const discoverOpacity = interpolate(frame, [35, 45], [0, 1], { extrapolateRight: "clamp" });
                return (
                  <span style={{ opacity: discoverOpacity }}>
                    <span style={{ color: COLORS.tealLight }}>12 attributes discovered</span>
                    <span style={{ color: COLORS.muted }}> &middot; Statistical grounding: </span>
                    <span style={{ color: "#22c55e" }}>strong</span>
                  </span>
                );
              })()}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {attributes.map((attr) => {
                const tagOpacity = interpolate(frame, [attr.delay, attr.delay + 10], [0, 1], { extrapolateRight: "clamp" });
                const tagScale = spring({ frame: Math.max(0, frame - attr.delay), fps, config: { damping: 15 } });
                return (
                  <div key={attr.label} style={{ opacity: tagOpacity, transform: `scale(${tagScale})`, padding: "6px 14px", borderRadius: 8, backgroundColor: `${COLORS.teal}15`, border: `1px solid ${COLORS.teal}30`, fontSize: 15, color: COLORS.tealLight, fontFamily: "monospace" }}>
                    {attr.label}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sampling progress */}
          <div style={{ opacity: samplingOpacity }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 14, color: COLORS.muted, fontFamily: "system-ui" }}>
                Sampling population...
              </span>
              <span style={{ fontSize: 14, color: COLORS.cream, fontFamily: "monospace" }}>
                {Math.round(samplingProgress * 500)}/500
              </span>
            </div>
            <div style={{ width: "100%", height: 8, backgroundColor: COLORS.bg, borderRadius: 4, overflow: "hidden" }}>
              <div style={{ width: `${samplingProgress * 100}%`, height: "100%", backgroundColor: COLORS.teal, borderRadius: 4 }} />
            </div>
            {/* Done indicator */}
            <div style={{ opacity: doneOpacity, marginTop: 12, fontSize: 15, color: COLORS.tealLight, fontFamily: "system-ui", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#22c55e" }}>&#10003;</span>
              500 agents sampled with social network connections
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Scene 4: Network + Simulation (16-22s, frames 480-659) ─── */

const NetworkSimulation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Generate nodes in a force-directed-like layout
  const nodeCount = 30;
  const nodes = Array.from({ length: nodeCount }, (_, i) => {
    const angle = (i / nodeCount) * Math.PI * 2;
    const ring = i < 10 ? 1 : i < 22 ? 2 : 3;
    const radius = ring * 140;
    const jitter = Math.sin(i * 7.3) * 40;
    return {
      x: Math.cos(angle + i * 0.3) * (radius + jitter),
      y: Math.sin(angle + i * 0.3) * (radius + jitter),
      size: 8 + (i % 4) * 3,
    };
  });

  // Edges
  const edges: { from: number; to: number }[] = [];
  for (let i = 0; i < nodeCount; i++) {
    for (let j = i + 1; j < nodeCount; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      if (Math.sqrt(dx * dx + dy * dy) < 250) {
        edges.push({ from: i, to: j });
      }
    }
  }

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const labelOpacity = interpolate(frame, [100, 120], [0, 1], { extrapolateRight: "clamp" });

  // Propagation pulse timing
  const pulseStart = 80;
  const pulseRadius = interpolate(frame, [pulseStart, pulseStart + 80], [10, 400], { extrapolateRight: "clamp" });
  const pulseOpacity = interpolate(frame, [pulseStart, pulseStart + 80], [0.5, 0], { extrapolateRight: "clamp" });

  // Node color changes as pulse passes (opinion spreading)
  const getNodeColor = (i: number) => {
    if (frame < pulseStart) return COLORS.muted;
    const dist = Math.sqrt(nodes[i].x * nodes[i].x + nodes[i].y * nodes[i].y);
    const hitFrame = pulseStart + (dist / 400) * 80;
    if (frame > hitFrame) {
      // Deterministic "opinion" assignment based on node index
      if (i % 5 === 0) return COLORS.red; // oppose
      if (i % 5 === 1) return COLORS.amber; // lean oppose
      if (i % 5 === 2) return COLORS.tealLight; // support
      if (i % 5 === 3) return COLORS.teal; // lean support
      return COLORS.muted; // neutral
    }
    return COLORS.muted;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: "center", alignItems: "center" }}>
      {/* Title */}
      <div style={{ position: "absolute", top: 80, opacity: titleOpacity, fontSize: 48, color: COLORS.cream, fontWeight: 300, fontFamily: "system-ui", textAlign: "center", width: "100%" }}>
        Opinion Propagation
      </div>

      <svg width="1920" height="1080">
        {/* Edges */}
        {edges.map((e, i) => {
          const edgeFrame = 20 + i * 1.5;
          const edgeOpacity = interpolate(frame, [edgeFrame, edgeFrame + 15], [0, 0.2], { extrapolateRight: "clamp" });
          return (
            <line key={`edge-${i}`} x1={960 + nodes[e.from].x} y1={540 + nodes[e.from].y} x2={960 + nodes[e.to].x} y2={540 + nodes[e.to].y} stroke={COLORS.teal} strokeWidth={1} opacity={edgeOpacity} />
          );
        })}

        {/* Nodes */}
        {nodes.map((n, i) => {
          const nodeDelay = 10 + i * 3;
          const nodeScale = spring({ frame: Math.max(0, frame - nodeDelay), fps, config: { damping: 12 } });
          return (
            <circle key={`node-${i}`} cx={960 + n.x} cy={540 + n.y} r={n.size * nodeScale} fill={getNodeColor(i)} opacity={interpolate(nodeScale, [0, 1], [0, 0.9])} />
          );
        })}

        {/* Propagation pulse */}
        {frame > pulseStart && (
          <circle
            cx={960 + nodes[0].x}
            cy={540 + nodes[0].y}
            r={pulseRadius}
            fill="none"
            stroke={COLORS.tealLight}
            strokeWidth={2}
            opacity={pulseOpacity}
          />
        )}
      </svg>

      {/* Label */}
      <div style={{ position: "absolute", bottom: 80, opacity: labelOpacity, fontSize: 24, color: COLORS.muted, fontFamily: "system-ui", textAlign: "center", width: "100%" }}>
        Opinions spread through social network connections
      </div>
    </AbsoluteFill>
  );
};

/* ─── Scene 5: Results + Interview (22-27s, frames 660-809) ─── */

const ResultsAndInterview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  // Results bars
  const bars = [
    { label: "Strongly Support", value: 0.14, color: COLORS.tealLight },
    { label: "Support", value: 0.20, color: COLORS.teal },
    { label: "Neutral", value: 0.18, color: COLORS.muted },
    { label: "Oppose", value: 0.30, color: "#f59e0b" },
    { label: "Strongly Oppose", value: 0.18, color: COLORS.red },
  ];

  // Interview chat messages
  const chatMessages = [
    { from: "user", text: "Why do you oppose the congestion tax?", delay: 60 },
    {
      from: "agent",
      text: "It's $15 a day — over $300/month just to drive to work. My neighbor Carlos showed me the math. It feels like punishing outer-borough commuters.",
      delay: 80,
    },
  ];

  // Split view slide-in
  const leftSlide = spring({ frame: Math.max(0, frame - 5), fps, config: { damping: 18 } });
  const rightSlide = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 18 } });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: "center", alignItems: "center", padding: 60 }}>
      {/* Title */}
      <div style={{ position: "absolute", top: 50, opacity: titleOpacity, fontSize: 40, color: COLORS.cream, fontWeight: 300, fontFamily: "system-ui", textAlign: "center", width: "100%" }}>
        NYC Congestion Pricing &mdash; Results
      </div>

      <div style={{ display: "flex", gap: 24, width: 1600, marginTop: 40 }}>
        {/* Left: Bar chart results */}
        <div style={{ flex: 1, opacity: interpolate(leftSlide, [0, 1], [0, 1]), transform: `translateX(${interpolate(leftSlide, [0, 1], [-40, 0])}px)` }}>
          <div style={{ backgroundColor: COLORS.surface, borderRadius: 16, border: `1px solid ${COLORS.border}`, padding: 28, height: "100%" }}>
            <div style={{ fontSize: 16, color: COLORS.muted, fontFamily: "system-ui", marginBottom: 6, textTransform: "uppercase", letterSpacing: 2 }}>
              Position Distribution
            </div>
            <div style={{ fontSize: 14, color: COLORS.muted, fontFamily: "system-ui", marginBottom: 24 }}>
              500 agents &middot; 5 timesteps
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {bars.map((bar, i) => {
                const barDelay = 25 + i * 8;
                const barWidth = spring({ frame: Math.max(0, frame - barDelay), fps, config: { damping: 15 } });
                const labelOpacity = interpolate(frame, [barDelay, barDelay + 10], [0, 1], { extrapolateRight: "clamp" });

                return (
                  <div key={bar.label} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 150, textAlign: "right", fontSize: 16, color: COLORS.muted, fontFamily: "system-ui", opacity: labelOpacity }}>
                      {bar.label}
                    </div>
                    <div style={{ flex: 1, height: 32, backgroundColor: COLORS.bg, borderRadius: 6, overflow: "hidden" }}>
                      <div style={{ width: `${bar.value * 100 * barWidth}%`, height: "100%", backgroundColor: bar.color, borderRadius: 6 }} />
                    </div>
                    <div style={{ width: 50, textAlign: "left", fontSize: 16, color: COLORS.cream, fontFamily: "monospace", opacity: labelOpacity }}>
                      {Math.round(bar.value * 100 * barWidth)}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Interview chat */}
        <div style={{ flex: 1, opacity: interpolate(rightSlide, [0, 1], [0, 1]), transform: `translateX(${interpolate(rightSlide, [0, 1], [40, 0])}px)` }}>
          <div style={{ backgroundColor: COLORS.surface, borderRadius: 16, border: `1px solid ${COLORS.border}`, overflow: "hidden", height: "100%", display: "flex", flexDirection: "column" }}>
            {/* Chat header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, backgroundColor: "#0c0c0c" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", backgroundColor: `${COLORS.teal}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: COLORS.teal, fontFamily: "system-ui", fontWeight: 600 }}>
                  MS
                </div>
                <div>
                  <div style={{ fontSize: 14, color: COLORS.cream, fontFamily: "system-ui" }}>Maria Santos</div>
                  <div style={{ fontSize: 11, color: COLORS.muted, fontFamily: "system-ui" }}>Agent #042 &middot; Oppose (Firm)</div>
                </div>
              </div>
              <div style={{ fontSize: 11, color: COLORS.teal, fontFamily: "system-ui" }}>Interview Mode</div>
            </div>

            {/* Chat messages */}
            <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column", gap: 14, justifyContent: "center" }}>
              {chatMessages.map((msg, i) => {
                const msgOpacity = interpolate(frame, [msg.delay, msg.delay + 15], [0, 1], { extrapolateRight: "clamp" });
                const msgY = interpolate(frame, [msg.delay, msg.delay + 15], [10, 0], { extrapolateRight: "clamp" });

                if (msg.from === "user") {
                  return (
                    <div key={i} style={{ opacity: msgOpacity, transform: `translateY(${msgY}px)`, display: "flex", justifyContent: "flex-end" }}>
                      <div style={{ backgroundColor: `${COLORS.teal}15`, border: `1px solid ${COLORS.teal}30`, borderRadius: "14px 14px 4px 14px", padding: "10px 16px", maxWidth: "85%" }}>
                        <span style={{ fontSize: 15, color: COLORS.cream, fontFamily: "system-ui" }}>{msg.text}</span>
                      </div>
                    </div>
                  );
                }
                return (
                  <div key={i} style={{ opacity: msgOpacity, transform: `translateY(${msgY}px)`, display: "flex", justifyContent: "flex-start" }}>
                    <div style={{ backgroundColor: "#1a1a1a", border: `1px solid ${COLORS.border}`, borderRadius: "14px 14px 14px 4px", padding: "10px 16px", maxWidth: "85%" }}>
                      <span style={{ fontSize: 15, color: "#e5e5e5", fontFamily: "system-ui", lineHeight: 1.5 }}>{msg.text}</span>
                    </div>
                  </div>
                );
              })}

              {/* Typing indicator appears after messages */}
              {(() => {
                const typingOpacity = interpolate(frame, [110, 120], [0, 1], { extrapolateRight: "clamp" });
                return (
                  <div style={{ opacity: typingOpacity, display: "flex", justifyContent: "flex-end" }}>
                    <div style={{ backgroundColor: `${COLORS.teal}15`, border: `1px solid ${COLORS.teal}30`, borderRadius: "14px 14px 4px 14px", padding: "10px 16px" }}>
                      <span style={{ fontSize: 15, color: COLORS.cream, fontFamily: "system-ui" }}>What would change your mind?</span>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Scene 6: CTA (27-30s, frames 810-899) ─── */

const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 15, mass: 0.8 } });
  const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], { extrapolateRight: "clamp" });
  const ctaOpacity = interpolate(frame, [40, 60], [0, 1], { extrapolateRight: "clamp" });

  // Subtle glow pulse
  const glowOpacity = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.05, 0.15]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: "center", alignItems: "center" }}>
      {/* Glow */}
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", backgroundColor: COLORS.teal, opacity: glowOpacity, filter: "blur(120px)" }} />

      <div style={{ textAlign: "center", transform: `scale(${scale})`, zIndex: 1 }}>
        <div style={{ fontSize: 100, fontWeight: 300, color: COLORS.cream, letterSpacing: -2, fontFamily: "system-ui", marginBottom: 8 }}>
          d<span style={{ color: COLORS.teal }}>o</span>xia<span style={{ color: COLORS.teal }}>.ai</span>
        </div>
        <div style={{ opacity: subtitleOpacity, fontSize: 32, color: COLORS.muted, fontFamily: "system-ui", marginTop: 16, letterSpacing: 4 }}>
          Predictive Population Intelligence
        </div>
        <div style={{ opacity: ctaOpacity, marginTop: 40 }}>
          <div style={{ display: "inline-block", padding: "14px 40px", backgroundColor: COLORS.teal, borderRadius: 12, fontSize: 24, color: "white", fontFamily: "system-ui", fontWeight: 500 }}>
            Request Early Access
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Main Composition ─── */

export const HeroVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence from={0} durationInFrames={120}>
        <LogoReveal />
      </Sequence>
      <Sequence from={120} durationInFrames={150}>
        <ProblemStatement />
      </Sequence>
      <Sequence from={270} durationInFrames={210}>
        <PlatformUIDemo />
      </Sequence>
      <Sequence from={480} durationInFrames={180}>
        <NetworkSimulation />
      </Sequence>
      <Sequence from={660} durationInFrames={150}>
        <ResultsAndInterview />
      </Sequence>
      <Sequence from={810} durationInFrames={90}>
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
