import { useEffect, useRef, useState } from "react";
import { Button, Chip, Note } from "@/components/ui";

type Mode = "simple" | "facilitated" | "active";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  locked: boolean;
  lockT: number;
  lockX: number;
};

const W = 400;
const H = 320;
const TOP = 140;
const BOTTOM = 180;
const CHANNEL = { x0: 186, x1: 214 };
const PUMP = { x0: 184, x1: 216 };
const ATP_START = 12;

const TAKEAWAYS: Record<Mode, string> = {
  simple:
    "Small nonpolar molecules slip between the lipids — net flow runs down the concentration gradient until both sides match.",
  facilitated:
    "Channels and carriers open a door for polar molecules, but traffic still only flows downhill. No ATP spent.",
  active:
    "Pumps spend ATP to move molecules uphill, building a gradient instead of erasing one.",
};

function scatter(outside: number, inside: number): Particle[] {
  const particles: Particle[] = [];
  const rand = (a: number, b: number) => a + Math.random() * (b - a);
  for (let i = 0; i < outside; i++) {
    particles.push({
      x: rand(16, W - 16),
      y: rand(24, TOP - 24),
      vx: rand(-34, 34),
      vy: rand(-30, 30),
      locked: false,
      lockT: 0,
      lockX: 0,
    });
  }
  for (let i = 0; i < inside; i++) {
    particles.push({
      x: rand(16, W - 16),
      y: rand(BOTTOM + 24, H - 24),
      vx: rand(-34, 34),
      vy: rand(-30, 30),
      locked: false,
      lockT: 0,
      lockX: 0,
    });
  }
  return particles;
}

export function TransportLab() {
  const [mode, setMode] = useState<Mode>("simple");
  const [playing, setPlaying] = useState(true);
  const [atp, setAtp] = useState(ATP_START);
  const [particles, setParticles] = useState<Particle[]>(() => scatter(13, 3));
  const [epoch, setEpoch] = useState(0);
  const stateRef = useRef({ mode, playing, atp });
  stateRef.current = { mode, playing, atp };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const { mode: m, playing: run, atp: fuel } = stateRef.current;
      if (!run) return;
      let spent = 0;
      setParticles((prev) =>
        prev.map((p) => {
          if (p.locked) {
            const lockT = p.lockT + dt / 0.7;
            if (lockT >= 1) {
              spent += 1;
              return { ...p, locked: false, lockT: 0, y: BOTTOM + 8, vy: Math.abs(p.vy) + 20 };
            }
            return { ...p, lockT, x: p.lockX, y: TOP - 4 + lockT * (BOTTOM - TOP + 8) };
          }
          const { x, y } = p;
          let { vx, vy } = p;
          vx += (Math.random() - 0.5) * 26 * dt;
          vy += (Math.random() - 0.5) * 26 * dt;
          const speed = Math.hypot(vx, vy) || 1;
          const capped = Math.min(speed, 60);
          vx = (vx / speed) * capped;
          vy = (vy / speed) * capped;
          let nx = x + vx * dt;
          let ny = y + vy * dt;
          if (nx < 12 || nx > W - 12) {
            vx = -vx;
            nx = x;
          }
          if (ny < 12 || ny > H - 12) {
            vy = -vy;
            ny = y;
          }
          const inBand = ny > TOP - 6 && ny < BOTTOM + 6;
          if (inBand && m !== "simple") {
            const gate = m === "facilitated" ? CHANNEL : PUMP;
            const mouthOpen = nx > gate.x0 && nx < gate.x1;
            if (m === "active" && mouthOpen && vy > 0 && y <= TOP && fuel - spent > 0) {
              return { ...p, locked: true, lockT: 0, lockX: nx, vx: 0, vy: 0 };
            }
            if (!mouthOpen) {
              vy = -vy;
              ny = y;
            }
          }
          return { ...p, x: nx, y: ny, vx, vy };
        }),
      );
      if (spent > 0) setAtp((value) => Math.max(0, value - spent));
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [epoch]);

  const reset = () => {
    setParticles(scatter(13, 3));
    setAtp(ATP_START);
    setPlaying(true);
    setEpoch((e) => e + 1);
  };

  const outside = particles.filter((p) => !p.locked && p.y < TOP).length;
  const inside = particles.filter((p) => !p.locked && p.y > BOTTOM).length;
  const transit = particles.length - outside - inside;

  const modes: { id: Mode; label: string }[] = [
    { id: "simple", label: "Simple diffusion" },
    { id: "facilitated", label: "Facilitated diffusion" },
    { id: "active", label: "Active transport" },
  ];

  return (
    <div className="grid gap-4">
      <h2 className="font-display text-xl text-ink">How things cross</h2>
      <div className="rounded-lg bg-well px-4 py-4 text-well-fg sm:px-6">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="science-figure w-full"
          role="img"
          aria-label={`Membrane transport simulation in ${mode} mode: ${outside} particles outside, ${inside} inside`}
        >
          <rect x="8" y="8" width={W - 16} height={TOP - 20} rx="10" fill="var(--bio-water-light)" opacity=".12" />
          <rect x="8" y={BOTTOM + 12} width={W - 16} height={H - BOTTOM - 20} rx="10" fill="var(--bio-fluid-light)" opacity=".12" />
          <text x="14" y="30" className="membrane-label">Outside · {outside}</text>
          <text x="14" y={H - 12} className="membrane-label">Inside · {inside}</text>
          {Array.from({ length: 23 }, (_, i) => {
            const x = 20 + i * 16;
            const inGate =
              mode !== "simple" && x > (mode === "facilitated" ? CHANNEL.x0 : PUMP.x0) - 10 &&
              x < (mode === "facilitated" ? CHANNEL.x1 : PUMP.x1) + 10;
            if (inGate) return null;
            return (
              <g key={i}>
                <circle cx={x} cy={TOP} r="6" fill="var(--bio-teal)" stroke="var(--bio-teal-edge)" strokeWidth="1.5" />
                <circle cx={x} cy={BOTTOM} r="6" fill="var(--bio-teal)" stroke="var(--bio-teal-edge)" strokeWidth="1.5" />
                <path
                  d={`M${x - 2.5} ${TOP + 4}L${x - 4} ${TOP + 16}M${x + 2.5} ${TOP + 4}L${x + 4} ${TOP + 16}M${x - 2.5} ${BOTTOM - 4}L${x - 4} ${BOTTOM - 16}M${x + 2.5} ${BOTTOM - 4}L${x + 4} ${BOTTOM - 16}`}
                  stroke="var(--bio-gold)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
          {mode === "facilitated" ? (
            <g>
              <rect x={CHANNEL.x0} y={TOP - 8} width={CHANNEL.x1 - CHANNEL.x0} height={BOTTOM - TOP + 16} rx="9" fill="var(--bio-blue-light)" stroke="var(--bio-blue-edge)" strokeWidth="2.5" />
              <rect x={CHANNEL.x0 + 9} y={TOP - 8} width={CHANNEL.x1 - CHANNEL.x0 - 18} height={BOTTOM - TOP + 16} fill="var(--bio-water-light)" opacity=".5" />
            </g>
          ) : null}
          {mode === "active" ? (
            <g>
              <rect x={PUMP.x0} y={TOP - 10} width={PUMP.x1 - PUMP.x0} height={BOTTOM - TOP + 20} rx="10" fill="var(--bio-coral-light)" stroke="var(--bio-coral-edge)" strokeWidth="2.5" />
              <text x={(PUMP.x0 + PUMP.x1) / 2} y={(TOP + BOTTOM) / 2 + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bio-coral-edge)">
                ATP {atp}
              </text>
            </g>
          ) : null}
          {particles.map((p, i) => (
            <circle
              key={i}
              cx={p.locked ? p.lockX : p.x}
              cy={p.locked ? TOP - 4 + p.lockT * (BOTTOM - TOP + 8) : p.y}
              r="5"
              fill={p.locked ? "var(--bio-coral)" : "var(--bio-gold)"}
              stroke="var(--bio-gold-edge)"
              strokeWidth="1.5"
            />
          ))}
        </svg>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-plate">
          <span>Outside {outside}</span>
          <span aria-hidden="true">·</span>
          <span>In transit {transit}</span>
          <span aria-hidden="true">·</span>
          <span>Inside {inside}</span>
          {mode === "active" && atp === 0 ? (
            <span className="text-well-fg">Out of ATP — reset to refuel the pump.</span>
          ) : null}
        </div>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Transport mode">
        {modes.map((entry) => (
          <Chip
            key={entry.id}
            pressed={mode === entry.id}
            onClick={() => {
              setMode(entry.id);
              reset();
            }}
          >
            {entry.label}
          </Chip>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <Button tone="inverse" onClick={() => setPlaying((v) => !v)}>
          {playing ? "Pause" : "Play"}
        </Button>
        <Button onClick={reset}>Reset</Button>
      </div>
      <Note>{TAKEAWAYS[mode]}</Note>
    </div>
  );
}
