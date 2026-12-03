import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  Boxes,
  Building2,
  ChartColumn,
  Cloud,
  Compass,
  Copy,
  Database,
  DatabaseZap,
  EyeOff,
  FileText,
  GitMerge,
  Layers,
  Lightbulb,
  LockOpen,
  RefreshCw,
  ScanEye,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Unplug,
  Users,
  Workflow,
} from 'lucide-react';
import Button from '../Button';
import { prefersReducedMotion } from '../../utils/motion';

gsap.registerPlugin(ScrollTrigger);

const ICONS = {
  boxes: Boxes,
  'chart-column': ChartColumn,
  cloud: Cloud,
  compass: Compass,
  copy: Copy,
  database: Database,
  'database-zap': DatabaseZap,
  'eye-off': EyeOff,
  'git-merge': GitMerge,
  layers: Layers,
  lightbulb: Lightbulb,
  unlock: LockOpen,
  refresh: RefreshCw,
  'scan-eye': ScanEye,
  search: Search,
  server: Server,
  'shield-check': ShieldCheck,
  unplug: Unplug,
  workflow: Workflow,
};

function Icon({ name, size = 22, strokeWidth = 1.75 }) {
  const Component = ICONS[name] || Boxes;
  return <Component size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}

function SectionHeading({ pill, titleBefore, titleAccent, lead, tone = 'light', align = 'left' }) {
  return (
    <div className={`di-heading di-heading--${align} di-heading--${tone}`} data-reveal data-reveal-y="24">
      {pill ? (
        <div className={`section-pill${tone === 'dark' ? ' light' : ''}`}>
          <span className="dot" />
          <span>{pill}</span>
        </div>
      ) : null}
      <h2>
        <span className="di-h2-line">{titleBefore}</span>{' '}
        <span className="blue-accent">{titleAccent}</span>
      </h2>
      {lead ? <p className="di-lead">{lead}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero visual: sources → unified data environment → insights          */
/* Coordinates share one 640 × 540 space; HTML cards use % of it.      */
/* ------------------------------------------------------------------ */

const VB_W = 640;
const VB_H = 540;
const pctX = (x) => `${(x / VB_W) * 100}%`;
const pctY = (y) => `${(y / VB_H) * 100}%`;

const SOURCES = [
  { label: 'ERP', Icon: Building2, y: 118 },
  { label: 'CRM', Icon: Users, y: 188 },
  { label: 'Databases', Icon: Database, y: 258 },
  { label: 'Cloud Apps', Icon: Cloud, y: 328 },
  { label: 'Files & Logs', Icon: FileText, y: 398 },
];

const SOURCE_RIGHT = 140;
const HUB = { cx: 318, cy: 272, hw: 92, hh: 53, depth: 16, gap: 30 };
const HUB_LEFT = HUB.cx - HUB.hw;
const HUB_RIGHT = HUB.cx + HUB.hw;
const PANEL_X = 440;

function sourcePath(y, i) {
  const ty = HUB.cy - 22 + i * 11;
  const mid = (SOURCE_RIGHT + HUB_LEFT) / 2;
  return `M ${SOURCE_RIGHT} ${y} C ${mid} ${y}, ${mid} ${ty}, ${HUB_LEFT + 6} ${ty}`;
}

const OUTPUT_PATHS = [
  `M ${HUB_RIGHT - 4} ${HUB.cy - 6} C ${HUB_RIGHT + 22} ${HUB.cy - 6}, ${PANEL_X - 24} 196, ${PANEL_X} 196`,
  `M ${HUB_RIGHT - 4} ${HUB.cy + 8} C ${HUB_RIGHT + 22} ${HUB.cy + 8}, ${PANEL_X - 24} 404, ${PANEL_X} 404`,
];

function rhombus(cx, cy, hw, hh) {
  return `${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh} ${cx - hw},${cy}`;
}

function HubLayer({ cy, tone, index }) {
  const { cx, hw, hh, depth } = HUB;
  const left = `${cx - hw},${cy} ${cx},${cy + hh} ${cx},${cy + hh + depth} ${cx - hw},${cy + depth}`;
  const right = `${cx + hw},${cy} ${cx},${cy + hh} ${cx},${cy + hh + depth} ${cx + hw},${cy + depth}`;
  return (
    <g className="di-hub-layer" style={{ '--i': index }}>
      <polygon points={left} fill={tone.left} />
      <polygon points={right} fill={tone.right} />
      <polygon points={rhombus(cx, cy, hw, hh)} fill={`url(#di-top-${index})`} />
      <polygon
        points={rhombus(cx, cy, hw, hh)}
        fill="none"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1"
      />
    </g>
  );
}

const HUB_TONES = [
  { top: ['#1D4C9E', '#163C80'], left: '#0F2C63', right: '#0B2350' },
  { top: ['#2A6FE0', '#1F58BC'], left: '#184593', right: '#123778' },
  { top: ['#5CA0FF', '#3488FF'], left: '#2465CC', right: '#1B52AA' },
];

function HeroDataEcosystem() {
  const { cx, cy, gap } = HUB;
  const layerY = [cy + gap, cy, cy - gap];
  const topY = layerY[2];

  return (
    <div className="di-viz" role="img" aria-label="Enterprise data sources such as ERP, CRM, databases, cloud applications and files flow into a unified data environment, which feeds operational dashboards and actionable insights.">
      <svg className="di-viz-svg" viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true">
        <defs>
          {HUB_TONES.map((tone, i) => (
            <linearGradient key={i} id={`di-top-${i}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={tone.top[0]} />
              <stop offset="100%" stopColor={tone.top[1]} />
            </linearGradient>
          ))}
          <linearGradient id="di-flow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3488FF" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#7DB4FF" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="di-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3488FF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3488FF" stopOpacity="0" />
          </radialGradient>
          <pattern id="di-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.08)" />
          </pattern>
        </defs>

        <rect x="0" y="0" width={VB_W} height={VB_H} fill="url(#di-grid)" />
        <ellipse cx={cx} cy={cy + 20} rx="190" ry="130" fill="url(#di-glow)" className="di-viz-glow" />

        {/* Inbound flows */}
        {SOURCES.map((source, i) => {
          const d = sourcePath(source.y, i);
          return (
            <g key={source.label} className="di-flow" style={{ '--i': i }}>
              <path d={d} className="di-flow-base" />
              <path d={d} className="di-flow-line" />
              <circle r="3" className="di-packet">
                <animateMotion dur={`${3.2 + i * 0.35}s`} begin={`${1.4 + i * 0.3}s`} repeatCount="indefinite" path={d} />
              </circle>
            </g>
          );
        })}

        {/* Outbound flows */}
        {OUTPUT_PATHS.map((d, i) => (
          <g key={d} className="di-flow di-flow--out" style={{ '--i': i + 5 }}>
            <path d={d} className="di-flow-base" />
            <path d={d} className="di-flow-line" />
            <circle r="3.2" className="di-packet di-packet--out">
              <animateMotion dur={`${2.6 + i * 0.4}s`} begin={`${2.2 + i * 0.4}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
        ))}

        {/* Unified data environment */}
        <g className="di-hub">
          <ellipse cx={cx} cy={cy + gap + 70} rx="104" ry="20" fill="rgba(3,10,30,0.45)" />
          {layerY.map((y, i) => (
            <HubLayer key={y} cy={y} tone={HUB_TONES[i]} index={i} />
          ))}
          <g className="di-hub-core">
            <polygon points={rhombus(cx, topY, 44, 25)} fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
            <polygon points={rhombus(cx, topY, 20, 11.5)} fill="#FFFFFF" />
            <line x1={cx} y1={topY - 62} x2={cx} y2={topY - 12} stroke="rgba(255,255,255,0.4)" strokeDasharray="2 4" />
          </g>
        </g>

        <text x={cx} y={cy + gap + 106} textAnchor="middle" className="di-hub-label">Unified Data Environment</text>
        <text x={cx} y={cy + gap + 124} textAnchor="middle" className="di-hub-sub">Integrated · Replicated · Recoverable</text>
      </svg>

      {/* Sources */}
      <div className="di-sources-caption" style={{ left: 0, top: pctY(62) }}>Data sources</div>
      {SOURCES.map(({ label, Icon: SourceIcon, y }, i) => (
        <div
          key={label}
          className="di-source"
          style={{ left: 0, top: pctY(y), minWidth: pctX(SOURCE_RIGHT), '--i': i }}
        >
          <span className="di-source-icon"><SourceIcon size={14} strokeWidth={2} /></span>
          <span>{label}</span>
        </div>
      ))}

      {/* Live sync chip */}
      <div className="di-sync" style={{ left: pctX(cx), top: pctY(HUB.cy - gap - 96) }}>
        <span className="di-sync-dot" />
        Data in sync
      </div>

      {/* Dashboard */}
      <div className="di-dash" style={{ left: pctX(PANEL_X), top: pctY(62), width: pctX(VB_W - PANEL_X) }}>
        <div className="di-dash-head">
          <span className="di-dash-title">Operations Overview</span>
          <span className="di-dash-live">Live</span>
        </div>
        <div className="di-dash-kpis">
          {['Sales', 'Supply', 'Service'].map((label, i) => (
            <div key={label} className="di-kpi">
              <span className="di-kpi-label">{label}</span>
              <svg viewBox="0 0 48 18" className="di-kpi-spark" aria-hidden="true">
                <polyline
                  points={[
                    '0,14 8,11 16,12 24,7 32,9 40,4 48,5',
                    '0,10 8,12 16,8 24,9 32,6 40,7 48,3',
                    '0,13 8,9 16,10 24,6 32,7 40,5 48,6',
                  ][i]}
                />
              </svg>
            </div>
          ))}
        </div>
        <div className="di-dash-chart">
          <svg viewBox="0 0 180 70" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="di-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3488FF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#3488FF" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[18, 36, 54].map((y) => (
              <line key={y} x1="0" x2="180" y1={y} y2={y} stroke="#EEF2F8" strokeWidth="1" />
            ))}
            <path d="M0 52 C 20 48, 30 40, 48 42 S 80 30, 98 32 S 130 18, 148 20 S 170 10, 180 8 L 180 70 L 0 70 Z" fill="url(#di-area)" />
            <path className="di-dash-line" d="M0 52 C 20 48, 30 40, 48 42 S 80 30, 98 32 S 130 18, 148 20 S 170 10, 180 8" fill="none" stroke="#3488FF" strokeWidth="2" />
            <path d="M0 58 C 24 56, 40 52, 60 53 S 100 46, 120 47 S 160 40, 180 38" fill="none" stroke="#10234F" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        </div>
        <div className="di-dash-bars" aria-hidden="true">
          {[46, 70, 58, 84, 64, 92, 76].map((h, i) => (
            <span key={i} style={{ '--h': `${h}%`, '--i': i }} />
          ))}
        </div>
      </div>

      {/* Insight */}
      <div className="di-insight" style={{ left: pctX(PANEL_X), top: pctY(366), width: pctX(VB_W - PANEL_X) }}>
        <span className="di-insight-icon"><Sparkles size={15} strokeWidth={2} /></span>
        <div>
          <span className="di-insight-title">Actionable insight</span>
          <span className="di-insight-body">Supply variance flagged for review</span>
        </div>
      </div>

      <div className="di-viz-caption" style={{ left: pctX(PANEL_X), top: pctY(474) }}>
        <Activity size={13} strokeWidth={2} /> Dashboards &amp; insights
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Approach: connected 4-step progression, filled on scroll            */
/* ------------------------------------------------------------------ */

function ApproachTimeline({ steps }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const stepEls = Array.from(root.querySelectorAll('.di-step'));
    const setProgress = (p) => {
      root.style.setProperty('--progress', p.toFixed(4));
      stepEls.forEach((el, i) => {
        const threshold = steps.length > 1 ? i / (steps.length - 1) : 0;
        el.classList.toggle('is-active', p >= threshold - 0.02);
      });
    };

    if (prefersReducedMotion()) {
      setProgress(1);
      return undefined;
    }

    setProgress(0);
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: 'top 78%',
      end: 'bottom 55%',
      scrub: 0.4,
      onUpdate: (self) => setProgress(self.progress),
    });
    return () => trigger.kill();
  }, [steps.length]);

  return (
    <div className="di-steps" ref={rootRef} style={{ '--steps': steps.length }}>
      <div className="di-steps-track" aria-hidden="true">
        <span className="di-steps-fill" />
      </div>
      <ol>
        {steps.map((step) => (
          <li key={step.number} className="di-step">
            <span className="di-step-node">
              <Icon name={step.icon} size={22} />
            </span>
            <span className="di-step-num">Step {step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function DataIntelligence({ solution, onDiscuss, onExploreCapabilities }) {
  const { challenges, capabilities, process, technologies, outcomes } = solution;

  return (
    <div className="di-page" data-solution={solution.id}>
      {/* Hero */}
      <section className="di-hero">
        <div className="container di-hero-grid">
          <div className="di-hero-copy">
            <div className="section-pill light di-hero-pill">
              <span className="dot" />
              <span>{solution.pill}</span>
            </div>
            <h1>
              <span className="di-hero-line">{solution.heroTitle}</span>{' '}
              <span className="accent-italic">{solution.heroAccent}</span>
            </h1>
            <p className="di-hero-lead">{solution.lead}</p>
            <div className="di-hero-actions">
              <Button variant="type1" size="hero" onClick={onDiscuss}>
                {solution.primaryCta}
              </Button>
              <Button variant="type2" size="hero" onClick={onExploreCapabilities}>
                {solution.secondaryCta}
              </Button>
            </div>
          </div>
          <div className="di-hero-visual">
            <HeroDataEcosystem />
          </div>
        </div>
      </section>

      {/* Business challenge */}
      {challenges && (
        <section className="di-section di-challenges">
          <div className="container di-challenges-grid">
            <div className="di-challenges-intro">
              <SectionHeading {...challenges} />
            </div>
            <div
              className="di-challenge-cards"
              data-reveal-stagger="0.08"
              data-reveal-y="24"
              data-reveal-duration="0.55"
            >
              {challenges.items.map((item) => (
                <article key={item.title} className="di-challenge" data-reveal-child>
                  <span className="di-challenge-icon">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Capabilities */}
      {capabilities && (
        <section className="di-section di-capabilities" id="capabilities">
          <div className="container">
            <div className="di-split-head">
              <SectionHeading
                pill={capabilities.pill}
                titleBefore={capabilities.titleBefore}
                titleAccent={capabilities.titleAccent}
              />
              <p className="di-lead di-split-lead" data-reveal data-reveal-y="24" data-reveal-delay="0.08">
                {capabilities.lead}
              </p>
            </div>
            <div
              className="di-cap-grid"
              data-reveal-stagger="0.07"
              data-reveal-y="28"
              data-reveal-duration="0.6"
            >
              {capabilities.items.map((item, index) => (
                <article key={item.title} className="di-cap" data-reveal-child tabIndex={0}>
                  <div className="di-cap-top">
                    <span className="di-cap-icon">
                      <Icon name={item.icon} size={22} />
                    </span>
                    <span className="di-cap-num">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  {item.tags?.length ? (
                    <ul className="di-cap-tags">
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Approach */}
      {process && (
        <section className="di-section di-approach">
          <div className="container">
            <SectionHeading {...process} align="center" />
            <ApproachTimeline steps={process.steps} />
          </div>
        </section>
      )}

      {/* Technology ecosystem */}
      {technologies && (
        <section className="di-section di-tech">
          <div className="container">
            <SectionHeading {...technologies} align="center" />
            <div className="di-tech-panel" data-reveal data-reveal-y="28" data-reveal-delay="0.05">
              {technologies.groups.map((group) => (
                <div key={group.title} className="di-tech-row">
                  <div className="di-tech-cat">
                    <span className="di-tech-cat-icon">
                      <Icon name={group.icon} size={18} />
                    </span>
                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.body}</p>
                    </div>
                  </div>
                  <ul className="di-tech-items">
                    {group.items.map((tech) => (
                      <li key={tech.name} className="di-tech-tile">
                        {tech.logo ? (
                          <img className="di-tech-logo" src={tech.logo} alt="" aria-hidden="true" />
                        ) : (
                          <span className="di-tech-mark" aria-hidden="true">{tech.mark}</span>
                        )}
                        <span className="di-tech-name">{tech.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Outcomes */}
      {outcomes && (
        <section className="di-section di-outcomes">
          <div className="container">
            <div className="di-outcomes-panel">
              <SectionHeading {...outcomes} tone="dark" />
              <div
                className="di-outcome-grid"
                data-reveal-stagger="0.08"
                data-reveal-y="24"
                data-reveal-duration="0.55"
              >
                {outcomes.items.map((item) => (
                  <article key={item.title} className="di-outcome" data-reveal-child>
                    <span className="di-outcome-icon">
                      <Icon name={item.icon} size={22} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <style>{DI_STYLES}</style>
    </div>
  );
}

const DI_STYLES = `
.di-page {
  --navy: #10234F;
  --navy-deep: #0B1A3D;
  --di-border: #E6ECF4;
  --di-surface: #F6F8FC;
  background: #FFFFFF;
}
.di-page .section-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 24px;
  padding: 0 10px;
  border: 1px solid var(--border);
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  color: var(--body);
  margin-bottom: 20px;
  width: fit-content;
}
.di-page .section-pill .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--primary);
}
.di-page .section-pill.light {
  border-color: rgba(255, 255, 255, 0.28);
  color: rgba(255, 255, 255, 0.92);
  background: rgba(255, 255, 255, 0.04);
}
.di-page .section-pill.light .dot { background: #5CA0FF; }

/* ---------- Shared headings ---------- */
.di-section { padding: 120px 0; }
.di-heading h2 {
  margin: 0;
  max-width: 820px;
  font-size: 48px;
  line-height: 58px;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--heading);
}
.di-heading .di-h2-line { display: block; }
.di-heading .blue-accent { display: block; color: var(--primary); }
.di-heading--center { text-align: center; }
.di-heading--center .section-pill,
.di-heading--center h2,
.di-heading--center .di-lead { margin-left: auto; margin-right: auto; }
.di-heading--dark h2 { color: #FFFFFF; }
.di-heading--dark .blue-accent { color: #6AA8FF; }
.di-lead {
  margin: 18px 0 0;
  max-width: 640px;
  font-size: 17px;
  line-height: 27px;
  color: var(--body);
}

/* ---------- Hero ---------- */
.di-hero {
  position: relative;
  padding: 156px 0 104px;
  background:
    radial-gradient(60% 70% at 78% 40%, rgba(52, 136, 255, 0.22) 0%, rgba(52, 136, 255, 0) 70%),
    radial-gradient(40% 50% at 8% 0%, rgba(52, 136, 255, 0.16) 0%, rgba(52, 136, 255, 0) 70%),
    linear-gradient(180deg, var(--navy-deep) 0%, var(--navy) 100%);
  overflow: hidden;
  isolation: isolate;
}
.di-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 64px 64px;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.4) 70%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.4) 70%, transparent 100%);
}
.di-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  align-items: center;
  gap: 40px;
}
.di-hero-pill { margin-bottom: 28px !important; letter-spacing: 0.08em; text-transform: uppercase; font-size: 11px !important; }
.di-hero h1 {
  margin: 0 0 24px;
  font-size: 54px;
  line-height: 64px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: #FFFFFF;
  text-wrap: balance;
}
.di-hero-line { display: block; }
.di-hero .accent-italic {
  display: block;
  font-weight: 500;
  color: #5CA0FF;
}
.di-hero-lead {
  margin: 0 0 40px;
  max-width: 520px;
  font-size: 18px;
  line-height: 29px;
  color: rgba(226, 234, 248, 0.82);
}
.di-hero-actions { display: flex; flex-wrap: wrap; gap: 14px; }
.di-hero-actions .figma-btn-master.size-hero { height: 76px; padding-left: 20px; padding-right: 50px; }
.di-hero-copy > * {
  animation: di-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.di-hero-copy > *:nth-child(2) { animation-delay: 0.08s; }
.di-hero-copy > *:nth-child(3) { animation-delay: 0.16s; }
.di-hero-copy > *:nth-child(4) { animation-delay: 0.24s; }
@keyframes di-rise {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: none; }
}
@keyframes di-fade { from { opacity: 0; } to { opacity: 1; } }

/* ---------- Hero visual ---------- */
.di-hero-visual { position: relative; }
.di-viz {
  position: relative;
  width: 100%;
  aspect-ratio: 640 / 540;
  container-type: inline-size;
  font-family: var(--font-family);
}
.di-viz-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.di-viz-glow { animation: di-breathe 6s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
@keyframes di-breathe { 0%, 100% { opacity: 0.75; } 50% { opacity: 1; } }

.di-flow-base { fill: none; stroke: rgba(125, 180, 255, 0.14); stroke-width: 1.5; }
.di-flow-line {
  fill: none;
  stroke: url(#di-flow);
  stroke-width: 1.5;
  stroke-dasharray: 4 7;
  animation: di-dash 1.6s linear infinite, di-fade 0.6s ease both;
  animation-delay: 0s, calc(0.7s + var(--i) * 0.08s);
}
.di-flow--out .di-flow-line { stroke: #7DB4FF; }
@keyframes di-dash { to { stroke-dashoffset: -22; } }
.di-packet { fill: #9CC6FF; filter: drop-shadow(0 0 4px rgba(124, 180, 255, 0.9)); }
.di-packet--out { fill: #FFFFFF; }

.di-hub { animation: di-float 7s ease-in-out infinite; }
.di-hub-layer { animation: di-stack 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.3s + var(--i) * 0.12s); }
@keyframes di-stack { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }
@keyframes di-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
.di-hub-core { animation: di-fade 0.6s ease 0.9s both; }
.di-hub-label { fill: #FFFFFF; font-size: 15px; font-weight: 600; letter-spacing: -0.01em; }
.di-hub-sub { fill: rgba(196, 214, 242, 0.7); font-size: 10.5px; font-weight: 400; letter-spacing: 0.02em; }

.di-sources-caption,
.di-viz-caption {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: clamp(9px, 1.75cqw, 11px);
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(176, 198, 232, 0.7);
  animation: di-fade 0.6s ease 0.4s both;
}
.di-source {
  position: absolute;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  height: clamp(30px, 7cqw, 44px);
  padding: 0 10px 0 8px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  color: #FFFFFF;
  font-size: clamp(10px, 2.05cqw, 13px);
  font-weight: 500;
  white-space: nowrap;
  box-sizing: border-box;
  animation: di-slide-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(0.2s + var(--i) * 0.07s);
}
.di-source-icon {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: clamp(20px, 4.4cqw, 28px);
  height: clamp(20px, 4.4cqw, 28px);
  border-radius: 8px;
  background: rgba(52, 136, 255, 0.22);
  color: #9CC6FF;
}
@keyframes di-slide-in { from { opacity: 0; transform: translate(-14px, -50%); } to { opacity: 1; transform: translate(0, -50%); } }

.di-sync {
  position: absolute;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #FFFFFF;
  font-size: clamp(9px, 1.8cqw, 11.5px);
  font-weight: 500;
  white-space: nowrap;
  animation: di-fade 0.6s ease 1.1s both;
}
.di-sync-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #4ADE80;
  box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.6);
  animation: di-pulse 2.2s ease-out infinite;
}
@keyframes di-pulse {
  0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.55); }
  80%, 100% { box-shadow: 0 0 0 7px rgba(74, 222, 128, 0); }
}

.di-dash {
  position: absolute;
  box-sizing: border-box;
  padding: clamp(10px, 2.4cqw, 16px);
  border-radius: clamp(12px, 2.6cqw, 18px);
  background: #FFFFFF;
  box-shadow: 0 24px 60px -20px rgba(2, 8, 28, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.6);
  animation: di-card-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.9s both;
}
@keyframes di-card-in { from { opacity: 0; transform: translateX(18px); } to { opacity: 1; transform: none; } }
.di-dash-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: clamp(8px, 1.8cqw, 12px); }
.di-dash-title { font-size: clamp(9px, 1.9cqw, 12px); font-weight: 600; color: var(--navy); white-space: nowrap; }
.di-dash-live {
  padding: 2px 7px;
  border-radius: 999px;
  background: #EAF3FF;
  color: var(--primary);
  font-size: clamp(8px, 1.5cqw, 9.5px);
  font-weight: 600;
  letter-spacing: 0.04em;
}
.di-dash-kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(4px, 1cqw, 6px); margin-bottom: clamp(8px, 1.6cqw, 10px); }
.di-kpi { padding: clamp(5px, 1.1cqw, 7px); border-radius: 8px; background: #F5F8FD; border: 1px solid #EBF0F7; }
.di-kpi-label { display: block; font-size: clamp(7px, 1.4cqw, 9px); color: #64748B; font-weight: 500; margin-bottom: 3px; }
.di-kpi-spark { display: block; width: 100%; height: clamp(10px, 2.4cqw, 16px); }
.di-kpi-spark polyline { fill: none; stroke: var(--primary); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.di-dash-chart { height: clamp(42px, 11cqw, 70px); margin-bottom: clamp(6px, 1.4cqw, 10px); }
.di-dash-chart svg { width: 100%; height: 100%; display: block; }
.di-dash-line { stroke-dasharray: 260; stroke-dashoffset: 260; animation: di-draw 1.6s cubic-bezier(0.22, 1, 0.36, 1) 1.4s forwards; }
@keyframes di-draw { to { stroke-dashoffset: 0; } }
.di-dash-bars { display: flex; align-items: flex-end; gap: clamp(3px, 0.9cqw, 6px); height: clamp(22px, 6cqw, 38px); }
.di-dash-bars span {
  flex: 1;
  height: var(--h);
  border-radius: 3px 3px 1px 1px;
  background: linear-gradient(180deg, #3488FF, #A9CBFF);
  transform-origin: bottom;
  animation: di-bar 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(1.5s + var(--i) * 0.05s);
}
.di-dash-bars span:nth-child(odd) { background: linear-gradient(180deg, #10234F, #5B6E96); opacity: 0.85; }
@keyframes di-bar { from { transform: scaleY(0); } to { transform: scaleY(1); } }

.di-insight {
  position: absolute;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: clamp(7px, 1.6cqw, 10px);
  padding: clamp(8px, 1.9cqw, 12px);
  border-radius: clamp(10px, 2.2cqw, 14px);
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 18px 44px -18px rgba(2, 8, 28, 0.7);
  animation: di-card-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) 1.15s both;
}
.di-insight-icon {
  display: inline-grid; place-items: center; flex: none;
  width: clamp(22px, 4.8cqw, 30px); height: clamp(22px, 4.8cqw, 30px);
  border-radius: 9px;
  background: var(--primary); color: #FFFFFF;
}
.di-insight-title { display: block; font-size: clamp(8.5px, 1.75cqw, 11.5px); font-weight: 600; color: var(--navy); line-height: 1.3; }
.di-insight-body { display: block; font-size: clamp(7.5px, 1.5cqw, 10px); color: #64748B; line-height: 1.35; }

@container (max-width: 520px) {
  .di-dash-live,
  .di-viz-caption,
  .di-insight-body { display: none; }
  .di-insight { align-items: center; }
  .di-source { gap: 5px; padding: 0 7px 0 5px; background: rgba(16, 35, 79, 0.85); }
}

/* ---------- Challenges ---------- */
.di-challenges-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 64px;
  align-items: start;
}
.di-challenges-intro { position: sticky; top: 140px; }
.di-challenges .di-heading h2 { font-size: 44px; line-height: 54px; }
.di-challenge-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.di-challenge {
  padding: 28px 26px 30px;
  border-radius: 20px;
  border: 1px solid var(--di-border);
  background: #FFFFFF;
  transition: border-color 0.3s ease, background-color 0.3s ease;
}
.di-challenge:nth-child(even) { position: relative; top: 32px; }
.di-challenge:hover { border-color: #CFE0F8; background: #FBFCFF; }
.di-challenge-icon {
  display: inline-grid; place-items: center;
  width: 44px; height: 44px; margin-bottom: 40px;
  border-radius: 12px;
  background: #F1F5FB;
  color: var(--navy);
}
.di-challenge h3 { margin: 0 0 8px; font-size: 20px; line-height: 28px; font-weight: 600; color: var(--heading); }
.di-challenge p { margin: 0; font-size: 15px; line-height: 23px; color: var(--body); }

/* ---------- Capabilities ---------- */
.di-capabilities { background: var(--di-surface); }
.di-split-head {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  gap: 48px;
  align-items: end;
  margin-bottom: 56px;
}
.di-split-lead { margin: 0 0 6px; }
.di-cap-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
.di-cap {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 300px;
  padding: 28px;
  border-radius: 22px;
  border: 1px solid var(--di-border);
  background: #FFFFFF;
  outline: none;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.35s ease;
}
.di-cap::after {
  content: '';
  position: absolute;
  left: 28px; right: 28px; top: 0;
  height: 2px;
  border-radius: 0 0 2px 2px;
  background: var(--primary);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.di-cap-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 36px; }
.di-cap-icon {
  display: inline-grid; place-items: center;
  width: 48px; height: 48px;
  border-radius: 14px;
  background: #EAF3FF;
  color: var(--primary);
  transition: background-color 0.3s ease, color 0.3s ease;
}
.di-cap-num { font-size: 18px; font-style: italic; font-weight: 500; color: #B6C3D6; transition: color 0.3s ease; }
.di-cap h3 { margin: 0 0 10px; font-size: 20px; line-height: 28px; font-weight: 600; color: var(--heading); }
.di-cap p { margin: 0 0 24px; font-size: 15px; line-height: 23px; color: var(--body); }
.di-cap-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: auto 0 0; padding: 0; list-style: none; }
.di-cap-tags li {
  padding: 4px 10px;
  border-radius: 999px;
  background: #F4F6FA;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  color: #475569;
}
@media (hover: hover) and (pointer: fine) {
  .di-cap:hover { transform: translateY(-4px); border-color: rgba(52, 136, 255, 0.35); box-shadow: 0 22px 44px -28px rgba(16, 35, 79, 0.35); }
  .di-cap:hover::after { transform: scaleX(1); }
  .di-cap:hover .di-cap-icon { background: var(--primary); color: #FFFFFF; }
  .di-cap:hover .di-cap-num { color: var(--primary); }
}
.di-cap:focus-visible { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(52, 136, 255, 0.2); }

/* ---------- Approach ---------- */
.di-approach .di-heading { margin-bottom: 72px; }
.di-steps { position: relative; --progress: 0; }
.di-steps ol {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--steps), minmax(0, 1fr));
  gap: 32px;
  margin: 0; padding: 0; list-style: none;
}
.di-steps-track {
  position: absolute;
  top: 31px;
  left: calc(100% / var(--steps) / 2);
  right: calc(100% / var(--steps) / 2);
  height: 2px;
  background: #E4EAF3;
  border-radius: 2px;
  overflow: hidden;
}
.di-steps-fill {
  position: absolute; inset: 0;
  background: linear-gradient(90deg, #10234F, #3488FF);
  transform: scaleX(var(--progress));
  transform-origin: left;
}
.di-step { position: relative; text-align: center; }
.di-step-node {
  position: relative;
  z-index: 1;
  display: inline-grid; place-items: center;
  width: 64px; height: 64px;
  margin-bottom: 28px;
  border-radius: 20px;
  background: #FFFFFF;
  border: 1px solid var(--di-border);
  color: #94A3B8;
  box-shadow: 0 0 0 8px #FFFFFF;
  transition: background-color 0.45s ease, color 0.45s ease, border-color 0.45s ease, box-shadow 0.45s ease;
}
.di-step.is-active .di-step-node {
  background: var(--navy);
  border-color: var(--navy);
  color: #FFFFFF;
  box-shadow: 0 0 0 8px #FFFFFF, 0 14px 30px -12px rgba(16, 35, 79, 0.55);
}
.di-step:last-child.is-active .di-step-node { background: var(--primary); border-color: var(--primary); }
.di-step-num {
  display: block; margin-bottom: 8px;
  font-size: 13px; font-weight: 500; font-style: italic;
  color: #94A3B8;
  transition: color 0.45s ease;
}
.di-step.is-active .di-step-num { color: var(--primary); }
.di-step h3 { margin: 0 0 10px; font-size: 22px; line-height: 30px; font-weight: 600; color: var(--heading); }
.di-step p { margin: 0 auto; max-width: 250px; font-size: 15px; line-height: 23px; color: var(--body); }

/* ---------- Technology ecosystem ---------- */
.di-tech { padding-top: 40px; }
.di-tech .di-heading { margin-bottom: 56px; }
.di-tech-panel {
  border: 1px solid var(--di-border);
  border-radius: 28px;
  background: #FFFFFF;
  overflow: hidden;
}
.di-tech-row {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  align-items: center;
  gap: 32px;
  padding: 28px 32px;
}
.di-tech-row + .di-tech-row { border-top: 1px solid var(--di-border); }
.di-tech-cat { display: flex; align-items: center; gap: 14px; }
.di-tech-cat-icon {
  display: inline-grid; place-items: center; flex: none;
  width: 40px; height: 40px;
  border-radius: 12px;
  background: var(--navy);
  color: #FFFFFF;
}
.di-tech-cat h3 { margin: 0; font-size: 17px; line-height: 24px; font-weight: 600; color: var(--heading); }
.di-tech-cat p { margin: 2px 0 0; font-size: 13px; line-height: 19px; color: #64748B; }
.di-tech-items { display: flex; flex-wrap: wrap; gap: 12px; margin: 0; padding: 0; list-style: none; }
.di-tech-tile {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 60px;
  padding: 0 20px 0 12px;
  border-radius: 16px;
  border: 1px solid var(--di-border);
  background: var(--di-surface);
  transition: border-color 0.25s ease, background-color 0.25s ease;
}
.di-tech-tile:hover { border-color: rgba(52, 136, 255, 0.35); background: #FFFFFF; }
.di-tech-mark {
  display: inline-grid; place-items: center; flex: none;
  min-width: 36px; height: 36px; padding: 0 6px;
  border-radius: 10px;
  background: #FFFFFF;
  border: 1px solid var(--di-border);
  font-size: 12px; font-weight: 600; letter-spacing: 0.02em;
  color: var(--navy);
  box-sizing: border-box;
}
.di-tech-logo { width: 36px; height: 36px; object-fit: contain; }
.di-tech-name { font-size: 15px; font-weight: 500; color: var(--heading); white-space: nowrap; }

/* ---------- Outcomes ---------- */
.di-outcomes { padding-top: 0; padding-bottom: 40px; }
.di-outcomes-panel {
  position: relative;
  padding: 80px 64px 64px;
  border-radius: 32px;
  background:
    radial-gradient(50% 80% at 100% 0%, rgba(52, 136, 255, 0.28) 0%, rgba(52, 136, 255, 0) 70%),
    linear-gradient(160deg, #0B1A3D 0%, #10234F 100%);
  overflow: hidden;
  isolation: isolate;
}
.di-outcomes-panel::before {
  content: '';
  position: absolute; inset: 0; z-index: -1;
  background-image: radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px);
  background-size: 20px 20px;
  -webkit-mask-image: linear-gradient(200deg, #000 0%, transparent 60%);
  mask-image: linear-gradient(200deg, #000 0%, transparent 60%);
}
.di-outcomes .di-heading { margin-bottom: 56px; }
.di-outcome-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.di-outcome {
  padding: 28px 24px 30px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: background-color 0.3s ease, border-color 0.3s ease;
}
.di-outcome:hover { background: rgba(255, 255, 255, 0.07); border-color: rgba(106, 168, 255, 0.35); }
.di-outcome-icon {
  display: inline-grid; place-items: center;
  width: 48px; height: 48px; margin-bottom: 48px;
  border-radius: 14px;
  background: rgba(52, 136, 255, 0.18);
  color: #8BBEFF;
}
.di-outcome h3 { margin: 0 0 10px; font-size: 19px; line-height: 27px; font-weight: 600; color: #FFFFFF; }
.di-outcome p { margin: 0; font-size: 14.5px; line-height: 22px; color: rgba(214, 226, 245, 0.72); }

.cta-banner-section--data { padding-top: 80px; }

/* ---------- Responsive ---------- */
@media (max-width: 1180px) {
  .di-hero h1 { font-size: 46px; line-height: 56px; }
  .di-heading h2 { font-size: 42px; line-height: 52px; }
  .di-challenges .di-heading h2 { font-size: 38px; line-height: 48px; }
  .di-tech-row { grid-template-columns: 220px minmax(0, 1fr); }
  .di-outcomes-panel { padding: 64px 40px 48px; }
}
@media (max-width: 1024px) {
  .di-hero { padding: 140px 0 88px; }
  .di-hero-grid { grid-template-columns: 1fr; gap: 56px; }
  .di-hero-copy { max-width: 680px; }
  .di-hero-visual { max-width: 680px; width: 100%; margin: 0 auto; }
  .di-challenges-grid { grid-template-columns: 1fr; gap: 48px; }
  .di-challenges-intro { position: static; }
  .di-split-head { grid-template-columns: 1fr; gap: 0; }
  .di-split-lead { margin-top: 18px; }
  .di-cap-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .di-outcome-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .di-tech-row { grid-template-columns: 1fr; gap: 20px; }
}
@media (max-width: 860px) {
  .di-section { padding: 88px 0; }
  .di-steps ol { grid-template-columns: 1fr; gap: 36px; }
  .di-steps-track { display: none; }
  .di-step:not(:last-child)::before {
    content: '';
    position: absolute;
    left: 31px;
    top: 72px;
    bottom: -28px;
    width: 2px;
    border-radius: 2px;
    background: #E4EAF3;
    transition: background-color 0.45s ease;
  }
  .di-step:has(+ .di-step.is-active)::before { background: linear-gradient(180deg, #10234F, #3488FF); }
  .di-step {
    display: grid;
    grid-template-columns: 64px minmax(0, 1fr);
    column-gap: 24px;
    text-align: left;
  }
  .di-step-node { grid-row: 1 / span 3; margin-bottom: 0; }
  .di-step-num { margin-top: 4px; }
  .di-step p { margin: 0; max-width: none; }
  .di-approach .di-heading { margin-bottom: 56px; }
}
@media (max-width: 640px) {
  .di-hero { padding: 120px 0 64px; }
  .di-hero h1 { font-size: 36px; line-height: 44px; }
  .di-hero-lead { font-size: 16px; line-height: 26px; margin-bottom: 32px; }
  .di-hero-actions > * { width: 100%; }
  .di-heading h2,
  .di-challenges .di-heading h2 { font-size: 32px; line-height: 40px; }
  .di-lead { font-size: 16px; line-height: 25px; }
  .di-section { padding: 72px 0; }
  .di-challenge-cards,
  .di-cap-grid,
  .di-outcome-grid { grid-template-columns: 1fr; }
  .di-challenge:nth-child(even) { top: 0; }
  .di-challenge-icon, .di-outcome-icon { margin-bottom: 24px; }
  .di-cap { min-height: 0; padding: 24px; }
  .di-cap-top { margin-bottom: 24px; }
  .di-tech-row { padding: 24px 20px; }
  .di-tech-tile { height: 52px; padding: 0 14px 0 8px; gap: 10px; }
  .di-tech-name { font-size: 14px; }
  .di-outcomes { padding-bottom: 24px; }
  .di-outcomes-panel { padding: 48px 22px 24px; border-radius: 24px; }
  .di-outcomes .di-heading { margin-bottom: 36px; }
  .cta-banner-section--data { padding-top: 56px; }
}

@media (prefers-reduced-motion: reduce) {
  .di-page *,
  .di-page *::before,
  .di-page *::after {
    animation: none !important;
    transition: none !important;
  }
  .di-dash-line { stroke-dashoffset: 0; }
  .di-packet { display: none; }
}
`;
