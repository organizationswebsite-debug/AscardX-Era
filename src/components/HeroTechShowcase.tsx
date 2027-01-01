import React, { useEffect, useRef } from 'react';
import { BrainCircuit, Code2, Globe, Palette } from 'lucide-react';

interface Node3D {
  lat: number;
  lon: number;
  r: number;
  size: number;
  tone: 'ink' | 'blue' | 'gold';
}

interface PulsePacket {
  from: number;
  to: number;
  t: number;
  speed: number;
  color: string;
}

const CALLOUTS = [
  {
    label: 'AI & Automation',
    code: 'SYS.01',
    icon: BrainCircuit,
    pos: 'top-4 left-2 sm:left-0',
    dot: 'bg-brand',
  },
  {
    label: 'Web & Cloud',
    code: 'SYS.02',
    icon: Globe,
    pos: 'top-8 right-2 sm:right-0',
    dot: 'bg-gold',
  },
  {
    label: 'Custom Software',
    code: 'SYS.03',
    icon: Code2,
    pos: 'bottom-10 left-2 sm:left-0',
    dot: 'bg-ink',
  },
  {
    label: 'UI/UX & Brand',
    code: 'SYS.04',
    icon: Palette,
    pos: 'bottom-6 right-2 sm:right-0',
    dot: 'bg-brand',
  },
];

/**
 * High-Tech 3D-Projected Neural Network Sphere + Precision Gyroscope HUD.
 * Rendered on ultra-fast HiDPI Canvas 2D — zero WebGL overhead, silky 60fps,
 * automatically pauses when off-screen or tab is hidden.
 */
export const HeroTechShowcase: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Build evenly distributed Fibonacci sphere of 36 tech nodes
    const nodeCount = 36;
    const nodes: Node3D[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const lat = Math.asin(Math.max(-1, Math.min(1, y)));
      const lon = goldenAngle * i;
      const tone: Node3D['tone'] =
        i % 7 === 0 ? 'gold' : i % 3 === 0 ? 'blue' : 'ink';
      nodes.push({
        lat,
        lon,
        r: 1,
        size: tone === 'gold' ? 4.2 : tone === 'blue' ? 3.5 : 2.5,
        tone,
      });
    }

    // Build clean edge list connecting nearby sphere neighbors
    const edges: [number, number][] = [];
    const getPos3D = (n: Node3D) => [
      Math.cos(n.lat) * Math.cos(n.lon),
      Math.sin(n.lat),
      Math.cos(n.lat) * Math.sin(n.lon),
    ];
    const basePos = nodes.map(getPos3D);
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = basePos[i][0] - basePos[j][0];
        const dy = basePos[i][1] - basePos[j][1];
        const dz = basePos[i][2] - basePos[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.72) edges.push([i, j]);
      }
    }

    // Live traveling signal packets along network connections
    const packets: PulsePacket[] = [];
    const spawnPacket = () => {
      if (edges.length === 0) return;
      const edge = edges[Math.floor(Math.random() * edges.length)];
      const flip = Math.random() > 0.5;
      packets.push({
        from: flip ? edge[0] : edge[1],
        to: flip ? edge[1] : edge[0],
        t: 0,
        speed: 0.7 + Math.random() * 0.75,
        color: Math.random() > 0.36 ? '#087bff' : '#eab308',
      });
    };
    for (let k = 0; k < 10; k++) spawnPacket();

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(rect.width, 300);
      height = Math.max(rect.height, 300);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    let visible = true;
    let tabActive = !document.hidden;
    let rafId = 0;
    let lastTime = performance.now();
    let angle = 0;
    let scrollTilt = 0;

    const onScroll = () => {
      scrollTilt = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2) * 0.9;
    };

    const draw = (now: number) => {
      if (!visible || !tabActive) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(draw);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const damp = 1 - Math.exp(-5.5 * dt);
      pointer.x += (pointer.tx - pointer.x) * damp;
      pointer.y += (pointer.ty - pointer.y) * damp;

      if (!prefersReduced) angle += dt * 0.28;

      const rotY = angle + pointer.x * 0.65 + scrollTilt;
      const rotX = 0.26 + pointer.y * 0.35;

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.31;
      const outerR = Math.min(width, height) * 0.44;

      ctx.clearRect(0, 0, width, height);

      // 1. Soft Studio Halo behind core
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.12, cx, cy, outerR * 1.15);
      halo.addColorStop(0, 'rgba(8, 123, 255, 0.14)');
      halo.addColorStop(0.55, 'rgba(250, 204, 21, 0.07)');
      halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // 2. Calibrated Precision Outer Gyroscope Ring + Degree Ticks
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = 'rgba(10, 14, 23, 0.11)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, outerR, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating segmented cobalt arc
      ctx.save();
      ctx.rotate(angle * 0.65);
      ctx.strokeStyle = '#087bff';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, outerR, -0.45, 0.55);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, outerR, Math.PI - 0.35, Math.PI + 0.45);
      ctx.stroke();
      ctx.restore();

      // Counter-rotating yellow precision arc + tick marks
      ctx.save();
      ctx.rotate(-angle * 0.45);
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, outerR - 14, 0.8, 1.55);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, outerR - 14, Math.PI + 0.9, Math.PI + 1.45);
      ctx.stroke();

      for (let t = 0; t < 48; t++) {
        const a = (t / 48) * Math.PI * 2;
        const len = t % 6 === 0 ? 9 : 4;
        ctx.strokeStyle =
          t % 12 === 0 ? 'rgba(8, 123, 255, 0.65)' : 'rgba(10, 14, 23, 0.18)';
        ctx.lineWidth = t % 6 === 0 ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (outerR - 6 - len), Math.sin(a) * (outerR - 6 - len));
        ctx.lineTo(Math.cos(a) * (outerR - 6), Math.sin(a) * (outerR - 6));
        ctx.stroke();
      }
      ctx.restore();

      // Inner orbital ellipse ring
      ctx.save();
      ctx.rotate(-0.4 + Math.sin(angle * 0.6) * 0.08);
      ctx.strokeStyle = 'rgba(8, 123, 255, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.18, radius * 0.46, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      ctx.restore();

      // 3. Project 3D Fibonacci Neural Network
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = basePos.map(([x, y, z]) => {
        // Rotate Y
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        // Rotate X
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const perspective = 3.1 / (3.1 - z2);
        return {
          sx: cx + x1 * radius * perspective,
          sy: cy + y2 * radius * perspective,
          z: z2,
          scale: perspective,
        };
      });

      // Draw Edges depth-faded
      for (let i = 0; i < edges.length; i++) {
        const [a, b] = edges[i];
        const pa = projected[a];
        const pb = projected[b];
        const avgZ = (pa.z + pb.z) * 0.5;
        const alpha = 0.07 + ((avgZ + 1) * 0.5) * 0.28;
        ctx.strokeStyle =
          avgZ > 0.25
            ? `rgba(8, 123, 255, ${alpha.toFixed(3)})`
            : `rgba(10, 14, 23, ${(alpha * 0.7).toFixed(3)})`;
        ctx.lineWidth = avgZ > 0.35 ? 1.25 : 0.8;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }

      // Draw Live Signal Packets racing across edges
      for (let p = packets.length - 1; p >= 0; p--) {
        const pkt = packets[p];
        pkt.t += dt * pkt.speed * (prefersReduced ? 0.2 : 1);
        if (pkt.t >= 1) {
          packets.splice(p, 1);
          spawnPacket();
          continue;
        }
        const pa = projected[pkt.from];
        const pb = projected[pkt.to];
        const px = pa.sx + (pb.sx - pa.sx) * pkt.t;
        const py = pa.sy + (pb.sy - pa.sy) * pkt.t;

        ctx.fillStyle = pkt.color;
        ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Draw Nodes back-to-front
      const order = nodes.map((_, i) => i).sort((a, b) => projected[a].z - projected[b].z);
      for (let k = 0; k < order.length; k++) {
        const idx = order[k];
        const p = projected[idx];
        const n = nodes[idx];
        const depthAlpha = 0.28 + ((p.z + 1) * 0.5) * 0.72;
        const r = n.size * (0.72 + ((p.z + 1) * 0.5) * 0.45);

        ctx.globalAlpha = depthAlpha;
        ctx.fillStyle =
          n.tone === 'gold' ? '#facc15' : n.tone === 'blue' ? '#087bff' : '#0a0e17';
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();

        if (n.tone === 'gold' || (n.tone === 'blue' && p.z > 0.2)) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };

    const startLoop = () => {
      if (!rafId && visible && tabActive) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) startLoop();
      },
      { threshold: 0.02 }
    );
    observer.observe(wrap);

    const onVisibility = () => {
      tabActive = !document.hidden;
      if (tabActive) startLoop();
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    wrap.addEventListener('pointermove', onPointerMove, { passive: true });
    wrap.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);
    onScroll();
    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto flex h-[360px] w-full max-w-[560px] items-center justify-center sm:h-[450px] lg:h-[510px]"
      aria-label="Interactive AscardX Era neural network core"
    >
      {/* Live HiDPI 3D Neural Network Canvas */}
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Crisp Center Precision Core Emblem */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-ink shadow-[0_18px_40px_-14px_rgba(10,14,23,0.45)] ring-4 ring-white">
          <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
            <path
              d="M18 6L7.5 29h4.6l2-4.8h7.8l2 4.8h4.6L18 6zm-2.3 14.3L18 14.6l2.3 5.7h-4.6z"
              fill="#FFFFFF"
            />
            <circle cx="27.5" cy="9" r="2.6" fill="#FACC15" />
            <path d="M13 29h10" stroke="#087BFF" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* 4 Crisp Floating Tech Discipline Tags */}
      {CALLOUTS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className={`pointer-events-none absolute hidden items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-2 shadow-card sm:flex ${item.pos}`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-ink">
              <Icon className="h-3.5 w-3.5" />
            </span>
            <div className="leading-tight">
              <p className="font-mono text-[9px] font-semibold tracking-[0.14em] text-slate-400">
                {item.code}
              </p>
              <p className="font-display text-xs font-bold text-ink">{item.label}</p>
            </div>
            <span className={`ml-0.5 h-2 w-2 rounded-full ${item.dot}`} />
          </div>
        );
      })}
    </div>
  );
};
