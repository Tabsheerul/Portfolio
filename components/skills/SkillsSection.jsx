'use client';

import { useEffect, useRef } from 'react';

// ─── Constellation data ────────────────────────────────────────────────────────
const CONSTELLATION_DATA = [
  {
    id: 'backend',
    title: 'BACKEND ARCHITECTURE',
    shortTitle: 'Backend',
    x: 0.42,
    y: 0.17,
    size: 16.5,
    color: '#ffffff',
    glowColor: '#a855f7',
    children: [
      { name: 'Spring Boot',         color: '#c084fc', size: 12.5, dx: -145, dy: -48, mdx: -76, mdy: -56 },
      { name: 'Java 21',             color: '#e879f9', size: 12.5, dx:  145, dy: -48, mdx:  76, mdy: -56 },
      { name: 'Apache Kafka',        color: '#c084fc', size: 12,   dx: -170, dy:  16, mdx: -86, mdy:  28 },
      { name: 'Microservices',       color: '#e2e8f0', size: 12,   dx:  160, dy:  16, mdx:  86, mdy:  28 },
      { name: 'Distributed Systems', color: '#a855f7', size: 11.5, dx:    0, dy:  56, mdx:   0, mdy:  68 },
      { name: 'Hibernate / JPA',     color: '#38bdf8', size: 11,   dx: -132, dy:  82, mdx: -80, mdy: 108 },
      { name: 'Spring Security',     color: '#c084fc', size: 11,   dx:  112, dy:  78, mdx:  80, mdy: 108 },
    ],
  },
  {
    id: 'web',
    title: 'WEB DEVELOPMENT',
    shortTitle: 'Web Dev',
    x: 0.74,
    y: 0.46,
    size: 16.5,
    color: '#ffffff',
    glowColor: '#38bdf8',
    children: [
      { name: 'React.js',         color: '#38bdf8', size: 12.5, dx: -118, dy: -48, mdx: -74, mdy: -56 },
      { name: 'Next.js',          color: '#f8fafc', size: 12.5, dx:  124, dy: -48, mdx:  74, mdy: -56 },
      { name: 'JavaScript',       color: '#facc15', size: 12.5, dx: -135, dy:  28, mdx: -80, mdy:  32 },
      { name: 'Tailwind CSS',     color: '#38bdf8', size: 12,   dx:  128, dy:  28, mdx:  80, mdy:  32 },
      { name: 'Redux',            color: '#c084fc', size: 11,   dx:  -38, dy:  68, mdx: -72, mdy:  74 },
      { name: 'Three.js / GSAP',  color: '#a855f7', size: 11,   dx:   88, dy:  70, mdx:  72, mdy:  74 },
    ],
  },
  {
    id: 'data-ai',
    title: 'DATA & AI LAYER',
    shortTitle: 'Data & AI',
    x: 0.30,
    y: 0.71,
    size: 16,
    color: '#ffffff',
    glowColor: '#4ade80',
    children: [
      { name: 'PostgreSQL',        color: '#60a5fa', size: 12.5, dx: -128, dy: -50, mdx: -76, mdy: -56 },
      { name: 'pgVector',          color: '#4ade80', size: 12.5, dx:  122, dy: -50, mdx:  76, mdy: -56 },
      { name: 'Vertex AI',         color: '#fb923c', size: 12.5, dx: -120, dy:  36, mdx: -72, mdy:  34 },
      { name: 'SQL',               color: '#38bdf8', size: 12,   dx:  105, dy:  38, mdx:  72, mdy:  34 },
      { name: 'Vector Embeddings', color: '#4ade80', size: 11,   dx:   -5, dy:  76, mdx:   0, mdy:  76 },
    ],
  },
  {
    id: 'devops',
    title: 'DEVOPS & SYSTEMS',
    shortTitle: 'DevOps',
    x: 0.73,
    y: 0.72,
    size: 16,
    color: '#ffffff',
    glowColor: '#f43f5e',
    children: [
      { name: 'Docker',       color: '#38bdf8', size: 12.5, dx: -108, dy: -52, mdx: -72, mdy: -56 },
      { name: 'Git & GitHub', color: '#f43f5e', size: 12,   dx:  118, dy: -52, mdx:  72, mdy: -56 },
      { name: 'C Language',   color: '#94a3b8', size: 11.5, dx:  -85, dy:  46, mdx: -72, mdy:  40 },
      { name: 'REST APIs',    color: '#c084fc', size: 11,   dx:   85, dy:  46, mdx:  72, mdy:  40 },
    ],
  },
];

// ─── Component ─────────────────────────────────────────────────────────────────
export default function SkillsSection() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let W = 0, H = 0;
    const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

    // ─── Ambient background stars (subtle depth) ──────────────────────────────
    const bgStars = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.2 + 0.4,
      alpha: Math.random() * 0.35 + 0.1,
      seed: Math.random() * Math.PI * 2,
    }));

    // ─── Build node / link lists ───────────────────────────────────────────────
    let nodes = [];
    let links = [];

    const rebuildNodes = () => {
      nodes = [];
      links = [];
      const isNarrow = W < 500;
      const scale = isNarrow ? Math.max(0.85, W / 380) : Math.min(1.05, Math.max(0.56, W / 860));
      const padX = isNarrow ? 56 : Math.max(68, 76 * scale);
      const padY = isNarrow ? 44 : 74;

      const mobileCoords = [
        { x: 0.50, y: 0.13 },
        { x: 0.50, y: 0.40 },
        { x: 0.50, y: 0.65 },
        { x: 0.50, y: 0.87 },
      ];

      CONSTELLATION_DATA.forEach((cluster, ci) => {
        const normX = isNarrow ? mobileCoords[ci].x : cluster.x;
        const normY = isNarrow ? mobileCoords[ci].y : (W < 760 ? 0.48 + (cluster.y - 0.5) * 0.80 : cluster.y);
        const rawParentX = Math.min(W - padX * 1.35, Math.max(padX * 1.35, normX * W));
        const rawParentY = Math.min(H - padY * 1.65, Math.max(padY * 1.2, normY * H));

        const parent = {
          ...cluster,
          name: cluster.title,
          size: Math.round(cluster.size * (isNarrow ? 0.78 : Math.max(0.76, Math.min(1, W / 700)))),
          isMajor: true,
          seed: ci * 13,
          x: rawParentX,
          y: rawParentY,
          baseX: rawParentX / Math.max(1, W),
          baseY: rawParentY / Math.max(1, H),
          pulseT: Math.random() * Math.PI * 2,
        };
        nodes.push(parent);

        cluster.children.forEach((ch, i) => {
          const targetDx = isNarrow ? ch.mdx * scale : ch.dx * scale;
          const targetDy = isNarrow ? ch.mdy : ch.dy * scale;
          const clampedX = Math.min(W - padX, Math.max(padX, parent.x + targetDx));
          const clampedY = Math.min(H - padY, Math.max(padY, parent.y + targetDy));

          const child = {
            ...ch,
            size: Math.round(ch.size * (isNarrow ? 0.86 : Math.max(0.82, Math.min(1, scale + 0.12)))),
            isMajor: false,
            parentRef: parent,
            seed: ci * 13 + i + 1,
            curDx: clampedX - parent.x,
            curDy: clampedY - parent.y,
            x: clampedX,
            y: clampedY,
            hovered: false,
          };
          nodes.push(child);
          links.push({
            source: parent,
            target: child,
            isCross: false,
          });
        });
      });

      // Cross-cluster links
      const majorNodes = nodes.filter(n => n.isMajor);
      for (let i = 0; i < majorNodes.length - 1; i++) {
        links.push({
          source: majorNodes[i],
          target: majorNodes[i + 1],
          isCross: true,
        });
      }
      if (majorNodes.length >= 3) {
        links.push({
          source: majorNodes[0],
          target: majorNodes[2],
          isCross: true,
        });
      }
    };

    const resize = () => {
      if (!canvas.parentElement) return;
      const d = dpr();
      W = canvas.parentElement.clientWidth;
      H = canvas.parentElement.clientHeight || 660;
      canvas.width  = W * d;
      canvas.height = H * d;
      canvas.style.width  = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(d, 0, 0, d, 0, 0);
      rebuildNodes();
    };
    resize();
    window.addEventListener('resize', resize);

    // ─── Mouse / Touch with smooth lag + click-to-highlight ─────────────────────
    const mouse = { x: W * 0.5, y: H * 0.5, tx: W * 0.5, ty: H * 0.5 };
    let selectedName = null;

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
    };

    const onPointerDown = (e) => {
      const r = canvas.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      mouse.tx = px;
      mouse.ty = py;

      let closest = null;
      let bestDist = 48;
      nodes.forEach((n) => {
        const d = Math.hypot(px - n.x, py - n.y);
        if (d < bestDist) {
          bestDist = d;
          closest = n;
        }
      });
      selectedName = closest ? (selectedName === closest.name ? null : closest.name) : null;
    };

    const container = containerRef.current || canvas.parentElement;
    container?.addEventListener('mousemove', onMove);
    canvas.addEventListener('pointerdown', onPointerDown);

    // ─── Helper: safe shadow ────────────────────────────────────────────────────
    const setShadow = (color, blur) => {
      ctx.shadowColor = color;
      ctx.shadowBlur  = blur;
    };
    const clearShadow = () => { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; };

    // ─── Helper: round-rect for cross-browser label chips ──────────────────────
    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    let time = 0;

    const render = () => {
      time += 0.011;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      ctx.clearRect(0, 0, W, H);

      // Parallax offsets
      const ox = (mouse.x - W * 0.5) * 0.025;
      const oy = (mouse.y - H * 0.5) * 0.025;

      // ── Draw ambient background stars (steady, no auto-blinking) ───────────
      bgStars.forEach(st => {
        ctx.beginPath();
        ctx.arc(st.x * W + ox * 0.35, st.y * H + oy * 0.35, st.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192, 198, 255, ${st.alpha})`;
        ctx.fill();
      });

      // ── Update positions ────────────────────────────────────────────────────
      nodes.forEach(n => {
        if (n.isMajor) {
          n.x = n.baseX * W + Math.sin(time + n.seed) * 4 + ox * 1.1;
          n.y = n.baseY * H + Math.cos(time * 0.75 + n.seed) * 4 + oy * 1.1;
        } else {
          n.x = n.parentRef.x + (n.curDx || n.dx) + Math.sin(time * 1.1 + n.seed) * 2.5;
          n.y = n.parentRef.y + (n.curDy || n.dy) + Math.cos(time * 0.9 + n.seed) * 2.5;
        }
        const isMouseOver = Math.hypot(mouse.x - n.x, mouse.y - n.y) < 48;
        n.hovered = n.name === selectedName || isMouseOver;
      });

      // ── Draw links ──────────────────────────────────────────────────────────
      links.forEach(link => {
        if (!link.source || !link.target) return;
        const { source: s, target: t } = link;

        if (link.isCross) {
          ctx.save();
          const grad = ctx.createLinearGradient(s.x, s.y, t.x, t.y);
          grad.addColorStop(0, `${s.glowColor || '#a855f7'}22`);
          grad.addColorStop(1, `${t.glowColor || '#a855f7'}22`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1;
          ctx.setLineDash([6, 8]);
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(t.x, t.y);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        } else {
          ctx.save();
          const grad = ctx.createLinearGradient(s.x, s.y, t.x, t.y);
          grad.addColorStop(0, `${s.glowColor || '#38bdf8'}20`);
          grad.addColorStop(1, `${t.color || '#38bdf8'}28`);
          setShadow(t.color, 4);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(t.x, t.y);
          ctx.stroke();
          clearShadow();
          ctx.restore();
        }
      });

      // ── Draw nodes ──────────────────────────────────────────────────────────
      nodes.forEach(n => {
        const hov = n.hovered;

        if (n.isMajor) {
          const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, hov ? 54 : 40);
          halo.addColorStop(0, `${n.glowColor}2a`);
          halo.addColorStop(1, `${n.glowColor}00`);
          ctx.beginPath();
          ctx.arc(n.x, n.y, hov ? 54 : 40, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();

          let pr = 18;
          if (hov) {
            n.pulseT += 0.05;
            pr = 16 + Math.abs(Math.sin(n.pulseT)) * 12;
          }
          ctx.beginPath();
          ctx.arc(n.x, n.y, pr, 0, Math.PI * 2);
          ctx.strokeStyle = `${n.glowColor}${hov ? '50' : '28'}`;
          ctx.lineWidth = hov ? 1.5 : 1;
          setShadow(n.glowColor, hov ? 14 : 6);
          ctx.stroke();
          clearShadow();

          setShadow(n.glowColor, hov ? 22 : 12);
          ctx.beginPath();
          ctx.arc(n.x, n.y, hov ? 5 : 3.5, 0, Math.PI * 2);
          ctx.fillStyle = hov ? '#ffffff' : n.glowColor;
          ctx.fill();
          clearShadow();

          ctx.save();
          ctx.font = `700 ${n.size}px "Space Grotesk","Outfit","Inter",sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          setShadow(n.glowColor, hov ? 20 : 12);
          ctx.fillStyle = hov ? '#ffffff' : 'rgba(255,255,255,0.96)';
          ctx.fillText(n.name, n.x, n.y - 22);
          clearShadow();
          ctx.restore();

        } else {
          ctx.save();
          ctx.font = `${hov ? 600 : 400} ${hov ? n.size + 1 : n.size}px "Space Grotesk","Outfit","Inter",sans-serif`;
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'center';
          const metrics = ctx.measureText(n.name);
          const padChipX = 11, padChipY = 5.5;
          const chipW = metrics.width + padChipX * 2;
          const chipH = n.size + padChipY * 2;
          const cx = n.x - chipW / 2;
          const cy = n.y - chipH / 2;

          ctx.globalAlpha = hov ? 0.28 : 0.14;
          roundRect(cx, cy, chipW, chipH, chipH / 2);
          ctx.fillStyle = n.color;
          ctx.fill();
          ctx.globalAlpha = 1;

          setShadow(n.color, hov ? 14 : 0);
          roundRect(cx, cy, chipW, chipH, chipH / 2);
          ctx.strokeStyle = hov ? n.color : `${n.color}55`;
          ctx.lineWidth = hov ? 1.2 : 0.8;
          ctx.stroke();
          clearShadow();

          setShadow(hov ? n.color : 'transparent', hov ? 8 : 0);
          ctx.fillStyle = hov ? '#ffffff' : n.color;
          ctx.fillText(n.name, n.x, n.y);
          clearShadow();
          ctx.restore();
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      container?.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      id="skills-header"
      ref={containerRef}
      className="relative py-16 md:py-20 lg:py-24 overflow-hidden"
      style={{ background: '#0d0a1a' }}
    >
      {/* ── Multi-layer ambient background glows ── */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[160px] opacity-[0.14]"
        style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 w-[700px] h-[600px] rounded-full blur-[160px] opacity-[0.12]"
        style={{ background: 'radial-gradient(circle, #38bdf8 0%, #a855f7 50%, transparent 80%)' }}
      />
      <div
        className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[150px] opacity-[0.09]"
        style={{ background: 'radial-gradient(circle, #c084fc 0%, transparent 70%)' }}
      />

      <div className="max-w-[1400px] pc:max-w-[1600px] mx-auto px-5 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[auto] lg:min-h-[640px]">

          {/* ── Left: Code-tag styled bio ─────────────────────────────────── */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-3.5 select-none">
            <span className="badge-pill mb-2 inline-block">04 / TECH STACK</span>
            {/* <body> */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="font-mono text-[12px] sm:text-[13px] text-amber-400 font-medium tracking-wider shrink-0">&lt;body&gt;</span>
              <div className="h-1 w-14 sm:w-20 rounded-full bg-gray-600/40" />
              <div className="h-1 w-16 sm:w-24 rounded-full" style={{ background: 'linear-gradient(to right,#f97316,#ec4899)' }} />
            </div>

            {/* <h1> */}
            <div className="flex items-center gap-2.5 sm:gap-3 pl-3 sm:pl-4">
              <span className="font-mono text-[12px] sm:text-[13px] text-purple-400 font-medium tracking-wider shrink-0">&lt;h1&gt;</span>
              <div className="h-1 w-20 sm:w-32 rounded-full" style={{ background: 'linear-gradient(to right,#a855f7,#6366f1,#3b82f6)' }} />
              <div className="h-1 w-10 sm:w-12 rounded-full bg-cyan-400" />
            </div>

            {/* Skills headline */}
            <div className="pl-5 sm:pl-7 py-1">
              <h2
                className="text-[clamp(44px,5.5vw,80px)] font-extrabold tracking-tight leading-none"
                style={{
                  background: 'linear-gradient(135deg, #ffffff 30%, #c084fc 70%, #38bdf8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Skills
              </h2>
            </div>

            {/* </h1> */}
            <div className="flex items-center gap-2.5 sm:gap-3 pl-3 sm:pl-4">
              <span className="font-mono text-[12px] sm:text-[13px] text-purple-400 font-medium tracking-wider shrink-0">&lt;/h1&gt;</span>
              <div className="h-1 w-20 sm:w-28 rounded-full" style={{ background: 'linear-gradient(to right,#a855f7,#3b82f6)' }} />
              <div className="h-1 w-16 sm:w-24 rounded-full" style={{ background: 'linear-gradient(to right,#22d3ee,#14b8a6)' }} />
            </div>

            {/* <p> */}
            <div className="flex items-center gap-2.5 sm:gap-3 pl-3 sm:pl-4">
              <span className="font-mono text-[12px] sm:text-[13px] text-emerald-400 font-medium tracking-wider shrink-0">&lt;p&gt;</span>
              <div className="h-1 w-28 sm:w-40 rounded-full" style={{ background: 'linear-gradient(to right,#4ade80,#a3e635,#facc15)' }} />
            </div>

            {/* Description */}
            <div className="pl-5 sm:pl-7 py-2 max-w-[480px]">
              <p className="text-[14.5px] sm:text-[15px] md:text-[16px] leading-relaxed font-light" style={{ color: 'rgba(203,213,225,0.85)' }}>
                My skills span enterprise backend architectures, distributed systems, responsive web interfaces, and modern vector AI. I absorb information rapidly and stay in constant pursuit of skills that make me a well-rounded software engineer.
              </p>
            </div>

            {/* </p> */}
            <div className="flex items-center gap-2.5 sm:gap-3 pl-3 sm:pl-4">
              <span className="font-mono text-[12px] sm:text-[13px] text-emerald-400 font-medium tracking-wider shrink-0">&lt;/p&gt;</span>
              <div className="h-1 flex-1 max-w-[180px] sm:max-w-[240px] rounded-full" style={{ background: 'linear-gradient(to right,#fb923c,#f43f5e,#d946ef)' }} />
            </div>

            {/* </body> */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="font-mono text-[12px] sm:text-[13px] text-amber-400 font-medium tracking-wider shrink-0">&lt;/body&gt;</span>
              <div className="h-1 w-16 sm:w-24 rounded-full" style={{ background: 'linear-gradient(to right,#22d3ee,#3b82f6)' }} />
              <div className="h-1 w-10 sm:w-14 rounded-full bg-gray-600/40" />
            </div>

            {/* Stat pills */}
            <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-4 sm:pl-2">
              {[
                { label: '4+', sub: 'clusters' },
                { label: '25+', sub: 'technologies' },
                { label: '3+', sub: 'years coding' },
              ].map(({ label, sub }) => (
                <div key={sub} className="flex flex-col items-center px-3 sm:px-5 py-2.5 rounded-xl border"
                  style={{
                    background: 'rgba(168,85,247,0.06)',
                    borderColor: 'rgba(168,85,247,0.2)',
                  }}>
                  <span className="font-bold text-[19px] sm:text-[22px] leading-none" style={{ color: '#c084fc' }}>{label}</span>
                  <span className="font-mono text-[9px] sm:text-[10px] tracking-widest uppercase mt-1 text-center" style={{ color: 'rgba(148,163,184,0.7)' }}>{sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Interactive Galaxy Constellation Canvas across ALL screen sizes ── */}
          <div
            className="lg:col-span-7 relative h-[920px] sm:h-[680px] md:h-[640px] lg:h-[620px] xl:h-[680px] w-full flex items-center justify-center pointer-events-auto"
            style={{
              maskImage: 'radial-gradient(ellipse 94% 90% at 50% 50%, #000 70%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 94% 90% at 50% 50%, #000 70%, transparent 100%)',
            }}
          >
            <span className="lg:hidden pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 z-10 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/35 whitespace-nowrap">
              Tap any star to highlight
            </span>
            <canvas
              ref={canvasRef}
              className="w-full h-full"
              style={{ display: 'block', background: 'transparent' }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
