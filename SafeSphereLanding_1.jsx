import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Shield, ShieldCheck, MapPin, Route, Flame, BrainCircuit, Users, Radar,
  Sun, Moon, ChevronRight, Check, AlertTriangle, Lightbulb, Camera, Siren,
  Construction, ArrowRight, Sparkles, Activity, TrendingUp, Navigation,
  Eye, CloudRain, Wifi, Database, Code2, Layers, Palette, Cpu, Github,
  Twitter, Mail, Menu, X, Clock, BarChart3, MessageSquareWarning, Gauge,
  ArrowUpRight, CheckCircle2, CircleDot,
} from "lucide-react";

/* ---------------------------------- helpers ---------------------------------- */

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView(0.15);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${delay}ms, transform .7s cubic-bezier(.16,1,.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function useCountUp(target, inView, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  return val;
}

/* ---------------------------------- data ---------------------------------- */

const NAV_LINKS = [
  { label: "Platform", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Civic action", href: "#civic" },
  { label: "Stack", href: "#stack" },
];

const PROBLEM_ITEMS = [
  "Danger is discovered after it happens, from a headline or a report",
  "Safety apps rely on stale, city-published crime data, if any at all",
  "No single view combines lighting, crowd density, weather and CCTV gaps",
  "Authorities lack a prioritized, evidence-backed action list to act on",
];

const SOLUTION_ITEMS = [
  "SafeSphere scores every route before you walk it, not after",
  "Live signals from community reports, sensors and city feeds, fused hourly",
  "One model, six inputs: reports, crime, weather, light, CCTV, crowd density",
  "Every prediction ships with a civic action plan authorities can execute",
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "AI Safety Score",
    desc: "A live 0–100 score for any street, block or venue, recalculated as conditions change.",
    tag: "Core signal",
  },
  {
    icon: Route,
    title: "Safe Route Navigation",
    desc: "Turn-by-turn directions that trade a few extra minutes for measurably lower risk.",
    tag: "Navigation",
  },
  {
    icon: Flame,
    title: "Live Risk Heatmap",
    desc: "A city-wide map that shifts with the hour, lighting up as dusk and crowds change risk.",
    tag: "Visualization",
  },
  {
    icon: BrainCircuit,
    title: "Explainable AI",
    desc: "Every score comes with the exact reasons behind it: no black-box warnings.",
    tag: "Transparency",
  },
  {
    icon: MapPin,
    title: "Nearby Safe Zones",
    desc: "Police posts, 24/7 stores and well-lit refuges surfaced the moment risk rises.",
    tag: "Real-time",
  },
  {
    icon: Users,
    title: "Community Intelligence",
    desc: "Verified resident reports weighted and cross-checked against sensor data.",
    tag: "Crowd-sourced",
  },
];

const HOW_STEPS = [
  {
    icon: Database,
    title: "Collect signals",
    desc: "Community reports, public crime records, weather, streetlights, CCTV coverage and crowd density stream in continuously.",
  },
  {
    icon: BrainCircuit,
    title: "Model the risk",
    desc: "A predictive model weighs every signal against time of day, season and historical incident patterns.",
  },
  {
    icon: Gauge,
    title: "Generate the score",
    desc: "Each location gets a live safety score with a plain-language reason attached, not just a number.",
  },
  {
    icon: Route,
    title: "Recommend the route",
    desc: "SafeSphere compares nearby paths and surfaces the one with the lowest predicted risk.",
  },
  {
    icon: Siren,
    title: "Alert before impact",
    desc: "If risk spikes en route, the traveler and nearby community members are notified in seconds.",
  },
];

const CIVIC_ACTIONS = [
  {
    icon: Lightbulb,
    type: "Streetlight repair",
    location: "Sector 12, MG Road underpass",
    confidence: 94,
    priority: "Critical",
    status: "Pending",
    detail: "6 outages reported in 14 days; correlates with a 41% night-time risk increase.",
  },
  {
    icon: Camera,
    type: "CCTV installation",
    location: "Lakeview Junction, north exit",
    confidence: 89,
    priority: "High",
    status: "In progress",
    detail: "Zero coverage across a high-footfall transit point flagged by 22 community reports.",
  },
  {
    icon: Siren,
    type: "Increased patrol",
    location: "College Road, 10 PM – 1 AM window",
    confidence: 91,
    priority: "High",
    status: "Approved",
    detail: "Incident density peaks sharply after 10 PM against near-zero patrol presence.",
  },
  {
    icon: Construction,
    type: "Infrastructure repair",
    location: "Station Road, broken pavement stretch",
    confidence: 87,
    priority: "Medium",
    status: "Pending",
    detail: "Poor walking surface forces pedestrians into unlit carriageway at night.",
  },
];

const STATS = [
  { icon: Route, value: 52400, suffix: "+", label: "Routes analyzed" },
  { icon: MessageSquareWarning, value: 12800, suffix: "+", label: "Community reports verified" },
  { icon: Gauge, value: 94, suffix: "%", label: "Prediction accuracy" },
  { icon: Clock, value: 3.2, suffix: "min", label: "Average alert time", decimals: 1 },
];

const TECH_STACK = [
  { icon: Code2, label: "Next.js" },
  { icon: Layers, label: "React" },
  { icon: Palette, label: "Tailwind CSS" },
  { icon: Sparkles, label: "Framer Motion" },
  { icon: Cpu, label: "Predictive AI" },
  { icon: Wifi, label: "Lucide Icons" },
];

const HEATMAP_CELLS = [
  2, 3, 1, 4, 2, 1, 3, 4, 3, 2, 1, 2, 3, 4, 4, 1, 1, 2, 3, 1, 2, 4, 3, 2, 1,
  3, 2, 1, 4, 3, 1, 2, 3, 2, 1, 4, 2, 3, 1, 2, 1, 4, 3, 2, 1, 3, 2, 4, 1, 2,
  3, 1, 2, 4, 3, 1, 2, 3, 4, 1,
];

const RADAR_BLIPS = [
  { top: "28%", left: "62%", level: "safe" },
  { top: "48%", left: "30%", level: "risk" },
  { top: "68%", left: "58%", level: "watch" },
  { top: "38%", left: "44%", level: "safe" },
  { top: "60%", left: "74%", level: "watch" },
  { top: "22%", left: "38%", level: "risk" },
];

/* ---------------------------------- primitives ---------------------------------- */

function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-dot" />
      {children}
    </div>
  );
}

function GlowCard({ children, className = "", style = {} }) {
  return (
    <div className={`glow-card ${className}`} style={style}>
      {children}
    </div>
  );
}

function PriorityBadge({ priority }) {
  return <span className={`priority-badge priority-${priority.toLowerCase()}`}>{priority}</span>;
}

function StatusPill({ status }) {
  const cls = status.toLowerCase().replace(" ", "-");
  return <span className={`status-pill status-${cls}`}>{status}</span>;
}

/* ---------------------------------- sections ---------------------------------- */

function NavBar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">
            <Radar size={18} strokeWidth={2.2} />
          </span>
          <span className="brand-name">SafeSphere<span className="brand-ai">AI</span></span>
        </a>

        <nav className="nav-links">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href="#cta" className="btn btn-primary btn-sm">
            Get early access
          </a>
          <button className="menu-toggle" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="mobile-link" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#cta" className="btn btn-primary" onClick={() => setOpen(false)}>
            Get early access
          </a>
        </div>
      )}
    </header>
  );
}

function RadarDashboard() {
  return (
    <div className="dash-mock">
      <div className="dash-topbar">
        <div className="dash-topbar-left">
          <span className="live-dot" />
          SafeSphere AI &middot; Live prediction
        </div>
        <div className="dash-topbar-right">Bengaluru &middot; 9:42 PM</div>
      </div>

      <div className="dash-grid">
        <div className="dash-panel dash-score">
          <div className="score-ring-wrap">
            <svg viewBox="0 0 120 120" className="score-ring">
              <circle cx="60" cy="60" r="52" className="score-ring-track" />
              <circle cx="60" cy="60" r="52" className="score-ring-fill" />
            </svg>
            <div className="score-ring-label">
              <span className="score-number">82</span>
              <span className="score-unit">/ 100</span>
            </div>
          </div>
          <p className="score-caption">Safety score &middot; MG Road corridor</p>
          <div className="score-reasons">
            <span><Check size={12} /> Well-lit, active CCTV</span>
            <span><Check size={12} /> Moderate crowd density</span>
          </div>
        </div>

        <div className="dash-panel dash-radar">
          <div className="radar-scope">
            <div className="radar-rings">
              <span />
              <span />
              <span />
            </div>
            <div className="radar-sweep" />
            {RADAR_BLIPS.map((b, i) => (
              <span
                key={i}
                className={`radar-blip blip-${b.level}`}
                style={{ top: b.top, left: b.left, animationDelay: `${i * 0.4}s` }}
              />
            ))}
          </div>
          <p className="radar-caption">Live risk radar &middot; 1.2 km radius</p>
        </div>

        <div className="dash-panel dash-zones">
          <p className="zones-title">Nearby safe zones</p>
          <div className="zone-row">
            <MapPin size={13} /> 24/7 pharmacy <span>180 m</span>
          </div>
          <div className="zone-row">
            <ShieldCheck size={13} /> Police outpost <span>410 m</span>
          </div>
          <div className="zone-row">
            <Users size={13} /> Well-lit plaza <span>620 m</span>
          </div>
          <div className="route-note">
            <Route size={13} /> Suggested route adds 4 min, cuts risk by 63%
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg-glow" aria-hidden="true" />
      <div className="hero-inner">
        <Reveal>
          <Eyebrow>Predictive safety, before the incident</Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="hero-title">
            Know a street is unsafe
            <br />
            <span className="hero-title-accent">before you walk it.</span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="hero-sub">
            SafeSphere AI fuses community reports, public crime data, weather, streetlight
            status, CCTV coverage and crowd density into one predictive score, then routes
            you around the risk instead of reporting it after the fact.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="hero-cta-row">
            <a href="#cta" className="btn btn-primary">
              Get early access <ArrowRight size={16} />
            </a>
            <a href="#dashboard" className="btn btn-ghost">
              See it predict <ChevronRight size={16} />
            </a>
          </div>
        </Reveal>
        <Reveal delay={320}>
          <div className="hero-trust">
            <span><CheckCircle2 size={14} /> 94% prediction accuracy</span>
            <span><CheckCircle2 size={14} /> 6 live data signals</span>
            <span><CheckCircle2 size={14} /> Built for city-scale deployment</span>
          </div>
        </Reveal>

        <Reveal delay={400} className="hero-dash-wrap">
          <RadarDashboard />
        </Reveal>
      </div>
    </section>
  );
}

function ProblemSolution() {
  return (
    <section className="section" id="problem">
      <Reveal>
        <Eyebrow>Reactive vs predictive</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <h2 className="section-title">Safety apps tell you what happened. SafeSphere tells you what's about to.</h2>
      </Reveal>

      <div className="compare-grid">
        <Reveal delay={100}>
          <div className="compare-card compare-problem">
            <div className="compare-head">
              <AlertTriangle size={18} />
              <span>Today's safety apps</span>
            </div>
            <ul className="compare-list">
              {PROBLEM_ITEMS.map((t) => (
                <li key={t}>
                  <X size={14} className="compare-icon-bad" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="compare-card compare-solution">
            <div className="compare-head">
              <ShieldCheck size={18} />
              <span>SafeSphere AI</span>
            </div>
            <ul className="compare-list">
              {SOLUTION_ITEMS.map((t) => (
                <li key={t}>
                  <Check size={14} className="compare-icon-good" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section" id="features">
      <Reveal>
        <Eyebrow>The platform</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <h2 className="section-title">Six signals, one predictive score</h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="section-sub">
          Every feature below runs on the same underlying model, so a change in one signal,
          a broken streetlight, a sudden storm, ripples through the whole platform instantly.
        </p>
      </Reveal>

      <div className="feature-grid">
        {FEATURES.map((f, i) => (
          <Reveal delay={140 + i * 70} key={f.title}>
            <GlowCard className="feature-card">
              <div className="feature-icon">
                <f.icon size={20} strokeWidth={1.8} />
              </div>
              <span className="feature-tag">{f.tag}</span>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <Reveal>
        <Eyebrow>How it works</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <h2 className="section-title">From raw signal to a safer step, in five stages</h2>
      </Reveal>

      <div className="flow-wrap">
        <div className="flow-line" aria-hidden="true" />
        <div className="flow-grid">
          {HOW_STEPS.map((s, i) => (
            <Reveal delay={120 + i * 100} key={s.title} className="flow-step">
              <div className="flow-node">
                <div className="flow-icon">
                  <s.icon size={18} strokeWidth={1.8} />
                </div>
                <span className="flow-index">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h4 className="flow-title">{s.title}</h4>
              <p className="flow-desc">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardShowcase() {
  return (
    <section className="section" id="dashboard">
      <div className="showcase-grid">
        <Reveal>
          <div>
            <Eyebrow>Live risk heatmap</Eyebrow>
            <h2 className="section-title showcase-title">
              A city that recolors itself as the sun goes down
            </h2>
            <p className="section-sub showcase-sub">
              Each cell recalculates hourly against lighting, crowd density and reported
              incidents. Tap any zone in the real product to see the exact factors behind
              its score, no unexplained red patches.
            </p>
            <ul className="showcase-legend">
              <li><span className="legend-dot legend-safe" /> Low risk</li>
              <li><span className="legend-dot legend-watch" /> Elevated</li>
              <li><span className="legend-dot legend-risk" /> High risk</li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <GlowCard className="heatmap-card">
            <div className="heatmap-head">
              <span><Flame size={14} /> Live risk heatmap</span>
              <span className="heatmap-time">Updated 3 min ago</span>
            </div>
            <div className="heatmap-grid">
              {HEATMAP_CELLS.map((lvl, i) => (
                <span key={i} className={`heat-cell heat-${lvl}`} style={{ animationDelay: `${(i % 12) * 60}ms` }} />
              ))}
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}

function CivicAction() {
  return (
    <section className="section" id="civic">
      <Reveal>
        <Eyebrow>For city authorities</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <h2 className="section-title">The civic action dashboard</h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="section-sub">
          SafeSphere doesn't stop at a warning. It converts risk clusters into a
          prioritized, evidence-backed action list that cities can actually execute:
          repair a light, place a camera, add a patrol shift.
        </p>
      </Reveal>

      <div className="civic-grid">
        {CIVIC_ACTIONS.map((a, i) => (
          <Reveal delay={140 + i * 80} key={a.type}>
            <GlowCard className="civic-card">
              <div className="civic-top">
                <div className="civic-icon">
                  <a.icon size={18} strokeWidth={1.8} />
                </div>
                <PriorityBadge priority={a.priority} />
              </div>
              <h3 className="civic-type">{a.type}</h3>
              <p className="civic-location"><MapPin size={13} /> {a.location}</p>
              <p className="civic-detail">{a.detail}</p>
              <div className="civic-foot">
                <div className="confidence-wrap">
                  <div className="confidence-track">
                    <div className="confidence-fill" style={{ width: `${a.confidence}%` }} />
                  </div>
                  <span className="confidence-label">{a.confidence}% AI confidence</span>
                </div>
                <StatusPill status={a.status} />
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="section" id="stack">
      <Reveal>
        <Eyebrow>Under the hood</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <h2 className="section-title">Built with a modern, static-first stack</h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="section-sub">
          No backend required for this build, every screen runs on realistic mock data so
          the experience is instant, offline-friendly and demo-ready.
        </p>
      </Reveal>

      <div className="stack-row">
        {TECH_STACK.map((t, i) => (
          <Reveal delay={140 + i * 60} key={t.label} className="stack-item">
            <div className="stack-circle">
              <t.icon size={22} strokeWidth={1.7} />
            </div>
            <span className="stack-label">{t.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function StatCard({ stat }) {
  const [ref, inView] = useInView(0.4);
  const val = useCountUp(stat.value, inView);
  const display = stat.decimals ? val.toFixed(stat.decimals) : Math.round(val).toLocaleString();
  return (
    <div ref={ref} className="stat-card">
      <div className="stat-icon">
        <stat.icon size={18} strokeWidth={1.8} />
      </div>
      <div className="stat-value">
        {display}
        <span className="stat-suffix">{stat.suffix}</span>
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

function Stats() {
  return (
    <section className="section stats-section">
      <div className="stats-grid">
        {STATS.map((s) => (
          <StatCard stat={s} key={s.label} />
        ))}
      </div>
    </section>
  );
}

function CTA() {
  const [submitted, setSubmitted] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <section className="section" id="cta">
      <Reveal>
        <div className="cta-card">
          <div className="cta-radar-bg" aria-hidden="true">
            <div className="radar-rings cta-rings">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="cta-content">
            <Eyebrow>Join the early access program</Eyebrow>
            <h2 className="cta-title">Predict. Protect. Prevent.</h2>
            <p className="cta-sub">
              Be first to route with SafeSphere AI when your city goes live. No spam,
              just a heads-up the moment predictive safety is available near you.
            </p>
            {submitted ? (
              <div className="cta-success">
                <CheckCircle2 size={18} /> You're on the list. Watch your inbox.
              </div>
            ) : (
              <form className="cta-form" onSubmit={onSubmit}>
                <input type="email" required placeholder="you@example.com" className="cta-input" />
                <button type="submit" className="btn btn-primary">
                  Notify me <ArrowRight size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-mark">
            <Radar size={16} strokeWidth={2.2} />
          </span>
          <span className="brand-name">SafeSphere<span className="brand-ai">AI</span></span>
        </div>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} SafeSphere AI. A concept platform built with
          mock data for demonstration purposes.
        </p>
        <div className="footer-socials">
          <a href="#top" aria-label="Github"><Github size={16} /></a>
          <a href="#top" aria-label="Twitter"><Twitter size={16} /></a>
          <a href="#top" aria-label="Mail"><Mail size={16} /></a>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------- root ---------------------------------- */

export default function SafeSphereLanding() {
  const [theme, setTheme] = useState("dark");
  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  return (
    <div data-theme={theme} className="ss-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');

        .ss-root {
          --font-display: 'Space Grotesk', sans-serif;
          --font-body: 'Inter', sans-serif;
        }
        .ss-root[data-theme="dark"] {
          --bg: #0a0e14;
          --bg-soft: #0d1219;
          --surface: rgba(255,255,255,0.045);
          --surface-strong: rgba(255,255,255,0.07);
          --border: rgba(255,255,255,0.09);
          --border-strong: rgba(255,255,255,0.16);
          --text-primary: #edf1f7;
          --text-secondary: #a7b1c2;
          --text-muted: #6b7688;
          --accent: #2dd4bf;
          --accent-strong: #5eead4;
          --accent-2: #f5a623;
          --accent-3: #ff6b6b;
          --accent-on: #04140f;
          --glow: rgba(45,212,191,0.35);
          --nav-bg: rgba(10,14,20,0.72);
        }
        .ss-root[data-theme="light"] {
          --bg: #f6f8fa;
          --bg-soft: #ffffff;
          --surface: rgba(10,14,20,0.035);
          --surface-strong: rgba(10,14,20,0.06);
          --border: rgba(10,14,20,0.09);
          --border-strong: rgba(10,14,20,0.16);
          --text-primary: #10141d;
          --text-secondary: #4c5566;
          --text-muted: #8994a6;
          --accent: #0e9c8c;
          --accent-strong: #0b7d70;
          --accent-2: #b9740f;
          --accent-3: #d94b45;
          --accent-on: #ffffff;
          --glow: rgba(14,156,140,0.22);
          --nav-bg: rgba(246,248,250,0.78);
        }

        .ss-root {
          background: var(--bg);
          color: var(--text-primary);
          font-family: var(--font-body);
          line-height: 1.5;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }
        .ss-root * { box-sizing: border-box; }
        .ss-root a { text-decoration: none; color: inherit; }
        .ss-root ul { list-style: none; margin: 0; padding: 0; }
        .ss-root button { font-family: inherit; cursor: pointer; }
        .ss-root input { font-family: inherit; }

        /* ---------- layout helpers ---------- */
        .section { max-width: 1180px; margin: 0 auto; padding: 96px 24px; }
        @media (max-width: 720px) { .section { padding: 64px 20px; } }

        .eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: var(--font-display); font-size: 12.5px; font-weight: 600;
          letter-spacing: 0.06em; text-transform: uppercase; color: var(--accent);
          margin-bottom: 16px;
        }
        .eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%; background: var(--accent);
          box-shadow: 0 0 10px 2px var(--glow);
          animation: pulse-dot 2s ease-in-out infinite;
        }
        @keyframes pulse-dot { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }

        .section-title {
          font-family: var(--font-display); font-weight: 600;
          font-size: clamp(28px, 3.6vw, 42px); letter-spacing: -0.02em;
          line-height: 1.15; max-width: 780px; margin: 0 0 18px;
        }
        .section-sub {
          font-size: 16px; color: var(--text-secondary); max-width: 620px;
          margin: 0 0 40px; line-height: 1.7;
        }

        .btn {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: var(--font-display); font-weight: 600; font-size: 14.5px;
          padding: 12px 22px; border-radius: 11px; border: 1px solid transparent;
          transition: transform .25s ease, box-shadow .25s ease, background .25s ease, border-color .25s ease;
          white-space: nowrap;
        }
        .btn-sm { padding: 9px 16px; font-size: 13.5px; }
        .btn-primary {
          background: linear-gradient(135deg, var(--accent), var(--accent-strong));
          color: var(--accent-on); box-shadow: 0 0 0 rgba(0,0,0,0);
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px -8px var(--glow); }
        .btn-ghost {
          background: var(--surface); border-color: var(--border); color: var(--text-primary);
        }
        .btn-ghost:hover { background: var(--surface-strong); border-color: var(--border-strong); }

        /* ---------- navbar ---------- */
        .navbar {
          position: sticky; top: 0; z-index: 50;
          border-bottom: 1px solid transparent;
          transition: background .3s ease, border-color .3s ease, backdrop-filter .3s ease;
        }
        .navbar-scrolled {
          background: var(--nav-bg); backdrop-filter: blur(16px) saturate(160%);
          border-bottom-color: var(--border);
        }
        .navbar-inner {
          max-width: 1180px; margin: 0 auto; padding: 16px 24px;
          display: flex; align-items: center; justify-content: space-between; gap: 24px;
        }
        .brand { display: flex; align-items: center; gap: 9px; }
        .brand-mark {
          width: 32px; height: 32px; border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, var(--accent), var(--accent-strong));
          color: var(--accent-on); box-shadow: 0 0 20px -4px var(--glow);
        }
        .brand-name { font-family: var(--font-display); font-weight: 700; font-size: 17px; letter-spacing: -0.01em; }
        .brand-ai { color: var(--accent); }
        .nav-links { display: flex; align-items: center; gap: 30px; }
        .nav-link { font-size: 14px; color: var(--text-secondary); transition: color .2s ease; }
        .nav-link:hover { color: var(--text-primary); }
        .nav-actions { display: flex; align-items: center; gap: 12px; }
        .theme-toggle {
          width: 36px; height: 36px; border-radius: 10px; border: 1px solid var(--border);
          background: var(--surface); color: var(--text-primary);
          display: flex; align-items: center; justify-content: center;
          transition: background .2s ease, transform .2s ease;
        }
        .theme-toggle:hover { background: var(--surface-strong); transform: rotate(20deg); }
        .menu-toggle {
          display: none; width: 36px; height: 36px; border-radius: 10px;
          border: 1px solid var(--border); background: var(--surface); color: var(--text-primary);
          align-items: center; justify-content: center;
        }
        .mobile-menu {
          display: none;
        }
        @media (max-width: 860px) {
          .nav-links { display: none; }
          .btn.btn-primary.btn-sm { display: none; }
          .menu-toggle { display: flex; }
          .mobile-menu {
            display: flex; flex-direction: column; gap: 4px; padding: 8px 20px 20px;
            border-top: 1px solid var(--border); background: var(--nav-bg); backdrop-filter: blur(16px);
          }
          .mobile-link { padding: 12px 4px; font-size: 15px; border-bottom: 1px solid var(--border); }
          .mobile-menu .btn { margin-top: 12px; justify-content: center; }
        }

        /* ---------- hero ---------- */
        .hero { position: relative; padding: 76px 24px 40px; max-width: 1180px; margin: 0 auto; }
        .hero-bg-glow {
          position: absolute; top: -160px; left: 50%; transform: translateX(-50%);
          width: 900px; height: 620px; pointer-events: none; z-index: 0;
          background: radial-gradient(closest-side, var(--glow), transparent 70%);
          opacity: .55; filter: blur(10px);
        }
        .hero-inner { position: relative; z-index: 1; text-align: center; display: flex; flex-direction: column; align-items: center; }
        .hero-title {
          font-family: var(--font-display); font-weight: 700; letter-spacing: -0.03em;
          font-size: clamp(34px, 6vw, 64px); line-height: 1.08; margin: 0 0 22px; max-width: 840px;
        }
        .hero-title-accent {
          background: linear-gradient(135deg, var(--accent), var(--accent-2));
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .hero-sub {
          font-size: clamp(15px, 1.6vw, 18px); color: var(--text-secondary);
          max-width: 620px; margin: 0 0 34px; line-height: 1.7;
        }
        .hero-cta-row { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; margin-bottom: 30px; }
        .hero-trust {
          display: flex; gap: 22px; flex-wrap: wrap; justify-content: center;
          font-size: 13px; color: var(--text-muted); margin-bottom: 56px;
        }
        .hero-trust span { display: inline-flex; align-items: center; gap: 6px; color: var(--text-secondary); }
        .hero-trust svg { color: var(--accent); }
        .hero-dash-wrap { width: 100%; max-width: 980px; }

        /* ---------- dashboard mockup ---------- */
        .dash-mock {
          border-radius: 22px; border: 1px solid var(--border); background: var(--surface);
          backdrop-filter: blur(18px); padding: 18px; box-shadow: 0 40px 90px -30px rgba(0,0,0,0.45);
          text-align: left;
        }
        .dash-topbar { display: flex; align-items: center; justify-content: space-between; padding: 4px 10px 16px; }
        .dash-topbar-left { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: var(--text-primary); }
        .dash-topbar-right { font-size: 12px; color: var(--text-muted); }
        .live-dot {
          width: 7px; height: 7px; border-radius: 50%; background: var(--accent-3);
          box-shadow: 0 0 8px 2px var(--accent-3); animation: pulse-dot 1.6s ease-in-out infinite;
        }
        .dash-grid { display: grid; grid-template-columns: 1fr 1.3fr 1fr; gap: 14px; }
        @media (max-width: 820px) { .dash-grid { grid-template-columns: 1fr; } }
        .dash-panel {
          background: var(--bg-soft); border: 1px solid var(--border); border-radius: 16px; padding: 18px;
        }
        .dash-score { display: flex; flex-direction: column; align-items: center; text-align: center; }
        .score-ring-wrap { position: relative; width: 120px; height: 120px; margin-bottom: 10px; }
        .score-ring { width: 120px; height: 120px; transform: rotate(-90deg); }
        .score-ring-track { fill: none; stroke: var(--border); stroke-width: 9; }
        .score-ring-fill {
          fill: none; stroke: var(--accent); stroke-width: 9; stroke-linecap: round;
          stroke-dasharray: 326.7; stroke-dashoffset: 58.8;
          filter: drop-shadow(0 0 6px var(--glow));
        }
        .score-ring-label { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .score-number { font-family: var(--font-display); font-size: 30px; font-weight: 700; }
        .score-unit { font-size: 11px; color: var(--text-muted); }
        .score-caption { font-size: 12.5px; color: var(--text-secondary); margin: 4px 0 10px; }
        .score-reasons { display: flex; flex-direction: column; gap: 6px; align-self: flex-start; margin-top: auto; }
        .score-reasons span { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--text-muted); }
        .score-reasons svg { color: var(--accent); flex-shrink: 0; }

        .dash-radar { display: flex; flex-direction: column; align-items: center; }
        .radar-scope {
          position: relative; width: 190px; height: 190px; border-radius: 50%;
          background: radial-gradient(circle, rgba(45,212,191,0.08), transparent 70%);
          overflow: hidden; margin-bottom: 10px;
        }
        .radar-rings { position: absolute; inset: 0; }
        .radar-rings span {
          position: absolute; border: 1px solid var(--border); border-radius: 50%;
        }
        .radar-rings span:nth-child(1) { inset: 0; }
        .radar-rings span:nth-child(2) { inset: 24px; }
        .radar-rings span:nth-child(3) { inset: 48px; }
        .radar-sweep {
          position: absolute; inset: 0; border-radius: 50%;
          background: conic-gradient(from 0deg, var(--glow), transparent 32%);
          animation: spin 4s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .radar-blip {
          position: absolute; width: 8px; height: 8px; border-radius: 50%;
          transform: translate(-50%, -50%); animation: blip-pulse 2.2s ease-in-out infinite;
        }
        .blip-safe { background: var(--accent); box-shadow: 0 0 8px 2px var(--glow); }
        .blip-watch { background: var(--accent-2); box-shadow: 0 0 8px 2px rgba(245,166,35,0.4); }
        .blip-risk { background: var(--accent-3); box-shadow: 0 0 8px 2px rgba(255,107,107,0.4); }
        @keyframes blip-pulse { 0%,100% { opacity: 0.5; transform: translate(-50%,-50%) scale(0.9); } 50% { opacity: 1; transform: translate(-50%,-50%) scale(1.2); } }
        .radar-caption { font-size: 12px; color: var(--text-muted); text-align: center; }

        .dash-zones { display: flex; flex-direction: column; }
        .zones-title { font-size: 12.5px; font-weight: 600; color: var(--text-primary); margin: 0 0 12px; }
        .zone-row {
          display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--text-secondary);
          padding: 8px 0; border-bottom: 1px solid var(--border);
        }
        .zone-row svg { color: var(--accent); flex-shrink: 0; }
        .zone-row span { margin-left: auto; color: var(--text-muted); font-size: 11.5px; }
        .route-note {
          margin-top: 14px; display: flex; align-items: center; gap: 8px; font-size: 12px;
          color: var(--accent); background: rgba(45,212,191,0.08); padding: 10px 12px; border-radius: 10px;
        }

        /* ---------- glow card ---------- */
        .glow-card {
          position: relative; background: var(--surface); border: 1px solid var(--border);
          border-radius: 18px; padding: 26px; transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease;
        }
        .glow-card:hover {
          transform: translateY(-4px); border-color: var(--accent);
          box-shadow: 0 20px 50px -20px var(--glow);
        }

        /* ---------- problem / solution ---------- */
        .compare-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        @media (max-width: 760px) { .compare-grid { grid-template-columns: 1fr; } }
        .compare-card { border-radius: 18px; padding: 30px; border: 1px solid var(--border); }
        .compare-problem { background: var(--surface); }
        .compare-solution {
          background: linear-gradient(180deg, rgba(45,212,191,0.06), var(--surface));
          border-color: rgba(45,212,191,0.35);
        }
        .compare-head {
          display: flex; align-items: center; gap: 10px; font-family: var(--font-display);
          font-weight: 600; font-size: 15px; margin-bottom: 20px;
        }
        .compare-problem .compare-head { color: var(--accent-3); }
        .compare-solution .compare-head { color: var(--accent); }
        .compare-list li {
          display: flex; align-items: flex-start; gap: 10px; font-size: 14.5px;
          color: var(--text-secondary); padding: 10px 0; border-top: 1px solid var(--border);
          line-height: 1.55;
        }
        .compare-list li:first-child { border-top: none; }
        .compare-icon-bad { color: var(--accent-3); margin-top: 3px; flex-shrink: 0; }
        .compare-icon-good { color: var(--accent); margin-top: 3px; flex-shrink: 0; }

        /* ---------- features ---------- */
        .feature-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        @media (max-width: 900px) { .feature-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 560px) { .feature-grid { grid-template-columns: 1fr; } }
        .feature-icon {
          width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, rgba(45,212,191,0.18), rgba(94,234,212,0.05));
          color: var(--accent); margin-bottom: 16px;
        }
        .feature-tag {
          position: absolute; top: 26px; right: 26px; font-size: 10.5px; font-weight: 600;
          letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-muted);
        }
        .feature-title { font-family: var(--font-display); font-size: 17px; font-weight: 600; margin: 0 0 8px; }
        .feature-desc { font-size: 14px; color: var(--text-secondary); line-height: 1.65; margin: 0; }

        /* ---------- how it works ---------- */
        .flow-wrap { position: relative; }
        .flow-line {
          position: absolute; top: 30px; left: 6%; right: 6%; height: 1px;
          background: linear-gradient(90deg, transparent, var(--border) 12%, var(--border) 88%, transparent);
        }
        @media (max-width: 900px) { .flow-line { display: none; } }
        .flow-grid { position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 20px; }
        @media (max-width: 900px) { .flow-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 560px) { .flow-grid { grid-template-columns: 1fr; } }
        .flow-node { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
        .flow-icon {
          width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          background: var(--bg-soft); border: 1px solid var(--border-strong); color: var(--accent);
          box-shadow: 0 0 0 4px var(--bg), 0 0 20px -4px var(--glow); position: relative; z-index: 1;
        }
        .flow-index { font-family: var(--font-display); font-size: 12px; font-weight: 700; color: var(--text-muted); }
        .flow-title { font-family: var(--font-display); font-size: 15.5px; font-weight: 600; margin: 0 0 6px; }
        .flow-desc { font-size: 13.5px; color: var(--text-secondary); line-height: 1.6; margin: 0; }

        /* ---------- dashboard showcase / heatmap ---------- */
        .showcase-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
        @media (max-width: 900px) { .showcase-grid { grid-template-columns: 1fr; } }
        .showcase-title { max-width: 100%; }
        .showcase-sub { max-width: 100%; margin-bottom: 26px; }
        .showcase-legend { display: flex; gap: 20px; flex-wrap: wrap; }
        .showcase-legend li { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-secondary); }
        .legend-dot { width: 9px; height: 9px; border-radius: 3px; display: inline-block; }
        .legend-safe { background: var(--accent); }
        .legend-watch { background: var(--accent-2); }
        .legend-risk { background: var(--accent-3); }
        .heatmap-card { padding: 20px; }
        .heatmap-head { display: flex; align-items: center; justify-content: space-between; font-size: 12.5px; margin-bottom: 14px; color: var(--text-secondary); }
        .heatmap-head span:first-child { display: flex; align-items: center; gap: 6px; font-weight: 600; color: var(--text-primary); }
        .heatmap-time { color: var(--text-muted); }
        .heatmap-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 5px; }
        .heat-cell { aspect-ratio: 1; border-radius: 4px; animation: heat-fade .8s ease both; }
        @keyframes heat-fade { from { opacity: 0; transform: scale(0.6); } to { opacity: 1; transform: scale(1); } }
        .heat-1 { background: rgba(45,212,191,0.22); }
        .heat-2 { background: rgba(45,212,191,0.5); }
        .heat-3 { background: rgba(245,166,35,0.55); }
        .heat-4 { background: rgba(255,107,107,0.65); }

        /* ---------- civic action ---------- */
        .civic-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        @media (max-width: 760px) { .civic-grid { grid-template-columns: 1fr; } }
        .civic-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
        .civic-icon {
          width: 40px; height: 40px; border-radius: 11px; display: flex; align-items: center; justify-content: center;
          background: var(--bg-soft); border: 1px solid var(--border); color: var(--accent-2);
        }
        .priority-badge { font-size: 10.5px; font-weight: 700; letter-spacing: 0.03em; text-transform: uppercase; padding: 5px 10px; border-radius: 999px; }
        .priority-critical { background: rgba(255,107,107,0.14); color: var(--accent-3); }
        .priority-high { background: rgba(245,166,35,0.14); color: var(--accent-2); }
        .priority-medium { background: rgba(45,212,191,0.14); color: var(--accent); }
        .civic-type { font-family: var(--font-display); font-size: 17px; font-weight: 600; margin: 0 0 8px; }
        .civic-location { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--text-secondary); margin: 0 0 10px; }
        .civic-location svg { color: var(--text-muted); flex-shrink: 0; }
        .civic-detail { font-size: 13.5px; color: var(--text-muted); line-height: 1.6; margin: 0 0 20px; }
        .civic-foot { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
        .confidence-wrap { flex: 1; min-width: 140px; }
        .confidence-track { height: 5px; border-radius: 999px; background: var(--border); overflow: hidden; margin-bottom: 6px; }
        .confidence-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--accent), var(--accent-strong)); }
        .confidence-label { font-size: 11.5px; color: var(--text-muted); }
        .status-pill { font-size: 11px; font-weight: 600; padding: 5px 12px; border-radius: 999px; border: 1px solid var(--border); white-space: nowrap; }
        .status-pending { color: var(--text-muted); }
        .status-in-progress { color: var(--accent-2); border-color: rgba(245,166,35,0.3); }
        .status-approved { color: var(--accent); border-color: rgba(45,212,191,0.3); }

        /* ---------- tech stack ---------- */
        .stack-row { display: flex; flex-wrap: wrap; gap: 34px; justify-content: center; margin-top: 12px; }
        .stack-item { display: flex; flex-direction: column; align-items: center; gap: 12px; width: 110px; }
        .stack-circle {
          width: 68px; height: 68px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          background: var(--surface); border: 1px solid var(--border); color: var(--accent);
          box-shadow: 0 0 0 rgba(0,0,0,0); transition: box-shadow .3s ease, transform .3s ease, border-color .3s ease;
        }
        .stack-item:hover .stack-circle { box-shadow: 0 0 26px -4px var(--glow); transform: translateY(-3px); border-color: var(--accent); }
        .stack-label { font-size: 12.5px; color: var(--text-secondary); text-align: center; }

        /* ---------- stats ---------- */
        .stats-section { padding-top: 20px; padding-bottom: 20px; }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
        @media (max-width: 760px) { .stats-grid { grid-template-columns: 1fr 1fr; } }
        .stat-card {
          background: var(--surface); border: 1px solid var(--border); border-radius: 18px;
          padding: 26px; text-align: center;
        }
        .stat-icon {
          width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center;
          background: var(--bg-soft); color: var(--accent); margin: 0 auto 14px;
        }
        .stat-value { font-family: var(--font-display); font-size: 30px; font-weight: 700; margin-bottom: 6px; }
        .stat-suffix { font-size: 18px; color: var(--accent); margin-left: 2px; }
        .stat-label { font-size: 13px; color: var(--text-secondary); }

        /* ---------- cta ---------- */
        .cta-card {
          position: relative; overflow: hidden; border-radius: 26px; border: 1px solid var(--border);
          background: linear-gradient(160deg, rgba(45,212,191,0.1), var(--surface));
          padding: 64px 32px; text-align: center;
        }
        .cta-radar-bg {
          position: absolute; top: 50%; left: 50%; width: 620px; height: 620px;
          transform: translate(-50%, -50%); opacity: 0.35; pointer-events: none;
        }
        .cta-rings span { border-color: rgba(45,212,191,0.25); }
        .cta-content { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; }
        .cta-title { font-family: var(--font-display); font-weight: 700; font-size: clamp(28px, 4vw, 44px); letter-spacing: -0.02em; margin: 0 0 16px; }
        .cta-sub { font-size: 15.5px; color: var(--text-secondary); max-width: 480px; margin: 0 0 30px; line-height: 1.7; }
        .cta-form { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; width: 100%; max-width: 420px; }
        .cta-input {
          flex: 1; min-width: 200px; padding: 12px 16px; border-radius: 11px; border: 1px solid var(--border);
          background: var(--bg-soft); color: var(--text-primary); font-size: 14px;
        }
        .cta-input:focus { outline: none; border-color: var(--accent); }
        .cta-success { display: flex; align-items: center; gap: 8px; color: var(--accent); font-weight: 600; font-size: 15px; }

        /* ---------- footer ---------- */
        .footer { border-top: 1px solid var(--border); padding: 32px 24px; }
        .footer-inner {
          max-width: 1180px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between;
          gap: 16px; flex-wrap: wrap;
        }
        .footer-brand { display: flex; align-items: center; gap: 9px; }
        .footer-copy { font-size: 12.5px; color: var(--text-muted); margin: 0; text-align: center; }
        .footer-socials { display: flex; gap: 14px; color: var(--text-muted); }
        .footer-socials a { display: flex; }
        .footer-socials a:hover { color: var(--accent); }

        @media (prefers-reduced-motion: reduce) {
          .ss-root * { animation: none !important; transition: none !important; }
        }
      `}</style>

      <NavBar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <ProblemSolution />
      <Features />
      <HowItWorks />
      <DashboardShowcase />
      <CivicAction />
      <TechStack />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}
