function Chromosome({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M-4 -6 L4 6 M4 -6 L-4 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

function Chromatid({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M0 -7 L0 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

export function PhaseGlyph({ phase }: { phase: string }) {
  return (
    <svg viewBox="0 0 72 72" className="h-14 w-14 text-ink" aria-hidden>
      {phase === "cytokinesis" ? (
        <>
          <ellipse cx="24" cy="36" rx="14" ry="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="48" cy="36" rx="14" ry="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </>
      ) : (
        <circle cx="36" cy="36" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
      )}
      {phase === "prophase" ? (
        <>
          <Chromosome x={28} y={30} rot={-20} />
          <Chromosome x={42} y={28} rot={15} />
          <Chromosome x={34} y={44} rot={40} />
        </>
      ) : null}
      {phase === "metaphase" ? (
        <>
          <path d="M36 16 V56" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <Chromosome x={36} y={26} />
          <Chromosome x={36} y={36} />
          <Chromosome x={36} y={46} />
        </>
      ) : null}
      {phase === "anaphase" ? (
        <>
          <Chromatid x={22} y={28} rot={-12} />
          <Chromatid x={20} y={40} rot={8} />
          <Chromatid x={50} y={28} rot={10} />
          <Chromatid x={52} y={42} rot={-8} />
        </>
      ) : null}
      {phase === "telophase" ? (
        <>
          <circle cx="24" cy="36" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="48" cy="36" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <Chromatid x={24} y={34} />
          <Chromatid x={48} y={38} />
        </>
      ) : null}
    </svg>
  );
}
