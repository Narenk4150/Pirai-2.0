import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  MonitorCheck,
  TrendingUp,
  ChartNoAxesCombined,
  Lightbulb,
  Eye,
  Laptop,
  HandHelping,
  Cog,
  RefreshCw,
  CheckCheck,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../Button';
import { getCaseStudyById } from '../../data/caseStudies';
import { scrollToElement } from '../../utils/scroll';
import { prefersReducedMotion } from '../../utils/motion';

gsap.registerPlugin(ScrollTrigger);

const ARCH_STACK_SVG =
  '/images/Services/AI%20Automation/AI%20Enterprise.svg';

// Scroll stages: build top → down. Each plate rises from below into place.
// Layer 5 = topmost SVG plate … layer 0 = bottommost.
const ARCH_REVEAL_STAGES = [
  { layer: 5, side: 'right', index: 0, label: 'Inputs' },
  { layer: 4, side: 'left', index: 0, label: 'Context' },
  { layer: 3, side: 'right', index: 1, label: 'Intelligence' },
  { layer: 2, side: 'left', index: 1, label: 'Workflow' },
  { layer: 1, side: 'right', index: 2, label: 'Systems' },
  { layer: 0, side: 'left', index: 2, label: 'Outcomes' },
];

const ARCH_STAGE_COUNT = ARCH_REVEAL_STAGES.length;

// Fallback vertical centres (top → bottom) as % of stack frame — refined via getBBox after SVG loads
const ARCH_LAYER_ALIGN_PCT = [18.46, 30.83, 43.21, 55.59, 67.96, 80.34];

function measureLayerAlignPcts(stackHost) {
  const svg = stackHost?.querySelector?.('svg');
  if (!svg?.viewBox?.baseVal) return null;
  const vb = svg.viewBox.baseVal;
  const height = vb.height || 1;
  const originY = vb.y || 0;
  const pcts = [5, 4, 3, 2, 1, 0].map((id) => {
    const layer = svg.querySelector(`#arch-layer-${id}`);
    if (!layer?.getBBox) return null;
    try {
      const box = layer.getBBox();
      return Number(((((box.y + box.height / 2) - originY) / height) * 100).toFixed(2));
    } catch {
      return null;
    }
  });
  return pcts.every((v) => v != null && !Number.isNaN(Number(v)))
    ? pcts.map(Number)
    : null;
}

const ARCH_LAYER_PURPLE = new Set([
  '#735AA0',
  '#6D539C',
  '#664B97',
  '#604393',
  '#593B8E',
  '#52338A',
  '#4C2B85',
  '#452481',
  '#3E1C7C',
  '#381478',
  '#310C73',
  '#360D7D',
  '#352D9E',
  '#423BA4',
  '#3C34A1',
]);

/** Build six independently animatable layer groups from the Enterprise SVG. */
function prepareArchStackSvg(raw) {
  if (!raw) return '';

  // Already structured for animation
  if (raw.includes('id="arch-layer-0"') || raw.includes("id='arch-layer-0'")) {
    return raw.replace(/<svg\b([^>]*)>/, (match, attrs) =>
      /\boverflow\s*=/.test(attrs) ? match : `<svg${attrs} overflow="visible">`
    );
  }

  const defsMatch = raw.match(/<defs>[\s\S]*?<\/defs>/);
  const defs = defsMatch ? defsMatch[0] : '<defs></defs>';
  const pathMatches = raw.match(/<path\b[^>]*?\/?>/g) || [];

  const pathMeta = (path) => {
    const fill = (path.match(/fill="([^"]+)"/) || [])[1] || '?';
    const d = (path.match(/\bd="([^"]+)"/) || [])[1] || '';
    const nums = (d.match(/[-+]?\d*\.?\d+(?:e[-+]?\d+)?/gi) || []).map(Number);
    const pairs = [];
    for (let i = 0; i + 1 < nums.length; i += 2) pairs.push([nums[i], nums[i + 1]]);
    if (pairs.length < 2) return null;
    const xs = pairs.map(([x]) => x);
    const ys = pairs.map(([, y]) => y);
    const minx = Math.min(...xs);
    const maxx = Math.max(...xs);
    const miny = Math.min(...ys);
    const maxy = Math.max(...ys);
    return {
      raw: path,
      fill,
      cx: (minx + maxx) / 2,
      cy: (miny + maxy) / 2,
      w: maxx - minx,
      h: maxy - miny,
    };
  };

  const classify = (m) => {
    const { fill: f, cy, w, cx } = m;
    if (!(cx >= 420 && cx <= 785 && cy >= -20 && cy <= 530 && w < 500)) return null;
    if (f.includes('paint5') || (f === '#3488FF' && w > 200 && cy < 160)) return 5;
    if (f.includes('paint4') || (f === '#4894FF' && w > 200)) return 4;
    if (f.includes('paint3') || (f === '#71ACFF' && w > 200)) return 3;
    if (f.includes('paint2') || (f === '#99C3FF' && w > 200)) return 2;
    if (f.includes('paint1') || (f === '#C2DBFF' && w > 200)) return 1;
    if (f.includes('paint0') || (f === '#EBF3FF' && w > 200)) return 0;
    if (ARCH_LAYER_PURPLE.has(f)) return cy > 180 && cy < 330 && w < 280 ? 3 : 0;
    if (w > 200) {
      if (cy < 150) return 5;
      if (cy < 210) return 4;
      if (cy < 280) return 3;
      if (cy < 350) return 2;
      if (cy < 420) return 1;
      return 0;
    }
    if (cx > 430 && cx < 780 && w > 40) {
      if (cy > 180 && cy < 330) return 3;
      if (cy > 300) return 0;
    }
    return null;
  };

  const layers = Array.from({ length: 6 }, () => []);
  pathMatches.forEach((path) => {
    const meta = pathMeta(path);
    if (!meta) return;
    const id = classify(meta);
    if (id == null) return;
    layers[id].push(meta.raw);
  });

  if (layers.some((layer) => layer.length === 0)) {
    // Fallback: show original SVG cropped to the stack region
    return raw
      .replace(/<svg\b([^>]*)>/, (match, attrs) => {
        let next = attrs;
        if (/\bviewBox\s*=/.test(next)) {
          next = next.replace(/\bviewBox="[^"]*"/, 'viewBox="420 0 370 520"');
        } else {
          next += ' viewBox="420 0 370 520"';
        }
        if (!/\boverflow\s*=/.test(next)) next += ' overflow="visible"';
        if (!/\bpreserveAspectRatio\s*=/.test(next)) {
          next += ' preserveAspectRatio="xMidYMid meet"';
        }
        return `<svg${next}>`;
      });
  }

  const body = layers
    .map(
      (paths, i) =>
        `  <g id="arch-layer-${i}" class="arch-layer" data-layer="${i}">\n${paths
          .map((p) => `    ${p}`)
          .join('\n')}\n  </g>`
    )
    .join('\n');

  return [
    '<svg width="100%" height="100%" viewBox="420 0 370 520" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" overflow="visible">',
    defs,
    '<g id="architecture-stack">',
    body,
    '</g>',
    '</svg>',
  ].join('\n');
}

function ArchCallout({ item, side, stageIndex, alignPct }) {
  if (!item) return null;
  const copy = (
    <div className="sol-arch-callout-copy">
      <strong className="sol-arch-callout-title">{item.title}</strong>
      {item.body ? (
        <em className="sol-arch-callout-body">
          {item.body.split('\n').map((line, i) => (
            <span key={`${item.title}-line-${i}`} className="sol-arch-callout-line">
              {line}
            </span>
          ))}
        </em>
      ) : null}
    </div>
  );
  const connector = (
    <span className="sol-arch-callout-connector" aria-hidden="true">
      {side === 'right' ? <span className="sol-arch-node" /> : null}
      <span className="sol-arch-line" />
      {side === 'left' ? <span className="sol-arch-node" /> : null}
    </span>
  );
  return (
    <div
      className={`sol-arch-callout sol-arch-callout-${side}`}
      data-arch-callout={`${side}-${stageIndex}`}
      style={
        alignPct != null
          ? { top: `${alignPct}%`, '--arch-align': `${alignPct}%` }
          : undefined
      }
    >
      {side === 'right' ? (
        <>
          {connector}
          {copy}
        </>
      ) : (
        <>
          {copy}
          {connector}
        </>
      )}
    </div>
  );
}

/** Isolated so parent re-renders (callout tops, etc.) never rewrite the SVG DOM GSAP owns. */
const ArchStackFrame = React.memo(
  React.forwardRef(function ArchStackFrame({ svgMarkup }, ref) {
    return (
      <div
        className="sol-arch-stack-frame"
        ref={ref}
        dangerouslySetInnerHTML={svgMarkup ? { __html: svgMarkup } : undefined}
        role="img"
        aria-label="Enterprise architecture stack with six layers"
      />
    );
  })
);

function ArchitectureDiagram({
  left = [],
  right = [],
  illustration = ARCH_STACK_SVG,
  header = null,
}) {
  const sceneRef = useRef(null);
  const pinRef = useRef(null);
  const rootRef = useRef(null);
  const stackRef = useRef(null);
  const [svgMarkup, setSvgMarkup] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch(illustration)
      .then((res) => res.text())
      .then((text) => {
        if (cancelled) return;
        setSvgMarkup(prepareArchStackSvg(text));
      })
      .catch(() => {
        if (!cancelled) setSvgMarkup('');
      });
    return () => {
      cancelled = true;
    };
  }, [illustration]);

  // Align callouts to plate midpoints via DOM only — never setState here.
  // setState re-renders replace dangerouslySetInnerHTML SVG nodes and detach GSAP layer tweens.
  useEffect(() => {
    if (!svgMarkup) return undefined;
    const sync = () => {
      const root = rootRef.current;
      const stackHost = stackRef.current;
      if (!root || !stackHost) return;
      const measured = measureLayerAlignPcts(stackHost);
      const pcts = measured || ARCH_LAYER_ALIGN_PCT;
      ARCH_REVEAL_STAGES.forEach(({ side, index }, i) => {
        const el = root.querySelector(`[data-arch-callout="${side}-${index}"]`);
        if (el) el.style.top = `${pcts[i]}%`;
      });
    };
    sync();
    const frame = stackRef.current;
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null;
    if (ro && frame) ro.observe(frame);
    window.addEventListener('resize', sync);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, [svgMarkup]);

  useEffect(() => {
    const scene = sceneRef.current;
    const pin = pinRef.current;
    const root = rootRef.current;
    const stackHost = stackRef.current;
    if (!scene || !pin || !root || !stackHost || !svgMarkup) return undefined;

    const showComplete = () => {
      root.querySelectorAll('.arch-layer').forEach((el) => {
        el.setAttribute('transform', 'translate(0 0)');
        el.style.opacity = '1';
      });
      root.querySelectorAll('[data-arch-callout]').forEach((el) => {
        el.style.opacity = '1';
        el.style.visibility = 'visible';
      });
      root.querySelectorAll('.sol-arch-callout-title').forEach((el) => {
        el.style.color = '#3488FF';
      });
      root.querySelectorAll('.sol-arch-line').forEach((el) => {
        el.style.transform = 'scaleX(1)';
      });
      root.querySelectorAll('.sol-arch-node').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    };

    if (prefersReducedMotion()) {
      showComplete();
      return undefined;
    }

    const layers = ARCH_REVEAL_STAGES.map(({ layer }) =>
      stackHost.querySelector(`#arch-layer-${layer}`)
    );
    const callouts = ARCH_REVEAL_STAGES.map(({ side, index }) =>
      root.querySelector(`[data-arch-callout="${side}-${index}"]`)
    );

    if (layers.some((layer) => !layer)) return undefined;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 721px)',
        mobile: '(max-width: 720px)',
      },
      (context) => {
        const { desktop } = context.conditions;

        // Enter from below the illustration, then settle into each stack slot
        const layerMotion = layers.map((layer, i) => {
          const startY = 320 + i * 24;
          const motion = { y: startY };
          layer.setAttribute('transform', `translate(0 ${startY})`);
          gsap.set(layer, { opacity: 0 });
          return motion;
        });

        callouts.forEach((callout, i) => {
          if (!callout) return;
          const title = callout.querySelector('.sol-arch-callout-title');
          const body = callout.querySelector('.sol-arch-callout-body');
          const line = callout.querySelector('.sol-arch-line');
          const node = callout.querySelector('.sol-arch-node');
          const origin =
            ARCH_REVEAL_STAGES[i].side === 'left' ? 'right center' : 'left center';

          gsap.set(callout, { autoAlpha: 1 });
          if (title) gsap.set(title, { autoAlpha: 0, y: 20, color: '#94A3B8' });
          if (body) gsap.set(body, { autoAlpha: 0, y: 16 });
          if (line) gsap.set(line, { scaleX: 0, transformOrigin: origin });
          if (node) gsap.set(node, { scale: 0, autoAlpha: 0 });
        });

        // Desktop: hold the scene (heading + diagram) under the navbar until
        // every plate and callout has revealed, then release to the next
        // section. The runway is kept short (~0.4vh per stage) so the pin
        // doesn't open a large blank stretch; the earlier 1.05vh-per-stage
        // pin reserved ~6.5k px of spacer.
        const scrollPerStage = () => Math.max(320, Math.round(window.innerHeight * 0.4));
        const pinTrigger = desktop
          ? ScrollTrigger.create({
              id: 'arch-stack-pin',
              trigger: scene,
              pin,
              pinSpacing: true,
              anticipatePin: 1,
              start: 'top top+=112',
              end: () => `+=${scrollPerStage() * ARCH_STAGE_COUNT}`,
              invalidateOnRefresh: true,
            })
          : null;

        // The reveal begins as the scene scrolls in (so the stage isn't empty
        // when it locks) and finishes exactly when the pin releases.
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            id: 'arch-stack-scrub',
            trigger: scene,
            scrub: desktop ? 0.6 : 0.45,
            start: desktop ? 'top 60%' : 'top 80%',
            end: () =>
              desktop
                ? pinTrigger.end
                : `+=${Math.max(2000, Math.round(window.innerHeight * 2.8))}`,
            invalidateOnRefresh: true,
          },
        });

        ARCH_REVEAL_STAGES.forEach((stage, i) => {
          const layer = layers[i];
          const motion = layerMotion[i];
          const callout = callouts[i];
          const title = callout?.querySelector('.sol-arch-callout-title');
          const body = callout?.querySelector('.sol-arch-callout-body');
          const line = callout?.querySelector('.sol-arch-line');
          const node = callout?.querySelector('.sol-arch-node');
          // One exclusive scroll band per stage
          const at = i;

          // Plate rises from below into its final stacked position
          tl.to(
            motion,
            {
              y: 0,
              duration: 0.82,
              ease: 'power2.out',
              onUpdate: () => {
                layer.setAttribute('transform', `translate(0 ${motion.y})`);
              },
            },
            at
          );
          tl.to(
            layer,
            {
              opacity: 1,
              duration: 0.5,
              ease: 'power1.out',
            },
            at + 0.05
          );

          if (title) {
            tl.to(
              title,
              {
                autoAlpha: 1,
                y: 0,
                color: '#3488FF',
                duration: 0.38,
                ease: 'power2.out',
              },
              at + 0.4
            );
          }
          if (body) {
            tl.to(
              body,
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.36,
                ease: 'power2.out',
              },
              at + 0.52
            );
          }
          if (line) {
            tl.to(
              line,
              {
                scaleX: 1,
                duration: 0.42,
                ease: 'power2.out',
              },
              at + 0.44
            );
          }
          if (node) {
            tl.to(
              node,
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.3,
                ease: 'power2.out',
              },
              at + 0.54
            );
          }

          // Hold the completed stage before the next plate enters
          if (i < ARCH_STAGE_COUNT - 1) {
            tl.to({}, { duration: 0.18 }, at + 0.82);
          }
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          pinTrigger?.kill();
        };
      }
    );

    ScrollTrigger.refresh();
    const refreshTimers = [120, 400].map((ms) =>
      window.setTimeout(() => ScrollTrigger.refresh(), ms)
    );

    return () => {
      refreshTimers.forEach((id) => window.clearTimeout(id));
      mm.revert();
    };
  }, [svgMarkup]);

  return (
    <div className="sol-arch-scene" ref={sceneRef}>
      <div className="sol-arch-pin" ref={pinRef}>
        {header}
        <div className="sol-arch-diagram" ref={rootRef}>
          <div className="sol-arch-side sol-arch-left" aria-label="Architecture layers on the left">
            {/* Align to plates 2nd / 4th / 6th (Context, Workflow, Outcomes) */}
            {left.map((item, index) => (
              <ArchCallout
                key={item.title || index}
                item={item}
                side="left"
                stageIndex={index}
                alignPct={ARCH_LAYER_ALIGN_PCT[index * 2 + 1]}
              />
            ))}
          </div>

          <div className="sol-arch-stack">
            <ArchStackFrame ref={stackRef} svgMarkup={svgMarkup} />
          </div>

          <div className="sol-arch-side sol-arch-right" aria-label="Architecture layers on the right">
            {/* Align to plates 1st / 3rd / 5th (Inputs, Intelligence, Systems) */}
            {right.map((item, index) => (
              <ArchCallout
                key={item.title || index}
                item={item}
                side="right"
                stageIndex={index}
                alignPct={ARCH_LAYER_ALIGN_PCT[index * 2]}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CapCheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="11" fill="#3488FF" />
      <path
        d="M6.5 11.2L9.6 14.2L15.5 7.8"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Build-up for a layered-stack architecture SVG (diamond plates on the left,
 * a dotted connector + node, and a bordered layer card on the right).
 *
 * The exported SVG is flat, but each layer's parts are contiguous in the
 * file: the card (starting with its border <rect>), then the plate, the
 * dotted connector (#CCCCCC) and the node circles. Layers are listed bottom
 * plate first. We wrap each run in a <g> (in place, so paint order is
 * unchanged) and animate the groups:
 *   1. plates drop onto the stack, foundation first;
 *   2. each connector draws out to its node, which pops in;
 *   3. the matching card slides in from the right.
 * Afterwards the nodes breathe, and hovering a card lifts its plate.
 * Returns a cleanup function.
 */
function animateLayerStack(host, svg) {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  // Undo any wrapping from a previous run (effects can run twice in dev).
  svg.querySelectorAll(':scope > g[class^="arch-layer-"]').forEach((g) => {
    while (g.firstChild) g.parentNode.insertBefore(g.firstChild, g);
    g.remove();
  });

  const parts = Array.from(svg.children).filter((el) => el.tagName.toLowerCase() !== 'defs');

  // Split into layers: a new layer starts at every card border <rect>.
  const layers = [];
  parts.forEach((el) => {
    if (el.tagName.toLowerCase() === 'rect' || !layers.length) layers.push([]);
    layers[layers.length - 1].push(el);
  });

  const wrap = (els, className) => {
    if (!els.length) return null;
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', className);
    els[0].parentNode.insertBefore(g, els[0]);
    els.forEach((el) => g.appendChild(el));
    return g;
  };

  const built = layers.map((els) => {
    // The card ends where the left-hand artwork (plate) begins.
    const plateStart = els.findIndex((el, i) => i > 0 && el.getBBox().x < 425);
    const cardEls = plateStart === -1 ? els : els.slice(0, plateStart);
    const rest = plateStart === -1 ? [] : els.slice(plateStart);
    const lineIndex = rest.findIndex((el) => (el.getAttribute('fill') || '').toUpperCase() === '#CCCCCC');
    const plateEls = lineIndex === -1 ? rest : rest.slice(0, lineIndex);
    const lineEls = lineIndex === -1 ? [] : [rest[lineIndex]];
    const nodeEls = lineIndex === -1 ? [] : rest.slice(lineIndex + 1);

    // Give the card a white fill so its whole area responds to hover.
    const border = cardEls[0];
    if (border && border.tagName.toLowerCase() === 'rect') border.setAttribute('fill', '#FFFFFF');

    return {
      card: wrap(cardEls, 'arch-layer-card'),
      plate: wrap(plateEls, 'arch-layer-plate'),
      line: wrap(lineEls, 'arch-layer-line'),
      node: wrap(nodeEls, 'arch-layer-node'),
      border,
    };
  });

  host.classList.add('is-layered');

  if (prefersReducedMotion()) {
    host.classList.add('is-ready');
    return undefined;
  }

  // Document order is bottom layer first — exactly the build order we want.
  const cleanups = [];
  let pulse = null;
  const ctx = gsap.context(() => {
    const all = built.flatMap((l) => [l.card, l.plate, l.line, l.node]).filter(Boolean);
    gsap.set(all, { transformOrigin: '50% 50%' });
    built.forEach((l) => l.line && gsap.set(l.line, { transformOrigin: '0% 50%' }));

    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        host.classList.add('is-ready');
        const nodes = built.map((l) => l.node).filter(Boolean);
        pulse = gsap.to(nodes, {
          scale: 1.18,
          duration: 1.2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          stagger: { each: 0.3 },
        });
      },
    });

    built.forEach((l, i) => {
      const at = i * 0.32;
      if (l.plate) tl.from(l.plate, { autoAlpha: 0, y: -60, duration: 0.7, ease: 'power3.out' }, at);
      if (l.line) tl.from(l.line, { scaleX: 0, duration: 0.45, ease: 'power2.inOut' }, at + 0.35);
      if (l.node) tl.from(l.node, { autoAlpha: 0, scale: 0, duration: 0.4, ease: 'back.out(2.4)' }, at + 0.7);
      if (l.card) tl.from(l.card, { autoAlpha: 0, x: 48, duration: 0.6 }, at + 0.55);
    });

    const st = ScrollTrigger.create({
      trigger: host,
      start: 'top 75%',
      once: true,
      onEnter: () => tl.play(),
    });
    if (st.progress > 0 || host.getBoundingClientRect().bottom < 0) tl.play();

    // Hover a card: lift its plate and highlight the card border.
    built.forEach((l) => {
      if (!l.card) return;
      const enter = () => {
        if (!host.classList.contains('is-ready')) return;
        if (l.plate) gsap.to(l.plate, { y: -10, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
        if (l.border) gsap.to(l.border, { attr: { stroke: '#9EC5FF' }, duration: 0.3 });
      };
      const leave = () => {
        if (l.plate) gsap.to(l.plate, { y: 0, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
        if (l.border) gsap.to(l.border, { attr: { stroke: '#E2E8F0' }, duration: 0.3 });
      };
      l.card.addEventListener('mouseenter', enter);
      l.card.addEventListener('mouseleave', leave);
      cleanups.push(() => {
        l.card.removeEventListener('mouseenter', enter);
        l.card.removeEventListener('mouseleave', leave);
      });
    });
  }, host);

  return () => {
    pulse?.kill();
    cleanups.forEach((fn) => fn());
    ctx.revert();
  };
}

/**
 * Architecture diagram from a designer-supplied SVG. The file is inlined so
 * its parts can be animated: the integration hub appears first, links grow
 * out of it, the four layer cards slide in from their own side, then the
 * dashed loops and connector nodes follow (nodes keep a gentle pulse).
 * Falls back to a plain <img> until the markup loads, or if it can't.
 */
function ArchitectureFigure({ diagram }) {
  const hostRef = useRef(null);
  const [markup, setMarkup] = useState('');

  useEffect(() => {
    let alive = true;
    fetch(encodeURI(diagram.src))
      .then((res) => (res.ok ? res.text() : ''))
      .then((text) => {
        if (alive && text.includes('<svg')) setMarkup(text);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [diagram.src]);

  useEffect(() => {
    const host = hostRef.current;
    if (!markup || !host) return undefined;
    // Inject once, outside React's reconciliation, so parent re-renders
    // never replace the SVG (and drop the animation hooks on its parts).
    if (!host.querySelector('svg')) host.innerHTML = markup;
    const svg = host.querySelector('svg');
    if (!svg) return undefined;

    svg.removeAttribute('width');
    svg.removeAttribute('height');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', diagram.alt);

    // Layered-stack diagrams (Cloud & Platform) get their own build-up.
    if (diagram.animate === 'layers') {
      return animateLayerStack(host, svg);
    }

    if (prefersReducedMotion()) {
      host.classList.add('is-ready');
      return undefined;
    }

    // Classify the top-level parts of the exported SVG.
    const parts = Array.from(svg.children).filter((el) => el.tagName.toLowerCase() !== 'defs');
    const groups = parts.filter((el) => el.tagName.toLowerCase() === 'g');
    const nodes = parts.filter((el) => el.tagName.toLowerCase() === 'circle');
    const paths = parts.filter((el) => el.tagName.toLowerCase() === 'path');
    const loops = paths.filter((el) => (el.getAttribute('d') || '').length > 1000);
    const links = paths.filter((el) => (el.getAttribute('d') || '').length <= 1000);

    const vb = svg.viewBox.baseVal;
    const cx = vb.width / 2;
    const cy = vb.height / 2;
    const centreOf = (el) => {
      const b = el.getBBox();
      return { x: b.x + b.width / 2 - cx, y: b.y + b.height / 2 - cy };
    };
    const byDistance = [...groups].sort((a, b) => {
      const ca = centreOf(a);
      const cb = centreOf(b);
      return Math.hypot(ca.x, ca.y) - Math.hypot(cb.x, cb.y);
    });
    const hub = byDistance[0];
    const cards = byDistance.slice(1);

    groups.forEach((g) => g.classList.add('arch-card'));
    nodes.forEach((n) => n.classList.add('arch-node'));

    if (prefersReducedMotion()) {
      host.classList.add('is-ready');
      return undefined;
    }

    let pulse = null;
    const ctx = gsap.context(() => {
      // GSAP resolves SVG transform origins itself (relative to each bbox).
      gsap.set([hub, ...cards, ...links, ...loops, ...nodes], { transformOrigin: '50% 50%' });

      const offsetFor = (el) => {
        const c = centreOf(el);
        const len = Math.hypot(c.x, c.y) || 1;
        return { x: (c.x / len) * 48, y: (c.y / len) * 48 };
      };

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          gsap.set([hub, ...cards], { clearProps: 'transform' });
          host.classList.add('is-ready');
          pulse = gsap.to(nodes, {
            scale: 1.35,
            duration: 1.1,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            stagger: { each: 0.18, from: 'random' },
          });
        },
      });

      tl.from(hub, { autoAlpha: 0, scale: 0.88, duration: 0.6 })
        .from(links, { autoAlpha: 0, scale: 0.2, duration: 0.35, stagger: 0.06 }, '-=0.2')
        .from(
          cards,
          {
            autoAlpha: 0,
            x: (i, el) => offsetFor(el).x,
            y: (i, el) => offsetFor(el).y,
            duration: 0.7,
            stagger: 0.12,
          },
          '-=0.15',
        )
        .from(loops, { autoAlpha: 0, duration: 0.6, stagger: 0.08 }, '-=0.45')
        .from(nodes, { autoAlpha: 0, scale: 0, duration: 0.4, stagger: 0.05, ease: 'back.out(2.2)' }, '-=0.35');

      const st = ScrollTrigger.create({
        trigger: host,
        start: 'top 78%',
        once: true,
        onEnter: () => tl.play(),
      });
      // Markup can arrive after the reader has already scrolled past.
      if (st.progress > 0 || host.getBoundingClientRect().bottom < 0) tl.play();
    }, host);

    return () => {
      pulse?.kill();
      ctx.revert();
    };
  }, [markup, diagram.alt]);

  if (!markup) {
    return (
      <div className="sol-arch-figure">
        <img
          src={diagram.src}
          alt={diagram.alt}
          width={diagram.width}
          height={diagram.height}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  // Children are injected in the effect above (static, first-party SVG from
  // /public, no scripts); React renders this element empty and leaves it be.
  return <div ref={hostRef} className="sol-arch-figure" />;
}

const USE_CASE_ICONS = {
  monitor: MonitorCheck,
  forecast: TrendingUp,
  analysis: ChartNoAxesCombined,
  decision: Lightbulb,
};

/**
 * Intelligence architecture: five stages left to right (sources → integration
 * → analytics → dashboards → decisions) joined by animated dashed connectors.
 * Built in HTML/SVG so the labels stay crisp and the content is data-driven.
 * Connector geometry assumes a 232px content row (5 sources × 40 + 4 × 8).
 */
function DataFlowSection({ flow }) {
  const sourceYs = flow.sources.map((_, i) => 20 + i * 48);
  const mid = 116;
  const dashTop = 56;
  const dashBottom = 176;
  return (
    <section className="sol-flow">
      <div className="container">
        <div className="sol-flow-head" data-reveal data-reveal-y="24">
          <div className="section-pill">
            <span className="dot" />
            <span>{flow.pill}</span>
          </div>
          <h2 className={flow.accentFirst ? 'is-accent-first' : undefined}>
            <span className="sol-flow-title-line">{flow.titleBefore}</span>
            <span className="blue-accent">{flow.titleAccent}</span>
          </h2>
          {flow.lead ? <p className="sol-flow-lead">{flow.lead}</p> : null}
        </div>

        <div className="sol-flow-diagram" data-reveal data-reveal-y="28" data-reveal-delay="0.08">
          <div className="sol-flow-col sol-flow-sources">
            <div className="sol-flow-label">01 · Business Data Sources</div>
            <ul>
              {flow.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </div>

          <svg className="sol-flow-link w46" viewBox="0 0 46 232" aria-hidden="true">
            {sourceYs.map((y) => (
              <path key={y} d={`M0 ${y} C 24 ${y}, 22 ${mid}, 46 ${mid}`} />
            ))}
          </svg>

          <div className="sol-flow-col">
            <div className="sol-flow-label">02 · Data Integration</div>
            <div className="sol-flow-card sol-flow-integration">
              <strong>{flow.integration.title}</strong>
              <span>{flow.integration.note}</span>
            </div>
          </div>

          <svg className="sol-flow-link w40" viewBox="0 0 40 232" aria-hidden="true">
            <path d={`M0 ${mid} H40`} />
          </svg>

          <div className="sol-flow-col">
            <div className="sol-flow-label">03 · Analytics &amp; Intelligence</div>
            <div className="sol-flow-card sol-flow-analytics">
              {flow.analytics.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <svg className="sol-flow-link w40" viewBox="0 0 40 232" aria-hidden="true">
            <path d={`M0 ${mid} C 20 ${mid}, 18 ${dashTop}, 40 ${dashTop}`} />
            <path d={`M0 ${mid} C 20 ${mid}, 18 ${dashBottom}, 40 ${dashBottom}`} />
          </svg>

          <div className="sol-flow-col">
            <div className="sol-flow-label">04 · Dashboards &amp; Insights</div>
            <div className="sol-flow-dashboards">
              <div className="sol-flow-card sol-flow-dash">
                <span>Executive view</span>
                <svg viewBox="0 0 160 40" preserveAspectRatio="none" aria-hidden="true">
                  <path className="axis" d="M2 2 V38 H158" />
                  <path className="line" d="M8 32 L32 22 L72 28 L96 26 L114 10 L140 8" />
                </svg>
              </div>
              <div className="sol-flow-card sol-flow-dash">
                <span>Operations view</span>
                <div className="sol-flow-bars" aria-hidden="true">
                  <i style={{ height: '52%' }} />
                  <i className="is-strong" style={{ height: '82%' }} />
                  <i style={{ height: '62%' }} />
                  <i className="is-strong" style={{ height: '96%' }} />
                </div>
              </div>
            </div>
          </div>

          <svg className="sol-flow-link w40" viewBox="0 0 40 232" aria-hidden="true">
            <path d={`M0 ${dashTop} C 22 ${dashTop}, 18 ${mid}, 40 ${mid}`} />
            <path d={`M0 ${dashBottom} C 22 ${dashBottom}, 18 ${mid}, 40 ${mid}`} />
          </svg>

          <div className="sol-flow-col">
            <div className="sol-flow-label">05 · Business Decisions</div>
            <div className="sol-flow-card sol-flow-decisions">
              {flow.decisions.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Engineering workflow: stage cards in a row (one highlighted and lifted),
 * with a bracket underneath that loops the last stage back to the first.
 */
function PipelineSection({ pipeline }) {
  return (
    <section className="sol-pipe">
      <div className="container">
        <div className="sol-pipe-head" data-reveal data-reveal-y="24">
          <div className="section-pill">
            <span className="dot" />
            <span>{pipeline.pill}</span>
          </div>
          <h2>
            <span className="blue-accent">{pipeline.titleBefore}</span>
            <span className="sol-pipe-title-after">{pipeline.titleAfter}</span>
          </h2>
          {pipeline.lead ? <p className="sol-pipe-lead">{pipeline.lead}</p> : null}
        </div>

        <div className="sol-pipe-flow" data-reveal data-reveal-y="28" data-reveal-delay="0.08">
          <ol className="sol-pipe-stages">
            {pipeline.stages.map((stage, index) => (
              <li
                key={stage.title}
                className={`sol-pipe-stage${stage.highlight ? ' is-highlight' : ''}`}
              >
                <div className="sol-pipe-stage-top">
                  <span>Stage {String(index + 1).padStart(2, '0')}</span>
                  <i aria-hidden="true" />
                </div>
                <h3>{stage.title}</h3>
                <p>{stage.body}</p>
                <div className="sol-pipe-tags">
                  {stage.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          {pipeline.loopLabel ? (
            <div className="sol-pipe-loop" aria-hidden="true">
              <span>{pipeline.loopLabel}</span>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

const FRAMEWORK_ICONS = {
  vision: Eye,
  strategy: Laptop,
  governance: HandHelping,
  execution: Cog,
  alignment: RefreshCw,
};
const PYRAMID_FILLS = ['#C5DBFF', '#9EC4FF', '#74ABFF', '#5097FF', '#3388FF'];

/*
 * Leadership framework: a stepped pyramid (one trapezoid per level) with a
 * soft bar running out to the right of each step for its title and icon.
 * Geometry is in a 970 x (rows * 94) stage; the sides share one slope.
 */
function FrameworkSection({ framework }) {
  const ROW_H = 90;
  const GAP = 4;
  const CX = 277;
  const SLOPE = 0.574;
  const halfWidth = (y) => 8 + SLOPE * y;
  const INSET = 8;

  return (
    <section className="sol-fw">
      <div className="container">
        <div className="sol-fw-head" data-reveal data-reveal-y="24">
          <div className="section-pill">
            <span className="dot" />
            <span>{framework.pill}</span>
          </div>
          <h2>
            <span className="blue-accent">{framework.titleBefore}</span>
            <span className="sol-fw-title-after">{framework.titleAfter}</span>
          </h2>
          {framework.lead ? <p className="sol-fw-lead">{framework.lead}</p> : null}
        </div>

        <ol
          className="sol-fw-stage"
          style={{ height: framework.levels.length * (ROW_H + GAP) - GAP }}
          data-reveal-stagger="0.1"
          data-reveal-y="20"
          data-reveal-duration="0.55"
        >
          {framework.levels.map((level, index) => {
            const top = index * (ROW_H + GAP);
            const yTop = top + INSET;
            const yBot = top + ROW_H - INSET;
            const hwTop = Math.max(halfWidth(yTop) - INSET * 1.15, 2);
            const hwBot = halfWidth(yBot) - INSET * 1.15;
            const points = [
              [CX - hwTop, yTop - top],
              [CX + hwTop, yTop - top],
              [CX + hwBot, yBot - top],
              [CX - hwBot, yBot - top],
            ]
              .map((p) => p.join(','))
              .join(' ');
            const barRight = 762 + 52 * index;
            const textLeft = CX + halfWidth(top + ROW_H) + 22;
            const Icon = FRAMEWORK_ICONS[level.icon] || Cog;
            const fill = PYRAMID_FILLS[index % PYRAMID_FILLS.length];
            return (
              <li
                key={level.title}
                className="sol-fw-row"
                style={{ top, height: ROW_H }}
                data-reveal-child
              >
                <div
                  className="sol-fw-bar"
                  style={{ left: CX, width: barRight - CX }}
                  aria-hidden="true"
                />
                <svg
                  className="sol-fw-step"
                  viewBox={`0 0 970 ${ROW_H}`}
                  width="970"
                  height={ROW_H}
                  aria-hidden="true"
                >
                  <polygon
                    points={points}
                    fill={fill}
                    stroke={fill}
                    strokeWidth={INSET * 2}
                    strokeLinejoin="round"
                  />
                  <text
                    x={CX}
                    y={ROW_H / 2}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="sol-fw-num"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </text>
                </svg>
                <div
                  className="sol-fw-copy"
                  style={{ left: textLeft, width: barRight - 96 - textLeft }}
                >
                  <span className="sol-fw-mobile-num">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{level.title}</h3>
                  <p>{level.body}</p>
                </div>
                <span className="sol-fw-icon" style={{ left: barRight - 78 }} aria-hidden="true">
                  {typeof level.icon === 'string' && level.icon.startsWith('/') ? (
                    <img src={encodeURI(level.icon)} alt="" width={36} height={36} />
                  ) : (
                    <Icon size={30} strokeWidth={1.8} />
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* Business use cases as tabs: numbered list on the left, detail card on the right. */
/*
 * Desktop: the section sticks in the viewport while a spacer below it adds
 * scroll distance; each step of that distance opens the next tab, and the page
 * carries on once the last one has been shown.
 */
function UseCaseTabsSection({ data }) {
  const [active, setActive] = useState(0);
  const [scrollDriven, setScrollDriven] = useState(false);
  const trackRef = useRef(null);
  const stickyRef = useRef(null);
  const count = data.items.length;
  const item = data.items[active];
  const num = (i) => String(i + 1).padStart(2, '0');

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1001px) and (hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setScrollDriven(mq.matches && !reduce.matches);
    update();
    mq.addEventListener('change', update);
    reduce.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      reduce.removeEventListener('change', update);
    };
  }, []);

  const measure = () => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky) return null;
    const stickyTop = Math.max(16, (window.innerHeight - sticky.offsetHeight) / 2);
    sticky.style.top = `${stickyTop}px`;
    const travel = track.offsetHeight - sticky.offsetHeight;
    const trackTop = track.getBoundingClientRect().top;
    return { stickyTop, travel, trackTop };
  };

  useEffect(() => {
    if (!scrollDriven) {
      if (stickyRef.current) stickyRef.current.style.top = '';
      return undefined;
    }
    let frame = 0;
    const sync = () => {
      frame = 0;
      const m = measure();
      if (!m || m.travel <= 0) return;
      const progress = (m.stickyTop - m.trackTop) / m.travel;
      const index = Math.min(count - 1, Math.max(0, Math.floor(progress * count)));
      setActive((prev) => (prev === index ? prev : index));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [scrollDriven, count]);

  const selectTab = (index) => {
    if (!scrollDriven) {
      setActive(index);
      return;
    }
    // Scroll to the middle of that tab's step so scroll and selection agree.
    const m = measure();
    if (!m) return;
    const step = m.travel / count;
    const y = window.scrollY + m.trackTop - m.stickyTop + step * index + step * 0.5;
    if (window.__piraiLenis) window.__piraiLenis.scrollTo(y, { duration: 0.8 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <section className={`sol-uct${scrollDriven ? ' is-scroll-driven' : ''}`}>
      <div className="container" ref={trackRef}>
        <div className="sol-uct-sticky" ref={stickyRef}>
        <div className="sol-uct-head" data-reveal data-reveal-y="24">
          <div className="section-pill">
            <span className="dot" />
            <span>{data.pill}</span>
          </div>
          <h2>
            <span className="sol-uct-title-line">{data.titleBefore}</span>
            <span className="blue-accent">{data.titleAccent}</span>
          </h2>
          {data.lead ? <p className="sol-uct-lead">{data.lead}</p> : null}
        </div>

        <div className="sol-uct-body" data-reveal data-reveal-y="28" data-reveal-delay="0.08">
          <div className="sol-uct-tabs" role="tablist" aria-orientation="vertical">
            {data.items.map((tab, index) => (
              <button
                key={tab.title}
                type="button"
                role="tab"
                id={`sol-uct-tab-${index}`}
                aria-selected={index === active}
                aria-controls="sol-uct-panel"
                className={`sol-uct-tab${index === active ? ' is-active' : ''}`}
                onClick={() => selectTab(index)}
                onMouseEnter={() => {
                  if (!scrollDriven) setActive(index);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                    event.preventDefault();
                    const step = event.key === 'ArrowDown' ? 1 : -1;
                    const next = (index + step + count) % count;
                    selectTab(next);
                    document.getElementById(`sol-uct-tab-${next}`)?.focus({ preventScroll: true });
                  }
                }}
              >
                <span className="num">{num(index)}</span>
                <span>{tab.title}</span>
              </button>
            ))}
          </div>

          <div
            className="sol-uct-panel"
            id="sol-uct-panel"
            role="tabpanel"
            aria-labelledby={`sol-uct-tab-${active}`}
          >
            <div key={active} className="sol-uct-panel-inner">
              <span className="num">{num(active)}</span>
              <h3>{item.title}</h3>
              <div className="sol-uct-rule" />
              <div className="sol-uct-help">{data.helpLabel || 'How We Help'}</div>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>
                    <CheckCheck size={16} strokeWidth={2} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        </div>
        {scrollDriven ? (
          <div
            className="sol-uct-spacer"
            style={{ height: `${count * 45}vh` }}
            aria-hidden="true"
          />
        ) : null}
      </div>
    </section>
  );
}

export default function SolutionDetail({
  solution,
  onDiscussChallenge,
  onExploreCapabilities,
}) {
  const navigate = useNavigate();
  const [activeCapIndex, setActiveCapIndex] = useState(null);
  const studies = (solution.caseStudyIds || [])
    .map((id) => getCaseStudyById(id))
    .filter(Boolean);

  // Case studies normally sit mid-page; a solution can move them to the end.
  const casesAfterProcess = solution.cases?.placement === 'after-process';
  const casesSection = studies.length > 0 ? (
    <section className="sol-cases">
      <div className="container">
        {solution.cases && (
          <div className="sol-cases-header" data-reveal data-reveal-y="24">
            <div className="sol-cases-heading">
              {solution.cases.pill ? (
                <div className="eyetray-badge">
                  <span className="dot" />
                  <span>{solution.cases.pill}</span>
                </div>
              ) : null}
              <h2 className="sol-cases-title">
                {solution.cases.titleBefore}{' '}
                <span className="blue-accent">{solution.cases.titleAccent}</span>
              </h2>
              {solution.cases.lead ? (
                <p className="sol-cases-lead">{solution.cases.lead}</p>
              ) : null}
            </div>
            <div className="sol-cases-header-action">
              <Button
                variant="type2"
                size="hero"
                onClick={() => navigate('/case-studies')}
              >
                {solution.cases.cta || 'View all case study'}
              </Button>
            </div>
          </div>
        )}

        {(() => {
          const featured = studies[0];
          const rest = studies.slice(1);
          const useMirrored = rest.length >= 3;
          const mirrored = useMirrored ? rest[0] : null;
          const gridItems = useMirrored ? rest.slice(1) : rest;

          const renderMeta = (study, logoClass = 'client-logo-dark') => (
            <div className="sol-case-top-meta">
              <span className={logoClass}>{study.client || 'LOGO'}</span>
              <span className="sol-case-category">
                {study.metaLabel || `${study.industry} • ${study.capability}`}
              </span>
            </div>
          );

          const renderTags = (study) => (
            <div className="sol-case-tags">
              {(study.tags || []).slice(0, 2).map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          );

          const renderCta = (study) => (
            <div className="sol-case-btn-wrap">
              <Button
                variant="type2"
                size="hero"
                className="sol-case-btn"
                onClick={() => navigate(`/case-studies/${study.id}`)}
              >
                View Case Study
              </Button>
            </div>
          );

          return (
            <div className="sol-cases-shell">
              <div
                className="sol-cases-stack"
                data-reveal-stagger="0.1"
                data-reveal-y="28"
                data-reveal-duration="0.55"
              >
                {featured ? (
                  <article
                    className="sol-case-row sol-case-row-featured"
                    data-reveal-child
                  >
                    <div className="sol-case-content">
                      {renderMeta(featured, 'client-logo-blue')}
                      <h3>{featured.cardTitle || featured.title}</h3>
                      {featured.summary ? <p>{featured.summary}</p> : null}
                      {renderTags(featured)}
                      {renderCta(featured)}
                    </div>
                    <div className="sol-case-media-panel">
                      {featured.image ? (
                        <img
                          src={featured.image}
                          alt={featured.client || featured.title}
                        />
                      ) : (
                        <div className="sol-case-placeholder">{featured.client}</div>
                      )}
                    </div>
                  </article>
                ) : null}

                {mirrored ? (
                  <article
                    className="sol-case-row sol-case-row-mirrored"
                    data-reveal-child
                  >
                    <div className="sol-case-media-panel">
                      {mirrored.image ? (
                        <img
                          src={mirrored.image}
                          alt={mirrored.client || mirrored.title}
                        />
                      ) : (
                        <div className="sol-case-placeholder">{mirrored.client}</div>
                      )}
                    </div>
                    <div className="sol-case-content">
                      {renderMeta(mirrored)}
                      <h3>{mirrored.cardTitle || mirrored.title}</h3>
                      {mirrored.summary ? <p>{mirrored.summary}</p> : null}
                      {renderTags(mirrored)}
                      {renderCta(mirrored)}
                    </div>
                  </article>
                ) : null}

                {gridItems.length > 0 ? (
                  <div className="sol-cases-half-grid">
                    {gridItems.map((study) => (
                      <article
                        key={study.id}
                        className="sol-case-row sol-case-vertical"
                        data-reveal-child
                      >
                        <div className="sol-case-media-panel sol-case-media-top">
                          {study.image ? (
                            <img
                              src={study.image}
                              alt={study.client || study.title}
                            />
                          ) : (
                            <div className="sol-case-placeholder">{study.client}</div>
                          )}
                        </div>
                        <div className="sol-case-vertical-body">
                          {renderMeta(study)}
                          <h3>{study.cardTitle || study.title}</h3>
                          {renderTags(study)}
                          {renderCta(study)}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  ) : null;

  const primaryCta = solution.primaryCta || 'Discuss Your Challenge';
  const secondaryCta = solution.secondaryCta || 'Explore Capabilities';

  const handleSecondary = () => {
    if (solution.secondaryCtaTarget === 'cases') {
      const el = document.querySelector('.sol-cases');
      if (el) {
        scrollToElement(el, { offset: -90 });
        return;
      }
    }
    if (onExploreCapabilities) onExploreCapabilities();
  };

  // Architecture normally follows the case studies; a solution can opt to
  // show it straight after the capabilities list instead.
  const archAfterCapabilities = solution.architecture?.placement === 'after-capabilities';
  const architectureSection = solution.architecture ? (
    <section className={`sol-architecture${solution.architecture.diagram ? ' has-diagram' : ''}`}>
      <div className="container">
        <div className="sol-architecture-header" data-reveal data-reveal-y="24">
          {solution.architecture.pill ? (
            <div className="section-pill">
              <span className="dot" />
              <span>{solution.architecture.pill}</span>
            </div>
          ) : null}
          <h2>
            <span className="sol-arch-title-line">{solution.architecture.titleBefore}</span>
            <span className="blue-accent">{solution.architecture.titleAccent}</span>
          </h2>
          {solution.architecture.lead ? (
            <p className="sol-lead">{solution.architecture.lead}</p>
          ) : null}
        </div>
        {solution.architecture.diagram ? (
          <ArchitectureFigure diagram={solution.architecture.diagram} />
        ) : null}
        <div
          className="sol-layers"
          data-reveal-stagger="0.08"
          data-reveal-y="28"
          data-reveal-duration="0.55"
        >
          {solution.architecture.layers.map((layer) => (
            <article className="sol-layer-card" key={layer.title} data-reveal-child>
              {layer.icon ? (
                <img className="sol-layer-icon" src={layer.icon} alt="" width={40} height={40} />
              ) : (
                <div className="icon-dot" />
              )}
              <h3>{layer.title}</h3>
              <ul>
                {layer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  ) : null;

  return (
    <div
      className={`solution-detail${solution.v2Layout ? ' is-v2' : ''}`}
      data-solution={solution.id}
    >
      <section className="sol-hero">
        <div className="sol-hero-inner">
          <div className="section-pill light">
            <span className="dot" />
            <span>{solution.pill}</span>
          </div>
          <h1>
            <span className="sol-hero-line">{solution.heroTitle}</span>
            <span className="accent-italic">{solution.heroAccent}</span>
          </h1>
          <p>{solution.lead}</p>
          <div className="sol-hero-actions">
            <Button variant="type1" size="hero" onClick={onDiscussChallenge}>
              {primaryCta}
            </Button>
            <Button variant="type2" size="hero" onClick={handleSecondary}>
              {secondaryCta}
            </Button>
          </div>
        </div>
      </section>

      {solution.problem && (
        <section className="sol-problem">
          <div className="container">
            <div className="sol-problem-heading" data-reveal data-reveal-y="24">
              {solution.problem.pill ? (
                <div className="section-pill">
                  <span className="dot" />
                  <span>{solution.problem.pill}</span>
                </div>
              ) : null}
              <h2>
                <span className="blue-accent">{solution.problem.titleBefore}</span>
                {solution.problem.titleAfter}
              </h2>
              {solution.problem.lead ? (
                <p className="sol-lead">{solution.problem.lead}</p>
              ) : null}
            </div>

            <div
              className="sol-problem-shell"
              data-reveal
              data-reveal-delay="0.08"
              data-reveal-y="32"
              data-reveal-duration="0.65"
            >
              <div className="sol-problem-media">
                <img src={solution.problem.image} alt="" />
              </div>
              <div className="sol-problem-panel">
                <ol className="sol-problem-list">
                  {solution.problem.items.map((item) => (
                    <li key={item.number}>
                      <div className="sol-problem-copy">
                        <strong>{item.title}</strong>
                        <p>{item.body}</p>
                      </div>
                      <span className="num" aria-hidden="true">
                        {item.number}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      )}

      {solution.methodology && (
        <section className="sol-methodology">
          <div className="container">
            <div className="sol-methodology-header" data-reveal data-reveal-y="24">
              {solution.methodology.pill ? (
                <div className="section-pill">
                  <span className="dot" />
                  <span>{solution.methodology.pill}</span>
                </div>
              ) : null}
              <h2>
                <span className="sol-method-title-line">{solution.methodology.titleBefore}</span>
                <span className="blue-accent">{solution.methodology.titleAccent}</span>
              </h2>
              {solution.methodology.lead ? (
                <p className="sol-lead">{solution.methodology.lead}</p>
              ) : null}
            </div>
            <div
              className="sol-method-grid"
              data-reveal-stagger="0.08"
              data-reveal-y="28"
              data-reveal-duration="0.55"
            >
              {solution.methodology.stages.map((stage) => (
                <article key={stage.number} className="sol-method-card" data-reveal-child>
                  <span className="num">{stage.number}</span>
                  <div className="sol-method-body">
                    <h3>{stage.title}</h3>
                    <p>{stage.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {solution.businessOutcomes && (
        <section className="sol-bo">
          <div className="container">
            <div className="sol-bo-head" data-reveal data-reveal-y="24">
              <div className="section-pill">
                <span className="dot" />
                <span>{solution.businessOutcomes.pill}</span>
              </div>
              <h2>
                <span className="blue-accent">{solution.businessOutcomes.titleBefore}</span>
                <span className="sol-bo-title-after">{solution.businessOutcomes.titleAfter}</span>
              </h2>
              <p className="sol-lead">{solution.businessOutcomes.lead}</p>
            </div>
            <div className="sol-bo-panel" data-reveal data-reveal-y="28" data-reveal-delay="0.08">
              <div className="sol-bo-media">
                <img
                  src={encodeURI(solution.businessOutcomes.image)}
                  alt={solution.businessOutcomes.imageAlt || ''}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <ol className="sol-bo-list">
                {solution.businessOutcomes.items.map((item, index) => (
                  <li key={item.title}>
                    <span className="sol-bo-num">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {[solution.challenges, ...(solution.moreChallenges || [])]
        .filter(Boolean)
        .map((set, setIndex) => (
          <section key={set.pill + setIndex} className="sol-challenges">
            <div className="container">
              <div className="section-pill">
                <span className="dot" />
                <span>{set.pill}</span>
              </div>
              <h2
                className={set.stacked ? 'is-stacked' : undefined}
                style={set.headingWidth ? { maxWidth: set.headingWidth } : undefined}
              >
                <span className="blue-accent">{set.titleBefore}</span>
                {set.titleAfter}
              </h2>
              <p className="sol-lead">{set.lead}</p>
              <div className="sol-challenge-grid">
                {set.items.map((item) => (
                  <article key={item.number} className="sol-challenge-card">
                    <span className="num">{item.number}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

      {solution.whyMatters && (
        <section className="sol-why">
          <div className="container">
            <div className="section-pill">
              <span className="dot" />
              <span>{solution.whyMatters.pill}</span>
            </div>
            <h2 className="center">
              {solution.whyMatters.titleBefore}{' '}
              <span className="blue-accent">{solution.whyMatters.titleAccent}</span>
            </h2>
            <div className="sol-why-grid">
              {solution.whyMatters.cards.map((card) => (
                <article key={card.title} className="sol-why-card">
                  {card.icon ? (
                    <img className="sol-why-icon" src={card.icon} alt="" aria-hidden="true" />
                  ) : (
                    <div className="icon-dot" />
                  )}
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {solution.painCards && (
        <section className="sol-pain">
          <div className="container">
            {solution.pain && (
              <div className="sol-pain-heading" data-reveal data-reveal-y="24">
                {solution.pain.pill ? (
                  <div className="section-pill">
                    <span className="dot" />
                    <span>{solution.pain.pill}</span>
                  </div>
                ) : null}
                <h2 className="sol-pain-title">
                  <span className="sol-pain-title-line">{solution.pain.titleBefore}</span>
                  <span className="blue-accent">{solution.pain.titleAccent}</span>
                </h2>
                {solution.pain.lead ? (
                  <p className="sol-lead">{solution.pain.lead}</p>
                ) : null}
              </div>
            )}
            <div
              className="sol-pain-grid"
              data-reveal-stagger="0.1"
              data-reveal-y="28"
              data-reveal-duration="0.6"
            >
              <div className="sol-pain-col">
                {solution.painCards.slice(0, 2).map((card) => (
                  <article key={card.title} className="sol-pain-card" data-reveal-child>
                    {card.icon ? (
                      <img className="sol-pain-icon" src={card.icon} alt="" width={40} height={40} />
                    ) : (
                      <div className="icon-dot" />
                    )}
                    <p>{card.title}</p>
                  </article>
                ))}
              </div>
              <div className="sol-pain-col">
                {solution.painCards.slice(2, 4).map((card) => (
                  <article key={card.title} className="sol-pain-card" data-reveal-child>
                    {card.icon ? (
                      <img className="sol-pain-icon" src={card.icon} alt="" width={40} height={40} />
                    ) : (
                      <div className="icon-dot" />
                    )}
                    <p>{card.title}</p>
                  </article>
                ))}
              </div>
              {solution.highlightCard && (
                <article className="sol-highlight-card" data-reveal-child>
                  <div className="sol-highlight-copy">
                    <div className="brand">{solution.highlightCard.brand}</div>
                    <p>{solution.highlightCard.body}</p>
                  </div>
                  <Button
                    variant="type2"
                    size="hero"
                    className="sol-highlight-cta"
                    onClick={onDiscussChallenge}
                  >
                    {solution.highlightCard.cta}
                  </Button>
                </article>
              )}
            </div>
          </div>
        </section>
      )}

      {solution.approach && (
        <section className={`sol-approach${solution.approach.cards ? ' has-cards' : ''}`}>
          <div className="container">
            <div className="section-pill">
              <span className="dot" />
              <span>{solution.approach.pill}</span>
            </div>
            {solution.approach.steps ? (
              <h2 className="center">
                {solution.approach.titleBefore}{' '}
                <span className="blue-accent">{solution.approach.titleAccent}</span>
              </h2>
            ) : (
              <h2>
                <span className="blue-accent">{solution.approach.titleBefore}</span>{' '}
                {solution.approach.titleAccent}
              </h2>
            )}
            <p className={`sol-lead ${solution.approach.steps ? 'center' : ''}`}>
              {solution.approach.lead}
            </p>
            {solution.approach.cards && (
              <div className="sol-approach-cards">
                {solution.approach.cards.map((card) => (
                  <article key={card.title}>
                    {card.icon ? (
                      <img className="sol-approach-icon" src={card.icon} alt="" width={80} height={80} />
                    ) : (
                      <div className="icon-dot" />
                    )}
                    <div className="sol-approach-copy">
                      <h3>{card.title}</h3>
                      <p>{card.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
            {solution.approach.steps && (
              <ol className="sol-approach-steps">
                {solution.approach.steps.map((step) => (
                  <li key={step.number}>
                    <span className="num">{step.number}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>
      )}

      {solution.capabilities && (
        <section className="sol-capabilities">
          <div className="container">
            <div className="sol-cap-intro" data-reveal data-reveal-y="24">
              {solution.capabilities.pill ? (
                <div className="section-pill">
                  <span className="dot" />
                  <span>{solution.capabilities.pill}</span>
                </div>
              ) : null}
              <h2
                className={
                  [
                    solution.capabilities.accentFirst ? 'is-accent-first' : '',
                    solution.capabilities.stacked ? 'is-stacked' : '',
                  ]
                    .filter(Boolean)
                    .join(' ') || undefined
                }
                style={
                  solution.capabilities.headingWidth
                    ? { maxWidth: solution.capabilities.headingWidth }
                    : undefined
                }
              >
                <span className="sol-cap-title-line">{solution.capabilities.titleBefore}</span>
                <span className="blue-accent">{solution.capabilities.titleAccent}</span>
              </h2>
              {solution.capabilities.lead ? (
                <p className="sol-lead">{solution.capabilities.lead}</p>
              ) : null}
            </div>
            <div
              className="sol-cap-panel"
              data-reveal
              data-reveal-delay="0.1"
              data-reveal-y="28"
              data-reveal-duration="0.65"
            >
              <div
                className={`sol-cap-list${solution.capabilities.interactive ? ' is-interactive' : ''}`}
              >
                {solution.capabilities.items.map((item, index) => {
                  const title = typeof item === 'string' ? item : item.title;
                  const body = typeof item === 'string' ? null : item.body;
                  const href = typeof item === 'string' ? null : item.href;
                  const isActive = activeCapIndex === index;
                  const interactive = Boolean(solution.capabilities.interactive);

                  if (!interactive) {
                    return (
                      <div key={title} className="sol-cap-row">
                        {solution.capabilities.numbered ? (
                          <span className="num">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        ) : (
                          <CapCheckIcon />
                        )}
                        <strong>{title}</strong>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={title}
                      className={`sol-cap-row is-interactive${isActive ? ' is-active' : ''}`}
                      tabIndex={0}
                      role="button"
                      aria-expanded={isActive}
                      onMouseEnter={() => setActiveCapIndex(index)}
                      onMouseLeave={() => setActiveCapIndex(null)}
                      onFocus={() => setActiveCapIndex(index)}
                      onBlur={() => setActiveCapIndex(null)}
                      onClick={() => {
                        const isCoarse = window.matchMedia('(hover: none)').matches;
                        if (isCoarse) {
                          setActiveCapIndex((prev) => (prev === index ? null : index));
                        }
                        if (href) navigate(href);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          if (href) navigate(href);
                          else setActiveCapIndex((prev) => (prev === index ? null : index));
                        }
                      }}
                    >
                      <span className="num">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <strong className="sol-cap-name">{title}</strong>
                      <p className="sol-cap-desc">{body}</p>
                      <span className="sol-cap-arrow" aria-hidden="true">
                        <ChevronRight size={20} strokeWidth={2} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {solution.dataFlow && <DataFlowSection flow={solution.dataFlow} />}

      {solution.pipeline && <PipelineSection pipeline={solution.pipeline} />}

      {solution.framework && <FrameworkSection framework={solution.framework} />}

      {solution.useCaseTabs && <UseCaseTabsSection data={solution.useCaseTabs} />}

      {solution.useCases && (
        <section className={`sol-uc${solution.useCases.variant === 'large' ? ' is-large' : ''}`}>
          <div className="container">
            <div className="sol-uc-head" data-reveal data-reveal-y="24">
              <div className="section-pill">
                <span className="dot" />
                <span>{solution.useCases.pill}</span>
              </div>
              {solution.useCases.accentFirst ? (
                <h2 className="is-inline">
                  <span className="blue-accent">{solution.useCases.titleBefore}</span>{' '}
                  {solution.useCases.titleAccent}
                </h2>
              ) : (
                <h2>
                  <span className="sol-uc-title-line">{solution.useCases.titleBefore}</span>
                  <span className="blue-accent">{solution.useCases.titleAccent}</span>
                </h2>
              )}
              <p className="sol-lead">{solution.useCases.lead}</p>
            </div>
            <div
              className="sol-uc-grid"
              data-reveal-stagger="0.08"
              data-reveal-y="24"
              data-reveal-duration="0.55"
            >
              {solution.useCases.items.map((item) => {
                // `icon` is either a designer SVG path or a built-in icon key.
                const isFile = typeof item.icon === 'string' && item.icon.startsWith('/');
                const Icon = USE_CASE_ICONS[item.icon] || MonitorCheck;
                return (
                  <article key={item.title} className="sol-uc-card" data-reveal-child>
                    {isFile ? (
                      <img
                        className="sol-uc-icon"
                        src={encodeURI(item.icon)}
                        alt=""
                        aria-hidden="true"
                      />
                    ) : (
                      <Icon className="sol-uc-icon" size={32} strokeWidth={1.6} aria-hidden="true" />
                    )}
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {solution.architecture && archAfterCapabilities && architectureSection}

      {solution.showcase && (
        <section className="sol-showcase" id="architecture">
          <div className="container">
            {solution.showcase.diagram ? (
              <ArchitectureDiagram
                left={solution.showcase.diagram.left}
                right={solution.showcase.diagram.right}
                illustration={solution.showcase.diagram.illustration}
                header={
                  <div data-reveal data-reveal-y="24">
                    {solution.showcase.pill ? (
                      <div className="section-pill sol-showcase-pill">
                        <span className="dot" />
                        <span>{solution.showcase.pill}</span>
                      </div>
                    ) : null}
                    <h2 className="center sol-showcase-title">
                      <span className="sol-showcase-title-line">
                        {solution.showcase.titleBefore}
                      </span>
                      <span className="sol-showcase-title-line">
                        {solution.showcase.titleYour ? (
                          <span className="sol-showcase-title-your">
                            {solution.showcase.titleYour}{' '}
                          </span>
                        ) : null}
                        <span className="blue-accent sol-showcase-title-accent">
                          {solution.showcase.titleAccent}
                        </span>
                      </span>
                    </h2>
                  </div>
                }
              />
            ) : null}
          </div>
        </section>
      )}

      {!casesAfterProcess && casesSection}

      {solution.architecture && !archAfterCapabilities && architectureSection}

      {solution.process && (
        <section className="sol-process">
          <div className="container">
            <div className="section-pill">
              <span className="dot" />
              <span>{solution.process.pill}</span>
            </div>
            <h2>
              <span className="sol-process-title-line">{solution.process.titleBefore}</span>
              <span className="blue-accent">{solution.process.titleAccent}</span>
            </h2>
            <p className="sol-lead">{solution.process.lead}</p>
            {/* Same bordered numbered strip as the Engineering Challenges section. */}
            <div
              className="sol-challenge-grid sol-process-strip"
              style={{ '--steps': solution.process.steps.length }}
            >
              {solution.process.steps.map((step) => (
                <article key={step.number} className="sol-challenge-card">
                  <span className="num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {casesAfterProcess && casesSection}

      {solution.outcomes && (
        <section className="sol-outcomes">
          <div className="container">
            <div className="sol-outcomes-header" data-reveal data-reveal-y="24">
              <div className="section-pill">
                <span className="dot" />
                <span>{solution.outcomes.pill}</span>
              </div>
              <h2>
                <span className="sol-outcomes-title-line">{solution.outcomes.titleBefore}</span>
                <span className="blue-accent">{solution.outcomes.titleAccent}</span>
              </h2>
              {solution.outcomes.lead ? <p className="sol-lead">{solution.outcomes.lead}</p> : null}
            </div>
            <div
              className="sol-outcomes-grid"
              data-reveal-stagger="0.08"
              data-reveal-y="24"
              data-reveal-duration="0.55"
            >
              {solution.outcomes.items.map((item) => (
                <article key={item.title} className="sol-outcome-card" data-reveal-child>
                  <img className="sol-outcome-icon" src={item.icon} alt="" width={32} height={32} />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <style>{`
        .solution-detail { background:#fff; }
        .solution-detail .section-pill {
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
        .solution-detail .section-pill .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--primary);
        }

        .sol-hero {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 720px;
          padding: 168px 24px 128px;
          overflow-x: clip;
          background: linear-gradient(
            180deg,
            #3488FF 0%,
            #4F96FF 14%,
            #74ADFF 32%,
            #A9CBFF 52%,
            #D7E8FF 74%,
            #F5F9FF 90%,
            #FFFFFF 100%
          );
          text-align: center;
        }
        .sol-hero-inner {
          box-sizing: border-box;
          width: min(1200px, 100%);
          max-width: 1200px;
          min-width: 0;
          margin-left: auto;
          margin-right: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .sol-hero .section-pill.light {
          margin: 0 auto 32px;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.95);
          color: #FFFFFF;
        }
        .sol-hero .section-pill.light .dot {
          background: #FFFFFF;
        }
        .sol-hero h1 {
          margin: 0 auto 28px;
          width: 100%;
          max-width: 1200px;
          font-size: 64px;
          line-height: 76px;
          font-weight: 600;
          color: #FFFFFF;
          letter-spacing: -1px;
          text-align: center;
        }
        .sol-hero-line {
          display: block;
          color: #FFFFFF;
          font-weight: 600;
          font-style: normal;
          white-space: normal;
          text-wrap: balance;
        }
        .sol-hero .accent-italic {
          display: block;
          color: #3488FF;
          font-style: italic;
          font-weight: 500;
          white-space: normal;
          text-wrap: balance;
        }
        .sol-hero p {
          margin: 0 auto 40px;
          width: 100%;
          max-width: 680px;
          color: #334155;
          font-size: 18px;
          line-height: 30px;
          text-align: center;
        }
        .sol-hero-actions {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          width: 100%;
        }
        .sol-hero-actions .figma-btn-master.size-hero {
          height: 88px;
          min-width: 268px;
          border-radius: 14px;
          padding-left: 24px;
          padding-right: 58px;
          padding-bottom: 16px;
        }

        .sol-problem,
        .sol-methodology,
        .sol-challenges,
        .sol-why,
        .sol-pain,
        .sol-approach,
        .sol-capabilities,
        .sol-showcase,
        .sol-cases,
        .sol-architecture,
        .sol-process,
        .sol-outcomes {
          padding: 96px 0;
        }

        /* ---- Enterprise Engineering: spacing/sizing matched to the Figma
           reference (1280px frame). Scoped so other solution pages keep
           their current rhythm. ---- */
        @media (min-width: 981px) {
          .solution-detail[data-solution='enterprise-solutions'] .sol-hero {
            min-height: 0;
            padding-bottom: 56px;
          }
          .solution-detail[data-solution='enterprise-solutions'] .sol-hero h1 {
            margin-bottom: 20px;
            font-size: 56px;
            line-height: 64px;
          }
          .solution-detail[data-solution='enterprise-solutions'] .sol-hero p {
            max-width: 620px;
            margin-bottom: 32px;
            font-size: 16px;
            line-height: 26px;
          }
          .solution-detail[data-solution='enterprise-solutions'] .sol-hero-actions .figma-btn-master.size-hero {
            height: 78px;
          }
          .solution-detail[data-solution='enterprise-solutions'] .sol-hero-actions .figma-btn-master.btn-type1.size-hero {
            min-width: 320px;
          }
        }
        .solution-detail[data-solution='enterprise-solutions'] .sol-challenges,
        .solution-detail[data-solution='enterprise-solutions'] .sol-approach,
        .solution-detail[data-solution='enterprise-solutions'] .sol-capabilities,
        .solution-detail[data-solution='enterprise-solutions'] .sol-architecture,
        .solution-detail[data-solution='enterprise-solutions'] .sol-process,
        .solution-detail[data-solution='enterprise-solutions'] .sol-cases,
        .solution-detail[data-solution='enterprise-solutions'] .sol-outcomes {
          padding-top: 72px;
          padding-bottom: 72px;
        }
        .solution-detail[data-solution='enterprise-solutions'] .sol-challenge-grid:not(.sol-process-strip) .sol-challenge-card h3 {
          font-size: 18px;
          line-height: 26px;
        }
        .solution-detail[data-solution='enterprise-solutions'] .sol-process-strip .sol-challenge-card {
          padding-left: 18px;
          padding-right: 18px;
        }
        .solution-detail[data-solution='enterprise-solutions'] .sol-process-strip .sol-challenge-card p {
          min-height: 40px;
        }
        .solution-detail[data-solution='enterprise-solutions'] .sol-case-content h3,
        .solution-detail[data-solution='enterprise-solutions'] .sol-case-vertical-body h3 {
          font-size: 28px;
          line-height: 38px;
        }
        @media (max-width: 900px) {
          .solution-detail[data-solution='enterprise-solutions'] .sol-case-content h3,
          .solution-detail[data-solution='enterprise-solutions'] .sol-case-vertical-body h3 {
            font-size: 22px;
            line-height: 30px;
          }
        }

        .sol-lead {
          margin: 14px 0 0;
          max-width: 720px;
          color: var(--body);
          font-size: 16px;
          line-height: 26px;
        }
        .sol-lead.center,
        h2.center {
          text-align: center;
          margin-left: auto;
          margin-right: auto;
        }

        .solution-detail h2 {
          margin: 0;
          max-width: 860px;
          font-size: 40px;
          line-height: 50px;
          font-weight: 600;
          color: var(--heading);
        }
        .solution-detail .blue-accent { color: var(--primary); }
        .solution-detail .num {
          color: var(--primary);
          font-style: italic;
          font-weight: 500;
          font-size: 18px;
          line-height: 1;
        }
        .icon-dot {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: #EAF2FF;
          margin-bottom: 16px;
          position: relative;
          flex-shrink: 0;
        }
        .icon-dot::after {
          content: '';
          position: absolute;
          inset: 12px;
          border-radius: 999px;
          background: var(--primary);
        }

        .sol-problem {
          padding: 72px 0 96px;
        }
        .sol-problem-heading {
          margin: 0 0 40px;
          width: 100%;
          text-align: left;
        }
        .sol-problem-heading .section-pill {
          display: inline-flex;
          margin: 0 auto 24px;
          position: relative;
          left: 50%;
          transform: translateX(-50%);
        }
        .sol-problem-heading h2 {
          max-width: 760px;
          font-size: 44px;
          line-height: 56px;
        }
        .sol-problem-heading .sol-lead {
          margin-top: 16px;
          max-width: 640px;
          font-size: 16px;
          line-height: 26px;
        }
        .sol-problem-shell {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: 28px;
          align-items: stretch;
          padding: 28px;
          border-radius: 36px;
          background: #EEF0F4;
        }
        .sol-problem-media {
          border-radius: 28px;
          overflow: hidden;
          min-height: 520px;
          height: 100%;
          background: #E2E8F0;
        }
        .sol-problem-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .sol-problem-panel {
          display: flex;
          flex-direction: column;
          min-height: 100%;
          padding: 28px 32px;
          border-radius: 28px;
          background: #FFFFFF;
        }
        .sol-problem-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          flex: 1;
          height: 100%;
        }
        .sol-problem-list li {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          padding: 22px 0;
          border-bottom: 1px solid #E8ECF2;
        }
        .sol-problem-list li:first-child { padding-top: 4px; }
        .sol-problem-list li:last-child {
          border-bottom: none;
          padding-bottom: 4px;
        }
        .sol-problem-copy {
          min-width: 0;
          flex: 1;
        }
        .sol-problem-list strong {
          display: block;
          margin-bottom: 6px;
          color: var(--heading);
          font-size: 18px;
          font-weight: 600;
          line-height: 26px;
        }
        .sol-problem-list p {
          margin: 0;
          color: var(--body);
          font-size: 14px;
          line-height: 22px;
        }
        .sol-problem-list .num {
          flex-shrink: 0;
          padding-top: 2px;
          color: #3488FF;
          font-size: 18px;
          font-style: italic;
          font-weight: 500;
          line-height: 26px;
        }

        .sol-methodology {
          background: #FFFFFF;
        }
        .sol-methodology-header {
          margin: 0 0 40px;
          max-width: 760px;
          text-align: left;
        }
        .sol-methodology-header .section-pill {
          margin: 0 0 18px;
        }
        .sol-methodology-header h2 {
          max-width: 720px;
          font-size: 52px;
          line-height: 64px;
          letter-spacing: -0.5px;
        }
        .sol-method-title-line {
          display: block;
          color: var(--heading);
        }
        .sol-methodology-header .blue-accent {
          display: block;
          color: #3488FF;
        }
        .sol-methodology-header .sol-lead {
          margin-top: 18px;
          max-width: 680px;
          color: #475569;
          font-size: 18px;
          line-height: 30px;
        }
        .sol-method-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 0;
          align-items: stretch;
          width: 100%;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 28px;
          overflow: hidden;
        }
        .sol-method-card {
          position: relative;
          background: transparent;
          border-radius: 0;
          border-right: 1px solid #E2E8F0;
          box-shadow: none;
          padding: 22px 20px 24px;
          min-height: 210px;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: flex-start;
        }
        .sol-method-card:last-child {
          border-right: none;
        }
        .sol-method-card .num {
          font-size: 18px;
          line-height: 1;
          color: #3488FF;
          font-style: italic;
          font-weight: 500;
        }
        .sol-method-body {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
          width: 100%;
        }
        .sol-method-card h3 {
          margin: 0;
          font-size: 18px;
          line-height: 26px;
          font-weight: 600;
          color: var(--heading);
        }
        .sol-method-card p {
          margin: 0;
          font-size: 14px;
          line-height: 22px;
          color: #64748B;
        }

        /* Engineering challenges: large heading + one bordered strip of
           numbered columns, copy anchored to the bottom of each column. */
        .sol-challenges h2 {
          max-width: 780px;
          margin: 0 0 16px;
          font-size: 56px;
          line-height: 64px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--heading);
        }
        .sol-challenges .sol-lead {
          max-width: 860px;
          font-size: 17px;
          line-height: 26px;
          color: #475569;
        }
        .sol-challenge-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          margin-top: 40px;
          background: #FFFFFF;
          border: 1.5px solid #EEF1F5;
          border-radius: 24px;
          overflow: hidden;
        }
        .sol-challenge-card {
          display: flex;
          flex-direction: column;
          min-height: 200px;
          padding: 28px 24px 26px;
          box-sizing: border-box;
          background: transparent;
          transition: background-color 0.25s ease;
        }
        .sol-challenge-card + .sol-challenge-card {
          border-left: 1.5px solid #EEF1F5;
        }
        .sol-challenge-card:hover {
          background: #F8FAFC;
        }
        .sol-challenge-card .num {
          padding-left: 6px;
          font-size: 20px;
          line-height: 24px;
          font-style: italic;
          font-weight: 500;
          color: var(--primary);
        }
        .sol-challenge-card h3 {
          margin: auto 0 6px;
          padding-top: 40px;
          font-size: 20px;
          line-height: 28px;
          font-weight: 600;
          color: var(--heading);
        }
        .sol-challenge-card p {
          margin: 0;
          font-size: 14px;
          line-height: 20px;
          color: #475569;
        }

        /* Outcomes: two-line heading + four soft cards (icon, title, copy). */
        .sol-outcomes {
          background: #FFFFFF;
        }
        .sol-outcomes h2 {
          max-width: 780px;
          margin: 0 0 16px;
          font-size: 56px;
          line-height: 64px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--heading);
        }
        .sol-outcomes-title-line,
        .sol-outcomes h2 .blue-accent {
          display: block;
        }
        .sol-outcomes .sol-lead {
          max-width: 640px;
          font-size: 16px;
          line-height: 24px;
          color: #475569;
        }
        .sol-outcomes-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          margin-top: 40px;
        }
        .sol-outcome-card {
          min-height: 190px;
          box-sizing: border-box;
          padding: 24px;
          background: #F7F8FA;
          border-radius: 28px;
        }
        .sol-outcome-icon {
          display: block;
          width: 32px;
          height: 32px;
          margin-bottom: 14px;
        }
        .sol-outcome-card h3 {
          margin: 0 0 12px;
          font-size: 18px;
          line-height: 24px;
          font-weight: 500;
          color: var(--heading);
        }
        .sol-outcome-card p {
          margin: 0;
          font-size: 13px;
          line-height: 18px;
          color: #475569;
        }
        @media (max-width: 1100px) {
          .sol-outcomes-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 640px) {
          .sol-outcomes-grid { grid-template-columns: 1fr; }
          .sol-outcome-card { min-height: 0; }
        }

        /* Process: heading on two lines + challenge-style strip, one column per step. */
        .sol-process h2 {
          max-width: 780px;
          margin: 0 0 16px;
          font-size: 56px;
          line-height: 64px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--heading);
        }
        .sol-process-title-line,
        .sol-process h2 .blue-accent {
          display: block;
        }
        .sol-process .sol-lead {
          max-width: 660px;
          font-size: 17px;
          line-height: 26px;
          color: #475569;
        }
        .sol-process-strip {
          grid-template-columns: repeat(var(--steps, 6), minmax(0, 1fr));
        }
        .sol-process-strip .sol-challenge-card {
          padding: 28px 22px 26px;
        }
        .sol-process-strip .sol-challenge-card h3 {
          font-size: 18px;
          line-height: 26px;
        }
        /* Reserve three lines so every step title sits on the same baseline. */
        .sol-process-strip .sol-challenge-card p {
          min-height: 60px;
          font-size: 13px;
          line-height: 20px;
        }
        @media (max-width: 1100px) and (min-width: 981px) {
          .sol-process-strip {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .sol-process-strip .sol-challenge-card:nth-child(3n + 1) {
            border-left: none;
          }
          .sol-process-strip .sol-challenge-card:nth-child(n + 4) {
            border-top: 1.5px solid #EEF1F5;
          }
        }

        /* Approach (card variant): large heading + tall grey cards with a
           blue glyph at the top and copy anchored to the bottom. */
        .sol-approach.has-cards h2 {
          max-width: 920px;
          margin: 0 0 16px;
          font-size: 56px;
          line-height: 64px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--heading);
        }
        .sol-approach.has-cards .sol-lead {
          max-width: 660px;
          font-size: 16px;
          line-height: 26px;
          color: #475569;
        }
        .sol-approach.has-cards .sol-approach-cards {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          margin-top: 56px;
        }
        .sol-approach.has-cards .sol-approach-cards article {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 40px;
          min-height: 310px;
          padding: 36px 36px 36px;
          box-sizing: border-box;
          background: #EFF0F4;
          border-radius: 36px;
        }
        .sol-approach-icon {
          display: block;
          width: 80px;
          height: 80px;
        }
        .sol-approach.has-cards .sol-approach-cards h3 {
          margin: 0 0 8px;
          font-size: 26px;
          line-height: 30px;
          font-weight: 600;
          color: var(--heading);
        }
        .sol-approach.has-cards .sol-approach-cards p {
          margin: 0;
          font-size: 17px;
          line-height: 21px;
          color: #475569;
        }

        .sol-why-grid,
        .sol-approach-cards,
        .sol-process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-top: 28px;
        }
        .sol-approach-cards { grid-template-columns: repeat(3, 1fr); }
        .sol-why-card,
        .sol-approach-cards article,
        .sol-process-grid article {
          background: #F5F7FA;
          border-radius: 24px;
          padding: 24px;
        }
        .sol-why-card h3,
        .sol-approach-cards h3,
        .sol-process-grid h3 {
          margin: 10px 0 8px;
          font-size: 18px;
          color: var(--heading);
        }
        .sol-why-card p,
        .sol-approach-cards p,
        .sol-process-grid p {
          margin: 0;
          color: var(--body);
          font-size: 14px;
          line-height: 22px;
        }

        /* ---- v2 layout (Cloud & Platform, Data & Intelligence): Challenges + Why It Matters matched to
           the reference screens. Scoped so other solution pages keep
           their current layout. ---- */
        .solution-detail.is-v2 .sol-challenges h2 {
          max-width: 840px;
        }
        .solution-detail.is-v2 .sol-challenges .sol-lead {
          max-width: 900px;
        }
        .solution-detail.is-v2 .sol-challenge-card h3 {
          padding-top: 48px;
          font-size: 18px;
          line-height: 24px;
        }
        .solution-detail.is-v2 .sol-challenge-card p {
          font-size: 13px;
        }
        .solution-detail.is-v2 .sol-why h2 {
          max-width: 1100px;
          margin: 0;
          font-size: 56px;
          line-height: 64px;
          font-weight: 500;
          letter-spacing: -0.02em;
          text-align: left;
        }
        .solution-detail.is-v2 .sol-why h2 .blue-accent {
          display: block;
        }
        .solution-detail.is-v2 .sol-why-grid {
          gap: 24px;
          margin-top: 48px;
        }
        .solution-detail.is-v2 .sol-why-card {
          min-height: 220px;
          padding: 24px;
          background: #F8FAFC;
        }
        .solution-detail.is-v2 .sol-why-icon {
          display: block;
          width: 36px;
          height: 36px;
        }
        .solution-detail.is-v2 .sol-why-card h3 {
          margin: 18px 0 14px;
          font-size: 17px;
          line-height: 24px;
          font-weight: 500;
        }
        .solution-detail.is-v2 .sol-why-card p {
          color: #475569;
          font-size: 13px;
          line-height: 20px;
        }

        .sol-pain-heading {
          margin-bottom: 40px;
          max-width: 900px;
        }
        .sol-pain-heading .section-pill {
          margin: 0 0 18px;
        }
        .solution-detail .sol-pain-title {
          max-width: 900px;
          margin: 0;
          font-size: 48px;
          line-height: 60px;
          letter-spacing: -0.5px;
        }
        .sol-pain-title-line {
          display: block;
          color: var(--heading);
        }
        .sol-pain-heading .blue-accent {
          display: block;
          color: #3488FF;
        }
        .sol-pain-heading .sol-lead {
          margin-top: 18px;
          max-width: 720px;
          font-size: 18px;
          line-height: 30px;
          color: #475569;
        }
        .sol-pain-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(0, 1.08fr) minmax(280px, 0.92fr);
          gap: 18px;
          align-items: stretch;
        }
        .sol-pain-col {
          display: flex;
          flex-direction: column;
          gap: 18px;
          min-height: 0;
        }
        .sol-pain-card {
          flex: 1 1 0;
          background: #F5F7FA;
          border-radius: 24px;
          padding: 24px 22px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          min-height: 148px;
        }
        .sol-pain-icon {
          width: 40px;
          height: 40px;
          display: block;
          object-fit: contain;
          flex-shrink: 0;
        }
        .sol-pain-card p {
          margin: 0;
          margin-top: auto;
          padding-top: 28px;
          font-size: 18px;
          line-height: 26px;
          color: var(--heading);
          font-weight: 500;
        }
        .sol-highlight-card {
          background: #3488FF;
          color: #fff;
          border-radius: 28px;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 100%;
          height: 100%;
        }
        .sol-highlight-copy {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .sol-highlight-card .brand {
          font-size: 28px;
          font-weight: 700;
          line-height: 1.2;
        }
        .sol-highlight-card p {
          margin: 0;
          font-size: 28px;
          line-height: 36px;
          font-weight: 500;
          max-width: 16ch;
        }
        .sol-highlight-card .sol-highlight-cta.figma-btn-master.size-hero {
          width: 100%;
          align-self: stretch;
          min-width: 0;
          height: 80px;
          border-radius: 14px;
          margin-top: 28px;
        }

        .sol-approach-steps {
          list-style: none;
          margin: 28px auto 0;
          padding: 0;
          max-width: 820px;
        }
        .sol-approach-steps li {
          display: grid;
          grid-template-columns: 48px 1fr;
          gap: 16px;
          padding: 20px 0;
          border-bottom: 1px solid #E8ECF2;
        }
        .sol-approach-steps strong {
          display: block;
          margin-bottom: 6px;
          color: var(--heading);
        }
        .sol-approach-steps p {
          margin: 0;
          color: var(--body);
          font-size: 15px;
          line-height: 24px;
        }

        /* ---- v2 layout (Cloud & Platform, Data & Intelligence): Our Approach matched to the reference —
           centred intro, narrow numbered list with the number centred
           against each step. ---- */
        .solution-detail.is-v2 .sol-approach .section-pill {
          display: flex;
          width: fit-content;
          margin-left: auto;
          margin-right: auto;
        }
        .solution-detail.is-v2 .sol-approach h2 {
          max-width: 900px;
          margin: 24px auto 0;
          font-size: 56px;
          line-height: 64px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .solution-detail.is-v2 .sol-approach .sol-lead {
          max-width: 680px;
          margin-top: 20px;
          font-size: 18px;
          line-height: 26px;
          color: #475569;
        }
        .solution-detail.is-v2 .sol-approach-steps {
          max-width: 640px;
          margin-top: 24px;
        }
        .solution-detail.is-v2 .sol-approach-steps li {
          grid-template-columns: 56px 1fr;
          align-items: center;
          gap: 26px;
          padding: 44px 0 16px;
          border-bottom: 1px solid #EEF1F5;
        }
        .solution-detail.is-v2 .sol-approach-steps .num {
          text-align: center;
          font-size: 22px;
          line-height: 28px;
        }
        .solution-detail.is-v2 .sol-approach-steps strong {
          margin-bottom: 4px;
          font-size: 20px;
          line-height: 28px;
          font-weight: 600;
        }
        .solution-detail.is-v2 .sol-approach-steps p {
          font-size: 13px;
          line-height: 21px;
          color: #475569;
        }

        .sol-capabilities > .container {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        .sol-cap-intro {
          max-width: 840px;
        }
        .sol-cap-intro .section-pill {
          margin: 0 0 18px;
        }
        .solution-detail .sol-cap-intro h2 {
          margin: 0;
          max-width: 720px;
          font-size: 48px;
          line-height: 58px;
          font-weight: 500;
          letter-spacing: -0.5px;
          font-family: 'Poppins', sans-serif;
        }
        .sol-cap-title-line {
          display: block;
          color: var(--heading);
        }
        .sol-cap-intro .blue-accent {
          display: block;
          color: #3488FF;
        }
        .sol-cap-intro h2.is-accent-first .sol-cap-title-line { color: #3488FF; }
        .sol-cap-intro h2.is-accent-first .blue-accent { color: var(--heading); }
        .sol-cap-intro .sol-lead {
          margin-top: 18px;
          max-width: min(620px, 100%);
          font-size: 16px;
          line-height: 24px;
          color: #475569;
        }
        .sol-cap-panel {
          background: #EFF1F5;
          border-radius: 32px;
          padding: 0 36px;
        }
        .sol-cap-list {
          margin-top: 0;
        }
        .sol-cap-row {
          position: relative;
          display: flex;
          align-items: center;
          gap: clamp(28px, 3vw, 48px);
          min-height: clamp(104px, 8.75vw, 126px);
          height: clamp(104px, 8.75vw, 126px);
          padding: 0;
          border-bottom: none;
          box-sizing: border-box;
        }
        .sol-cap-row:not(:last-child)::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 1px;
          background: rgba(226, 232, 240, 0.95);
        }
        .sol-cap-row .num {
          flex-shrink: 0;
          min-width: clamp(28px, 2.4vw, 36px);
          color: #3488FF;
          font-size: clamp(20px, 1.7vw, 24px);
          line-height: 1;
          font-style: italic;
          font-weight: 500;
          font-family: 'Poppins', sans-serif;
        }
        .sol-cap-row strong,
        .sol-cap-row .sol-cap-name {
          font-size: clamp(30px, 2.5vw, 38px);
          line-height: 1.2;
          color: var(--heading);
          font-weight: 500;
          letter-spacing: -0.3px;
          white-space: nowrap;
          font-family: 'Poppins', sans-serif;
        }

        .sol-cap-row.is-interactive {
          display: grid;
          grid-template-columns: 45px minmax(0, 0.93fr) minmax(0, 1.07fr) 44px;
          align-items: center;
          column-gap: 32px;
          height: auto;
          min-height: 112px;
          padding: 24px 0;
          cursor: pointer;
          outline: none;
        }
        .sol-cap-row.is-interactive .num {
          padding-left: 4px;
          font-size: 20px;
        }
        .sol-cap-row.is-interactive .sol-cap-name {
          font-size: 32px;
          line-height: 40px;
          font-weight: 400;
          letter-spacing: -0.2px;
          white-space: normal;
          transition: color 280ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sol-cap-desc {
          margin: 0;
          max-width: 480px;
          justify-self: start;
          text-align: left;
          color: #475569;
          font-size: 16px;
          line-height: 24px;
          opacity: 0;
          transform: translateX(14px);
          pointer-events: none;
          transition:
            opacity 360ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sol-cap-arrow {
          width: 44px;
          height: 44px;
          box-sizing: border-box;
          border-radius: 999px;
          border: 1px solid #94A3B8;
          color: #3488FF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          justify-self: end;
          opacity: 0;
          transform: scale(0.92);
          pointer-events: none;
          transition:
            opacity 280ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 280ms cubic-bezier(0.22, 1, 0.36, 1),
            background-color 280ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sol-cap-row.is-interactive:hover .sol-cap-name,
        .sol-cap-row.is-interactive:focus-visible .sol-cap-name,
        .sol-cap-row.is-interactive.is-active .sol-cap-name {
          color: #3488FF;
        }
        .sol-cap-row.is-interactive:hover .sol-cap-desc,
        .sol-cap-row.is-interactive:focus-visible .sol-cap-desc,
        .sol-cap-row.is-interactive.is-active .sol-cap-desc {
          opacity: 1;
          transform: translateX(0);
        }
        .sol-cap-row.is-interactive:hover .sol-cap-arrow,
        .sol-cap-row.is-interactive:focus-visible .sol-cap-arrow,
        .sol-cap-row.is-interactive.is-active .sol-cap-arrow {
          opacity: 1;
          transform: scale(1);
          border-color: #8FA3C0;
          background: transparent;
        }
        @media (hover: hover) and (pointer: fine) {
          .sol-cap-row.is-interactive.is-active:not(:hover):not(:focus-visible) .sol-cap-name {
            color: var(--heading);
          }
          .sol-cap-row.is-interactive.is-active:not(:hover):not(:focus-visible) .sol-cap-desc,
          .sol-cap-row.is-interactive.is-active:not(:hover):not(:focus-visible) .sol-cap-arrow {
            opacity: 0;
          }
          .sol-cap-row.is-interactive.is-active:not(:hover):not(:focus-visible) .sol-cap-desc {
            transform: translateX(14px);
          }
          .sol-cap-row.is-interactive.is-active:not(:hover):not(:focus-visible) .sol-cap-arrow {
            transform: scale(0.92);
          }
        }

        /* ---- v2 layout (Cloud & Platform, Data & Intelligence): capabilities intro sized to the reference;
           the list uses the shared hover-reveal behaviour. ---- */
        .solution-detail.is-v2 .sol-cap-intro h2 {
          max-width: 800px;
        }
        .solution-detail.is-v2 .sol-cap-intro .sol-cap-title-line,
        .solution-detail.is-v2 .sol-cap-intro .blue-accent {
          display: inline;
        }
        .solution-detail.is-v2 .sol-cap-intro .sol-cap-title-line::after {
          content: ' ';
        }
        .solution-detail.is-v2 .sol-cap-intro .sol-lead {
          max-width: 760px;
        }

        /* ---- Stacked two-line headings (accent line, then the rest). ---- */
        .solution-detail .sol-challenges h2.is-stacked .blue-accent {
          display: block;
        }
        .solution-detail.is-v2 .sol-cap-intro h2.is-stacked .sol-cap-title-line,
        .solution-detail.is-v2 .sol-cap-intro h2.is-stacked .blue-accent {
          display: block;
        }
        .solution-detail.is-v2 .sol-cap-intro h2.is-stacked .sol-cap-title-line::after {
          content: none;
        }

        /* ---- Business Outcomes: photo + numbered outcome list ---- */
        .sol-bo { padding: 72px 0 96px; background: #FFFFFF; }
        .sol-bo-head { max-width: 720px; }
        .sol-bo-head .section-pill { margin-bottom: 32px; }
        .solution-detail .sol-bo h2 {
          max-width: none;
          margin: 0 0 18px;
          font-size: 52px;
          line-height: 60px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .sol-bo h2 .blue-accent,
        .sol-bo-title-after { display: block; }
        .sol-bo .sol-lead {
          max-width: 610px;
          margin: 0;
          font-size: 16px;
          line-height: 24px;
          color: #475569;
        }
        .sol-bo-panel {
          display: grid;
          grid-template-columns: minmax(0, 592px) minmax(0, 1fr);
          gap: 20px;
          margin-top: 36px;
          padding: 20px;
          border-radius: 24px;
          background: #F8FAFC;
        }
        .sol-bo-media {
          min-height: 564px;
          border-radius: 16px;
          overflow: hidden;
          background: #E2E8F0;
        }
        .sol-bo-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .sol-bo-list {
          list-style: none;
          margin: 0;
          padding: 0 12px;
          display: flex;
          flex-direction: column;
          border-radius: 16px;
          background: #FFFFFF;
        }
        .sol-bo-list li {
          position: relative;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 20px 64px 20px 24px;
          border-bottom: 1px solid #EEF1F5;
        }
        .sol-bo-list li:last-child { border-bottom: 0; }
        .sol-bo-num {
          position: absolute;
          top: 24px;
          right: 12px;
          font-size: 16px;
          color: var(--primary);
        }
        .sol-bo-list h3 {
          margin: 0 0 8px;
          font-size: 18px;
          line-height: 26px;
          font-weight: 500;
          color: var(--heading);
        }
        .sol-bo-list p {
          margin: 0;
          font-size: 13px;
          line-height: 20px;
          color: #475569;
        }

        /* ---- Intelligence architecture flow ---- */
        .sol-flow { padding: 96px 0 120px; background: #FFFFFF; }
        .sol-flow-head { text-align: center; }
        .sol-flow-head .section-pill { margin: 0 auto 36px; }
        .solution-detail .sol-flow h2 {
          max-width: none;
          margin: 0;
          font-size: 48px;
          line-height: 60px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .sol-flow-title-line,
        .sol-flow h2 .blue-accent { display: block; }
        .sol-flow h2.is-accent-first .sol-flow-title-line { color: var(--primary); }
        .sol-flow h2.is-accent-first .blue-accent { color: var(--heading); }
        .sol-flow-lead {
          max-width: 760px;
          margin: 18px auto 0;
          font-size: 16px;
          line-height: 24px;
          color: #475569;
        }
        .sol-flow-diagram {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 72px;
          padding-top: 40px;
        }
        .sol-flow-col {
          flex: none;
          display: flex;
          flex-direction: column;
          justify-content: center;
          height: 232px;
        }
        /* Label sits just above its card without shifting the card off the
           shared centre line the connectors are drawn to. */
        .sol-flow-label {
          height: 16px;
          margin: -28px 0 12px;
          font-size: 12px;
          line-height: 16px;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          white-space: nowrap;
          color: var(--primary);
        }
        .sol-flow-sources { width: 172px; }
        .sol-flow-sources ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .sol-flow-sources li {
          display: flex;
          align-items: center;
          height: 40px;
          padding: 0 10px;
          box-sizing: border-box;
          border: 1px solid #E2E8F0;
          border-radius: 6px;
          background: #FFFFFF;
          font-size: 13px;
          white-space: nowrap;
          color: var(--heading);
        }
        .sol-flow-link {
          flex: none;
          height: 232px;
          overflow: visible;
        }
        .sol-flow-link.w46 { width: 46px; }
        .sol-flow-link.w40 { width: 40px; }
        .sol-flow-link path {
          fill: none;
          stroke: var(--primary);
          stroke-width: 1.5;
          stroke-dasharray: 5 4;
          animation: solFlowDash 1.4s linear infinite;
        }
        @keyframes solFlowDash { to { stroke-dashoffset: -18; } }
        .sol-flow-card { border-radius: 16px; box-sizing: border-box; }
        .sol-flow-integration {
          width: 225px;
          height: 96px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: #EEF0F4;
          text-align: center;
        }
        .sol-flow-integration strong { font-size: 14px; font-weight: 400; color: var(--heading); }
        .sol-flow-integration span { font-size: 11px; color: #94A3B8; }
        .sol-flow-analytics {
          width: 260px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          padding: 16px;
          border-radius: 12px;
          background: var(--primary);
          box-shadow: 0 18px 40px rgba(52, 136, 255, 0.25);
        }
        .sol-flow-analytics span {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 36px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.18);
          color: #FFFFFF;
          font-size: 13px;
        }
        .sol-flow-dashboards { width: 192px; display: flex; flex-direction: column; gap: 24px; }
        .sol-flow-dash {
          height: 96px;
          padding: 14px 16px;
          border-radius: 14px;
          background: #EEF0F4;
        }
        .sol-flow-dash > span { display: block; font-size: 13px; color: var(--heading); }
        .sol-flow-dash svg { display: block; width: 100%; height: 40px; margin-top: 8px; }
        .sol-flow-dash .axis { fill: none; stroke: #94A3B8; stroke-width: 1; }
        .sol-flow-dash .line { fill: none; stroke: var(--primary); stroke-width: 1.4; stroke-linejoin: round; }
        .sol-flow-bars {
          display: flex;
          align-items: flex-end;
          gap: 4px;
          height: 34px;
          margin-top: 12px;
        }
        .sol-flow-bars i { flex: 1; background: #9EC5FF; }
        .sol-flow-bars i.is-strong { background: var(--primary); }
        .sol-flow-decisions {
          width: 180px;
          height: 132px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: #D6E6FF;
          font-size: 14px;
          color: var(--heading);
        }
        @media (prefers-reduced-motion: reduce) {
          .sol-flow-link path { animation: none; }
        }
        @media (max-width: 1240px) {
          .sol-flow-diagram {
            overflow-x: auto;
            justify-content: flex-start;
            padding-bottom: 12px;
          }
        }
        @media (max-width: 900px) {
          .sol-flow-diagram {
            flex-direction: column;
            align-items: stretch;
            gap: 20px;
            overflow: visible;
            margin-top: 48px;
            padding-top: 0;
          }
          .sol-flow-link { display: none; }
          .sol-flow-col { height: auto; width: auto; }
          .sol-flow-label { margin: 0 0 10px; height: auto; }
          .sol-flow-sources ul { flex-direction: row; flex-wrap: wrap; }
          .sol-flow-integration,
          .sol-flow-analytics,
          .sol-flow-dashboards,
          .sol-flow-decisions { width: 100%; }
          .sol-flow-dashboards { flex-direction: row; }
          .sol-flow-dashboards > * { flex: 1; }
          .solution-detail .sol-flow h2 { font-size: 34px; line-height: 42px; }
        }

        /* ---- Engineering workflow (stage cards + feedback loop) ---- */
        .sol-pipe { padding: 96px 0 96px; background: #FFFFFF; }
        .sol-pipe-head { text-align: center; }
        .sol-pipe-head .section-pill { margin: 0 auto 36px; }
        .solution-detail .sol-pipe h2 {
          max-width: none;
          margin: 0;
          font-size: 48px;
          line-height: 60px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .sol-pipe h2 .blue-accent,
        .sol-pipe-title-after { display: block; }
        .sol-pipe-title-after { color: var(--heading); }
        .sol-pipe-lead {
          max-width: 760px;
          margin: 18px auto 0;
          font-size: 16px;
          line-height: 24px;
          color: #475569;
        }
        .sol-pipe-flow { position: relative; margin-top: 92px; padding-bottom: 72px; }
        .sol-pipe-stages {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: 1fr 1fr 1.15fr 1fr 1fr;
          align-items: center;
          gap: 34px;
          position: relative;
          z-index: 1;
        }
        .sol-pipe-stage {
          display: flex;
          flex-direction: column;
          padding: 12px;
          border: 1px solid #E8ECF2;
          border-radius: 12px;
          background: #FFFFFF;
          transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
        }
        .sol-pipe-stage:hover {
          border-color: #BFD6FF;
          box-shadow: 0 12px 30px rgba(15, 23, 42, 0.06);
          transform: translateY(-3px);
        }
        .sol-pipe-stage-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 26px;
          font-size: 12px;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          color: var(--primary);
        }
        .sol-pipe-stage-top i { width: 8px; height: 8px; border-radius: 50%; background: var(--primary); }
        .sol-pipe-stage h3 {
          margin: 0 0 6px;
          font-size: 14px;
          line-height: 20px;
          font-weight: 600;
          color: var(--heading);
        }
        .sol-pipe-stage p {
          margin: 0 0 16px;
          font-size: 12px;
          line-height: 18px;
          color: #64748B;
        }
        .sol-pipe-tags { display: flex; gap: 8px; margin-top: auto; }
        .sol-pipe-tags span {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 38px;
          padding: 0 8px;
          border-radius: 6px;
          background: #EEF0F4;
          font-size: 12px;
          color: var(--heading);
          white-space: nowrap;
        }
        .sol-pipe-stage.is-highlight {
          min-height: 236px;
          border-color: var(--primary);
          background: #EAF2FF;
          text-align: center;
        }
        .sol-pipe-stage.is-highlight .sol-pipe-stage-top { margin-bottom: 18px; text-align: left; }
        .sol-pipe-stage.is-highlight h3 { margin-bottom: 14px; }
        .sol-pipe-stage.is-highlight p { margin-bottom: 24px; padding: 0 12px; }
        .sol-pipe-stage.is-highlight .sol-pipe-tags span { flex: none; background: #FFFFFF; padding: 0 10px; }
        .sol-pipe-stage.is-highlight .sol-pipe-tags { justify-content: center; }
        /* Feedback loop: a bracket from under stage 1 to under stage 5. */
        .sol-pipe-loop {
          position: absolute;
          left: 9%;
          right: 9%;
          bottom: 30px;
          height: 72px;
          border: 1px solid var(--primary);
          border-top: 0;
          border-radius: 0 0 24px 24px;
        }
        .sol-pipe-loop span {
          position: absolute;
          left: 50%;
          bottom: -9px;
          transform: translateX(-50%);
          padding: 0 12px;
          background: #FFFFFF;
          font-size: 12px;
          line-height: 18px;
          color: var(--primary);
          white-space: nowrap;
        }
        @media (max-width: 1100px) {
          .sol-pipe-stages { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
          .sol-pipe-loop { display: none; }
          .sol-pipe-flow { padding-bottom: 0; }
        }
        @media (max-width: 700px) {
          .sol-pipe-stages { grid-template-columns: 1fr; }
          .solution-detail .sol-pipe h2 { font-size: 34px; line-height: 42px; }
        }

        /* ---- Leadership framework (pyramid) ---- */
        .sol-fw { padding: 96px 0 104px; background: #FFFFFF; }
        .sol-fw-head { text-align: center; }
        .sol-fw-head .section-pill { margin: 0 auto 36px; }
        .solution-detail .sol-fw h2 {
          max-width: none;
          margin: 0;
          font-size: 48px;
          line-height: 60px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .sol-fw h2 .blue-accent,
        .sol-fw-title-after { display: block; }
        .sol-fw-title-after { color: var(--heading); }
        .sol-fw-lead { margin: 18px auto 0; max-width: 720px; font-size: 16px; line-height: 24px; color: #475569; }
        .sol-fw-stage {
          position: relative;
          list-style: none;
          width: 970px;
          margin: 88px auto 0;
          padding: 0;
          transform: translateX(-5px);
        }
        .sol-fw-row { position: absolute; left: 0; width: 970px; }
        .sol-fw-bar {
          position: absolute;
          top: 0;
          bottom: 0;
          border-radius: 0 45px 45px 0;
          background: linear-gradient(90deg, #F8F9FB 0%, #EEF1F6 100%);
          transition: background-color .3s ease, box-shadow .3s ease;
        }
        .sol-fw-step { position: absolute; top: 0; left: 0; overflow: visible; }
        .sol-fw-step polygon { transition: filter .3s ease; }
        .sol-fw-num { fill: #FFFFFF; font-size: 18px; font-weight: 700; font-family: inherit; }
        .sol-fw-copy {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
        }
        .sol-fw-copy h3 { margin: 0 0 6px; font-size: 15px; line-height: 22px; font-weight: 600; color: #0F1E3D; }
        .sol-fw-copy h3, .sol-fw-copy p { white-space: nowrap; }
        .sol-fw-copy p { margin: 0; font-size: 13px; line-height: 19px; color: #475569; }
        .sol-fw-mobile-num { display: none; }
        .sol-fw-icon {
          position: absolute;
          top: 12px;
          width: 66px;
          height: 66px;
          border-radius: 50%;
          background: #D6E6FF;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform .3s cubic-bezier(0.22, 1, 0.36, 1), background-color .3s ease, color .3s ease;
        }
        .sol-fw-icon img { display: block; width: 36px; height: 36px; transition: filter .3s ease; }
        .sol-fw-row:hover .sol-fw-icon { transform: scale(1.08); background: var(--primary); color: #FFFFFF; }
        .sol-fw-row:hover .sol-fw-icon img { filter: brightness(0) invert(1); }
        .sol-fw-row:hover .sol-fw-step polygon { filter: brightness(1.04) saturate(1.1); }
        .sol-fw-row:hover .sol-fw-bar { box-shadow: 0 10px 24px -18px rgba(15, 30, 61, .35); }

        @media (max-width: 1060px) {
          .sol-fw-stage { width: auto; height: auto !important; margin-top: 56px; transform: none; display: grid; gap: 12px; }
          .sol-fw-row { position: relative; top: auto !important; width: auto; height: auto !important; display: flex; align-items: center; gap: 16px; padding: 18px 20px; border-radius: 16px; background: #F4F6FA; }
          .sol-fw-bar, .sol-fw-step { display: none; }
          .sol-fw-copy { position: static; transform: none; width: auto !important; flex: 1; }
          .sol-fw-copy h3, .sol-fw-copy p { white-space: normal; }
          .sol-fw-mobile-num { display: block; margin-bottom: 4px; color: var(--primary); font-style: italic; font-size: 14px; }
          .sol-fw-icon { position: static; width: 56px; height: 56px; flex-shrink: 0; order: -1; }
          .solution-detail .sol-fw h2 { font-size: 34px; line-height: 42px; }
        }

        /* ---- Business use cases (tabs) ---- */
        .sol-uct { padding: 96px 0 96px; background: #FFFFFF; }
        .sol-uct.is-scroll-driven .sol-uct-sticky { position: sticky; }
        .sol-uct-head { max-width: 640px; }
        .sol-uct-head .section-pill { margin-bottom: 36px; }
        .solution-detail .sol-uct h2 {
          max-width: none;
          margin: 0 0 22px;
          font-size: 52px;
          line-height: 60px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--heading);
        }
        .sol-uct-title-line, .sol-uct h2 .blue-accent { display: block; }
        .sol-uct-lead { margin: 0; font-size: 16px; line-height: 24px; color: #475569; }
        .sol-uct-body {
          display: grid;
          grid-template-columns: 480px minmax(0, 1fr);
          gap: 20px;
          margin-top: 40px;
          align-items: start;
        }
        .sol-uct-tabs { display: flex; flex-direction: column; gap: 12px; }
        .sol-uct-tab {
          display: flex;
          align-items: center;
          gap: 16px;
          height: 68px;
          padding: 0 26px;
          border: none;
          border-radius: 14px;
          background: transparent;
          color: var(--heading);
          font: inherit;
          font-size: 16px;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: background-color .3s ease, color .3s ease;
        }
        .sol-uct-tab .num { color: var(--primary); font-style: italic; font-size: 20px; font-weight: 500; min-width: 24px; transition: color .3s ease; }
        .sol-uct-tab:hover { background: #F3F6FB; }
        .sol-uct-tab.is-active { background: var(--primary); color: #FFFFFF; }
        .sol-uct-tab.is-active .num { color: #FFFFFF; }
        .sol-uct-tab:focus-visible { outline: 2px solid #9EC5FF; outline-offset: 2px; }
        .sol-uct-panel { min-height: 308px; padding: 24px 24px 32px; border-radius: 16px; background: #F7F8FA; }
        .sol-uct-panel-inner { animation: solUctIn .45s cubic-bezier(0.22, 1, 0.36, 1); }
        @keyframes solUctIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .sol-uct-panel .num { display: block; color: var(--primary); font-style: italic; font-size: 20px; line-height: 24px; }
        .sol-uct-panel h3 { margin: 4px 0 18px; font-size: 24px; line-height: 32px; font-weight: 500; color: var(--heading); }
        .sol-uct-rule { height: 1px; background: #DCE1E8; margin-bottom: 24px; }
        .sol-uct-help { margin-bottom: 18px; font-size: 14px; font-weight: 600; color: var(--primary); }
        .sol-uct-panel ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
        .sol-uct-panel li { display: flex; align-items: center; gap: 10px; font-size: 15px; line-height: 20px; color: var(--heading); }
        .sol-uct-panel li svg { color: #22A447; flex-shrink: 0; }
        @media (prefers-reduced-motion: reduce) { .sol-uct-panel-inner { animation: none; } }
        @media (max-width: 1000px) {
          .sol-uct-body { grid-template-columns: 1fr; }
          .solution-detail .sol-uct h2 { font-size: 36px; line-height: 44px; }
        }

        /* ---- Business use cases ---- */
        .sol-uc { padding: 96px 0 72px; background: #FFFFFF; }
        .sol-uc-head { max-width: 640px; }
        .sol-uc-head .section-pill { margin-bottom: 36px; }
        .solution-detail .sol-uc h2 {
          max-width: none;
          margin: 0 0 22px;
          font-size: 52px;
          line-height: 60px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .sol-uc-title-line,
        .sol-uc h2 .blue-accent { display: block; }
        .sol-uc .sol-lead {
          max-width: 620px;
          margin: 0;
          font-size: 16px;
          line-height: 24px;
          color: #475569;
        }
        .sol-uc-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          margin-top: 36px;
        }
        .sol-uc-card {
          padding: 24px 24px 26px;
          border-radius: 16px;
          background: #F8FAFC;
          transition: background-color 0.25s ease, transform 0.25s ease;
        }
        .sol-uc-card:hover { background: #EFF4FC; transform: translateY(-3px); }
        .sol-uc-icon { display: block; width: 32px; height: 32px; color: var(--primary); }
        .sol-uc-card h3 {
          margin: 16px 0 12px;
          font-size: 17px;
          line-height: 20px;
          font-weight: 500;
          color: var(--heading);
        }
        .sol-uc-card p {
          margin: 0;
          font-size: 13px;
          line-height: 18px;
          color: #475569;
        }
        .solution-detail .sol-uc h2.is-inline { max-width: 760px; }
        .sol-uc h2.is-inline .blue-accent { display: inline; }
        .sol-uc.is-large .sol-uc-head .section-pill { margin-bottom: 36px; }
        .sol-uc.is-large .sol-uc-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 60px 20px;
          margin-top: 60px;
        }
        .sol-uc.is-large .sol-uc-card {
          display: flex;
          flex-direction: column;
          min-height: 310px;
          padding: 36px;
          border-radius: 32px;
          background: #EFF1F5;
        }
        .sol-uc.is-large .sol-uc-icon { width: 80px; height: 80px; }
        .sol-uc.is-large .sol-uc-card h3 {
          margin: auto 0 10px;
          font-size: 24px;
          line-height: 32px;
        }
        .sol-uc.is-large .sol-uc-card p {
          font-size: 16px;
          line-height: 20px;
        }
        @media (max-width: 990px) {
          .sol-bo-panel { grid-template-columns: 1fr; }
          .sol-bo-media { min-height: 300px; }
          .sol-uc-grid,
          .sol-uc.is-large .sol-uc-grid { grid-template-columns: 1fr 1fr; gap: 20px; }
          .solution-detail .sol-bo h2,
          .solution-detail .sol-uc h2 { font-size: 36px; line-height: 44px; }
        }
        @media (max-width: 600px) {
          .sol-uc-grid,
          .sol-uc.is-large .sol-uc-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 900px) {
          .sol-cap-panel {
            padding: 0 20px;
            border-radius: 28px;
          }
          .sol-cap-row {
            height: auto;
            min-height: 88px;
            padding: 28px 0;
          }
          .sol-cap-row strong,
          .sol-cap-row .sol-cap-name {
            white-space: normal;
          }
          .sol-cap-row.is-interactive {
            grid-template-columns: 32px minmax(0, 1fr) 40px;
            column-gap: 16px;
            row-gap: 0;
            min-height: 88px;
            padding: 28px 0;
          }
          .sol-cap-row.is-interactive .num {
            padding-left: 0;
          }
          .sol-cap-arrow {
            width: 40px;
            height: 40px;
          }
          .sol-cap-row.is-interactive .sol-cap-name {
            font-size: clamp(22px, 5.5vw, 28px);
            line-height: 1.25;
          }
          .solution-detail .sol-cap-intro h2 {
            font-size: 36px;
            line-height: 44px;
          }
          .sol-cap-desc {
            grid-column: 2 / 3;
            justify-self: start;
            max-width: none;
            max-height: 0;
            overflow: hidden;
            transform: translateY(8px);
          }
          .sol-cap-row.is-interactive.is-active .sol-cap-desc,
          .sol-cap-row.is-interactive:focus-visible .sol-cap-desc {
            max-height: 96px;
            margin-top: 8px;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sol-cap-row.is-interactive .sol-cap-name,
          .sol-cap-desc,
          .sol-cap-arrow {
            transition: none !important;
          }
        }

        .sol-showcase {
          padding-top: clamp(72px, 8vw, 112px);
          padding-bottom: clamp(56px, 6vw, 88px);
        }
        .sol-showcase > .container {
          max-width: 1440px;
          padding-left: 32px;
          padding-right: 32px;
        }
        .sol-arch-scene {
          position: relative;
          width: 100%;
          overflow: visible;
        }
        .sol-arch-pin {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-top: 12px;
          padding-bottom: 32px;
          background: #ffffff;
          overflow: visible;
        }
        .solution-detail .sol-showcase-pill {
          display: flex;
          width: fit-content;
          margin: 0 auto 20px;
        }
        .solution-detail .sol-showcase-title {
          margin: 0 auto clamp(36px, 4vw, 56px);
          max-width: 860px;
          text-align: center;
          font-size: clamp(36px, 3.4vw, 52px);
          line-height: 1.2;
          font-weight: 600;
          letter-spacing: -0.5px;
          color: var(--heading);
          font-family: 'Poppins', sans-serif;
        }
        .sol-showcase-title-line {
          display: block;
          color: var(--heading);
        }
        .sol-showcase-title-your {
          color: var(--heading);
        }
        .sol-showcase-title-accent,
        .sol-showcase-title .blue-accent {
          color: #3488FF;
        }
        .sol-architecture-header {
          margin-bottom: clamp(40px, 5vw, 64px);
          max-width: 820px;
        }
        .sol-architecture-header .section-pill {
          margin: 0 0 20px;
        }
        .sol-arch-title-line {
          display: block;
          color: var(--heading);
        }
        .sol-architecture-header .blue-accent {
          display: block;
          color: #3488FF;
        }
        .sol-architecture-header .sol-lead {
          margin-top: 16px;
          max-width: 680px;
        }
        /* Diagram variant: centred header + the supplied architecture SVG. */
        .sol-architecture.has-diagram .sol-architecture-header {
          max-width: 800px;
          margin: 0 auto 64px;
          text-align: center;
        }
        .sol-architecture.has-diagram .section-pill {
          margin: 0 auto 32px;
        }
        .sol-architecture.has-diagram h2 {
          max-width: 756px;
          margin: 0 auto;
          font-size: 46px;
          line-height: 58px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .sol-architecture.has-diagram .sol-arch-title-line,
        .sol-architecture.has-diagram .sol-architecture-header .blue-accent {
          display: inline;
        }
        .sol-architecture.has-diagram .sol-arch-title-line::after {
          content: ' ';
        }
        .sol-arch-figure {
          max-width: 1222px;
          margin: 0 auto;
        }
        .sol-arch-figure img,
        .sol-arch-figure svg {
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
        }
        /* Animated diagram: cards lift on hover once the intro has played. */
        .sol-arch-figure .arch-card {
          transform-box: fill-box;
          transform-origin: 50% 50%;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sol-arch-figure.is-ready .arch-card:hover {
          transform: translateY(-6px);
        }
        @media (prefers-reduced-motion: reduce) {
          .sol-arch-figure .arch-card { transition: none; }
          .sol-arch-figure.is-ready .arch-card:hover { transform: none; }
        }
        /* v2 layout: left-aligned header (accent first) above the
           layered-stack diagram, per the reference. */
        .solution-detail.is-v2 .sol-architecture.has-diagram .sol-architecture-header {
          max-width: 760px;
          margin: 0 0 56px;
          text-align: left;
        }
        .solution-detail.is-v2 .sol-architecture.has-diagram .section-pill {
          margin: 0 0 32px;
        }
        .solution-detail.is-v2 .sol-architecture.has-diagram h2 {
          max-width: 780px;
          margin: 0;
          font-size: 50px;
          line-height: 60px;
        }
        .solution-detail.is-v2 .sol-architecture.has-diagram .sol-arch-title-line {
          color: #3488FF;
        }
        .solution-detail.is-v2 .sol-architecture.has-diagram .sol-architecture-header .blue-accent {
          color: var(--heading);
        }
        .solution-detail.is-v2 .sol-architecture.has-diagram .sol-lead {
          max-width: 740px;
          margin-left: 0;
        }
        .solution-detail.is-v2 .sol-arch-figure {
          max-width: 1072px;
        }

        /* Wide screens show the diagram; narrow screens fall back to the
           layer cards, since the diagram's labels get too small to read. */
        .sol-architecture.has-diagram .sol-layers {
          display: none;
        }
        @media (max-width: 760px) {
          .sol-architecture.has-diagram .sol-arch-figure {
            display: none;
          }
          .sol-architecture.has-diagram .sol-layers {
            display: grid;
          }
        }
        @media (max-width: 900px) {
          .sol-architecture.has-diagram h2 {
            font-size: 32px;
            line-height: 40px;
          }
        }
        .sol-arch-diagram {
          display: grid;
          grid-template-columns: minmax(180px, 1fr) minmax(240px, 380px) minmax(180px, 1fr);
          align-items: center;
          column-gap: clamp(12px, 2vw, 28px);
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          min-height: clamp(380px, 44vw, 520px);
          overflow: visible;
        }
        .sol-arch-side {
          position: relative;
          /* Match stack-frame height: width clamp × aspect-ratio 370/480 */
          height: calc(clamp(240px, 28vw, 360px) * 480 / 370);
          padding: 0;
          align-self: center;
        }
        .sol-arch-left {
          justify-items: end;
        }
        .sol-arch-right {
          justify-items: start;
        }
        .sol-arch-callout {
          position: absolute;
          display: inline-flex;
          align-items: center;
          gap: clamp(10px, 1.2vw, 16px);
          max-width: 260px;
          translate: 0 -50%;
          will-change: opacity;
        }
        .sol-arch-callout-left {
          right: 0;
          flex-direction: row;
          text-align: right;
        }
        .sol-arch-callout-right {
          left: 0;
          flex-direction: row;
          text-align: left;
        }
        .sol-arch-callout-copy {
          display: flex;
          flex-direction: column;
          gap: 4px;
          max-width: 240px;
        }
        .sol-arch-callout-left .sol-arch-callout-copy {
          align-items: flex-end;
        }
        .sol-arch-callout-right .sol-arch-callout-copy {
          align-items: flex-start;
        }
        .sol-arch-callout-title,
        .sol-arch-callout-copy strong {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(16px, 1.2vw, 18px);
          line-height: 1.35;
          font-weight: 600;
          color: #3488FF;
          white-space: nowrap;
        }
        .sol-arch-callout-body,
        .sol-arch-callout-copy em {
          display: flex;
          flex-direction: column;
          font-style: normal;
          font-family: 'Poppins', sans-serif;
          font-size: clamp(13px, 1vw, 14px);
          line-height: 1.45;
          color: #64748B;
          max-width: 240px;
        }
        .sol-arch-callout-line {
          display: block;
          white-space: nowrap;
        }
        .sol-arch-callout-connector {
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
          min-width: clamp(48px, 6vw, 88px);
        }
        .sol-arch-line {
          display: block;
          flex: 1 1 auto;
          height: 0;
          border-top: 1.5px dotted rgba(148, 163, 184, 0.95);
          min-width: clamp(36px, 4vw, 64px);
          transform-origin: center;
        }
        .sol-arch-node {
          position: relative;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: rgba(52, 136, 255, 0.18);
          flex-shrink: 0;
        }
        .sol-arch-node::after {
          content: '';
          position: absolute;
          inset: 3px;
          border-radius: 50%;
          background: #3488FF;
        }
        .sol-arch-stack {
          display: flex;
          align-items: center;
          justify-content: center;
          height: calc(clamp(240px, 28vw, 360px) * 480 / 370);
          min-height: 0;
          overflow: visible;
        }
        .sol-arch-stack-frame {
          position: relative;
          width: clamp(240px, 28vw, 360px);
          aspect-ratio: 370 / 480;
          overflow: visible;
        }
        .sol-arch-stack-frame svg {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }
        .sol-arch-stack-frame .arch-layer {
          /* GSAP drives SVG group transforms for physical rise */
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .sol-arch-stack-frame .arch-layer {
            opacity: 1 !important;
            transform: none !important;
          }
          .sol-arch-callout {
            opacity: 1 !important;
          }
        }

        .sol-cases {
          padding-top: 80px;
          padding-bottom: 80px;
        }
        .sol-cases-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
          margin-bottom: 40px;
        }
        .sol-cases-heading {
          max-width: 657px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }
        .sol-cases-title {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          font-size: 40px;
          font-weight: 600;
          line-height: 50px;
          color: #0F172A;
        }
        .sol-cases-title .blue-accent {
          color: #3488FF;
        }
        .sol-cases-lead {
          margin: 0;
          max-width: 657px;
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          line-height: 26px;
          color: #475569;
        }
        .sol-cases-header-action {
          flex-shrink: 0;
          display: flex;
          align-items: flex-end;
        }
        .sol-cases-shell {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          background: #EEF0F4;
          border: 1px solid #E2E8F0;
          border-radius: 32px;
          padding: 20px;
          box-sizing: border-box;
        }
        .sol-cases-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .sol-case-row {
          background: #FFFFFF;
          border-radius: 24px;
          border: 1px solid #E2E8F0;
          overflow: hidden;
          box-sizing: border-box;
        }
        .sol-case-row-featured,
        .sol-case-row-mirrored {
          display: flex;
          align-items: stretch;
          height: 500px;
          gap: 20px;
        }
        .sol-case-row-featured {
          padding: 20px 20px 20px 24px;
        }
        .sol-case-row-mirrored {
          padding: 20px 24px 20px 20px;
        }
        .sol-case-content {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          align-self: stretch;
        }
        .sol-case-media-panel {
          width: 550px;
          height: 460px;
          background: #EEF0F4;
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          align-self: center;
          padding: 24px;
          box-sizing: border-box;
        }
        .sol-case-media-panel img {
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          object-fit: contain;
          border-radius: 12px;
          display: block;
        }
        .sol-case-top-meta {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 12px;
        }
        .sol-case-top-meta .client-logo-blue {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #3488FF;
          letter-spacing: 0.5px;
        }
        .sol-case-top-meta .client-logo-dark {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #0F172A;
          letter-spacing: 0.5px;
        }
        .sol-case-category {
          font-family: 'Poppins', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #64748B;
          text-align: right;
        }
        .sol-case-content h3,
        .sol-case-vertical-body h3 {
          margin: 0 0 12px;
          font-family: 'Poppins', sans-serif;
          font-size: 24px;
          font-weight: 600;
          line-height: 34px;
          color: #0F172A;
        }
        .sol-case-content p {
          margin: 0 0 16px;
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          line-height: 26px;
          color: #475569;
        }
        .sol-case-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 0;
        }
        .sol-case-tags span {
          background: #EAF2FF;
          color: #3488FF;
          border-radius: 9999px;
          padding: 6px 14px;
          font-family: 'Poppins', sans-serif;
          font-size: 11px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .sol-case-btn-wrap {
          margin-top: auto;
          padding-top: 24px;
        }
        .sol-case-btn {
          width: auto;
          min-width: 220px;
        }
        .sol-cases-half-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .sol-case-vertical {
          display: flex;
          flex-direction: column;
          height: 640px;
          padding: 20px;
          align-items: stretch;
        }
        .sol-case-media-top {
          width: 100%;
          height: 236px;
          align-self: stretch;
        }
        .sol-case-vertical-body {
          padding-top: 24px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          flex: 1;
          min-height: 0;
        }
        .sol-case-placeholder {
          width: 100%;
          height: 100%;
          min-height: 180px;
          display: grid;
          place-items: center;
          color: #64748B;
          font-weight: 600;
        }

        .sol-architecture h2 {
          max-width: 900px;
        }
        .sol-layers {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: clamp(14px, 1.6vw, 20px);
          margin-top: 0;
          padding: 0;
          background: none;
          border-radius: 0;
          align-items: stretch;
        }
        .sol-layer-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          height: 100%;
          min-height: 100%;
          padding: clamp(28px, 2.2vw, 32px);
          background: #F4F6FA;
          border: 1px solid #E6EAF1;
          border-radius: 20px;
          box-sizing: border-box;
        }
        .sol-layer-icon {
          width: 38px;
          height: 38px;
          object-fit: contain;
          display: block;
          margin-bottom: 18px;
          color: #3488FF;
        }
        .sol-layer-card h3 {
          margin: 0 0 14px;
          font-family: 'Poppins', sans-serif;
          font-size: 20px;
          line-height: 1.3;
          font-weight: 600;
          color: #0F172A;
        }
        .sol-layer-card ul {
          margin: 0;
          padding-left: 18px;
          list-style: disc;
          font-family: 'Poppins', sans-serif;
          font-size: 15px;
          line-height: 1.55;
          color: #475569;
        }
        .sol-layer-card li + li {
          margin-top: 6px;
        }

        @media (max-width: 1100px) {
          .sol-method-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .sol-method-card:nth-child(3n) {
            border-right: none;
          }
          .sol-method-card:nth-child(n + 4) {
            border-top: 1px solid #E2E8F0;
          }
          .sol-methodology > .container {
            padding-left: 24px;
            padding-right: 24px;
          }
          .sol-methodology-header h2 {
            font-size: 40px;
            line-height: 50px;
          }
          .sol-methodology-header .sol-lead {
            font-size: 16px;
            line-height: 26px;
          }
          .sol-method-card {
            min-height: 200px;
            padding: 20px 18px 22px;
          }
          .sol-layers {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .sol-pain > .container {
            padding-left: 24px;
            padding-right: 24px;
          }
          .sol-pain-grid {
            grid-template-columns: 1fr 1fr;
          }
          .sol-highlight-card {
            grid-column: 1 / -1;
            min-height: 280px;
          }
          .solution-detail .sol-pain-title {
            font-size: 40px;
            line-height: 50px;
          }
          .sol-cases-header {
            flex-direction: column;
            align-items: flex-start;
          }
          .sol-case-row-featured,
          .sol-case-row-mirrored {
            height: auto;
            flex-direction: column;
            padding: 24px;
          }
          .sol-case-row-mirrored {
            flex-direction: column-reverse;
          }
          .sol-case-media-panel,
          .sol-case-media-top {
            width: 100%;
            height: 300px;
          }
          .sol-cases-half-grid {
            grid-template-columns: 1fr;
          }
          .sol-case-vertical {
            height: auto;
          }
          .sol-arch-diagram {
            grid-template-columns: minmax(140px, 1fr) minmax(200px, 280px) minmax(140px, 1fr);
            column-gap: 10px;
            min-height: 360px;
          }
          .sol-arch-side,
          .sol-arch-stack {
            height: calc(240px * 480 / 370);
            min-height: 0;
          }
          .sol-arch-stack-frame {
            width: 240px;
          }
          .sol-arch-callout {
            max-width: 220px;
          }
          .sol-arch-callout-copy,
          .sol-arch-callout-body {
            max-width: 200px;
          }
        }

        @media (max-width: 980px) {
          .sol-hero {
            min-height: 640px;
            padding: 148px 0 100px;
          }
          .sol-hero h1 {
            font-size: 44px;
            line-height: 54px;
          }
          .sol-hero-line,
          .sol-hero .accent-italic {
            white-space: normal;
          }
          .sol-hero p {
            font-size: 16px;
            line-height: 26px;
          }
          .sol-hero-actions .figma-btn-master.size-hero {
            height: 72px;
            min-width: 220px;
          }
          .solution-detail h2 { font-size: 30px; line-height: 38px; }
          .sol-problem-shell,
          .sol-pain-grid {
            grid-template-columns: 1fr;
          }
          .sol-pain > .container {
            padding-left: 24px;
            padding-right: 24px;
          }
          .solution-detail .sol-pain-title {
            font-size: 34px;
            line-height: 44px;
          }
          .sol-pain-heading .sol-lead {
            font-size: 16px;
            line-height: 26px;
          }
          .sol-problem-shell {
            gap: 20px;
            padding: 20px;
          }
          .sol-problem-media {
            min-height: 360px;
            aspect-ratio: 16 / 11;
            height: auto;
          }
          .sol-problem-panel {
            padding: 22px 20px;
          }
          .sol-problem-heading h2 {
            font-size: 34px;
            line-height: 44px;
          }
          .sol-highlight-card {
            grid-column: auto;
            grid-row: auto;
            min-height: 240px;
          }
          .sol-challenges h2,
          .sol-process h2,
          .sol-outcomes h2 {
            font-size: 36px;
            line-height: 44px;
          }
          .solution-detail.is-v2 .sol-approach h2,
          .solution-detail.is-v2 .sol-why h2 {
            font-size: 36px;
            line-height: 44px;
          }
          .sol-challenge-grid {
            grid-template-columns: 1fr;
          }
          .sol-challenge-card {
            min-height: 0;
          }
          .sol-challenge-card + .sol-challenge-card {
            border-left: none;
            border-top: 1.5px solid #EEF1F5;
          }
          .sol-challenge-card h3 {
            padding-top: 20px;
          }
          .sol-why-grid,
          .sol-approach-cards,
          .sol-process-grid,
          .sol-method-grid {
            grid-template-columns: 1fr;
          }
          .sol-approach.has-cards h2 {
            font-size: 36px;
            line-height: 44px;
          }
          .sol-approach.has-cards .sol-approach-cards {
            grid-template-columns: 1fr;
            margin-top: 36px;
          }
          .sol-approach.has-cards .sol-approach-cards article {
            min-height: 0;
            padding: 28px;
            border-radius: 28px;
          }
          .sol-approach-icon {
            width: 60px;
            height: 60px;
          }
          .sol-layers {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
          }
          .sol-cases-title {
            font-size: 32px;
            line-height: 42px;
          }
          .sol-cap-panel { padding: 0 20px; }
          .solution-detail .sol-cap-intro h2 {
            font-size: 34px;
            line-height: 1.2;
          }
          .solution-detail .sol-showcase-title {
            font-size: 36px;
            line-height: 1.22;
          }
        }

        @media (max-width: 720px) {
          .sol-arch-scene {
            min-height: 0;
          }
          .sol-arch-pin {
            min-height: 0;
            padding-top: 0;
            padding-bottom: 0;
          }
          .sol-arch-diagram {
            grid-template-columns: 1fr;
            gap: 28px;
            min-height: 0;
          }
          .sol-arch-stack {
            order: -1;
            min-height: 0;
          }
          .sol-arch-stack-frame {
            width: min(280px, 70vw);
            margin: 0 auto;
          }
          .sol-arch-side {
            display: flex;
            flex-direction: column;
            height: auto;
            gap: 22px;
            padding: 0;
            align-items: center;
            justify-items: center;
          }
          .sol-arch-callout {
            position: relative;
            top: auto !important;
            translate: none;
            max-width: 320px;
            justify-content: center;
          }
          .sol-arch-callout-left,
          .sol-arch-callout-right {
            left: auto;
            right: auto;
            text-align: center;
          }
          .sol-arch-callout-left .sol-arch-callout-copy,
          .sol-arch-callout-right .sol-arch-callout-copy {
            align-items: center;
            max-width: 280px;
          }
          .sol-arch-callout-connector {
            display: none;
          }
          .solution-detail .sol-showcase-title {
            font-size: 30px;
            line-height: 1.25;
          }
        }

        @media (max-width: 640px) {
          .sol-hero {
            min-height: 0;
            padding: 132px 16px 88px;
          }
          .sol-problem-shell {
            border-radius: 24px;
            padding: 14px;
          }
          .sol-problem-media,
          .sol-problem-panel {
            border-radius: 20px;
          }
          .sol-problem-list li {
            gap: 16px;
            padding: 18px 0;
          }
          .sol-problem-list strong {
            font-size: 16px;
            line-height: 24px;
          }
          .sol-hero .section-pill.light {
            margin-bottom: 24px;
          }
          .sol-hero h1 {
            font-size: 32px;
            line-height: 40px;
            margin-bottom: 20px;
          }
          .sol-hero p {
            margin-bottom: 28px;
            font-size: 15px;
            line-height: 24px;
          }
          .sol-hero-actions {
            flex-direction: column;
            width: 100%;
          }
          .sol-hero-actions .figma-btn-master.size-hero {
            width: 100%;
            min-width: 0;
            height: 64px;
          }
          .sol-method-grid {
            grid-template-columns: 1fr;
          }
          .sol-layers {
            grid-template-columns: 1fr;
          }
          .sol-method-card {
            min-height: 0;
            padding: 22px 20px;
            border-right: none;
            border-top: none;
            border-bottom: 1px solid #E2E8F0;
          }
          .sol-method-card:last-child {
            border-bottom: none;
          }
          .sol-method-card:nth-child(n + 4) {
            border-top: none;
          }
          .sol-methodology > .container {
            padding-left: 16px;
            padding-right: 16px;
          }
          .sol-methodology-header h2 {
            font-size: 32px;
            line-height: 42px;
          }
          .sol-method-card {
            min-height: 0;
          }
          .sol-method-body {
            margin-top: 20px;
          }
        }
      `}</style>
    </div>
  );
}
