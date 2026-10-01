function Chromosome({
  x,
  y,
  rot = 0,
  length = 7,
}: {
  x: number;
  y: number;
  rot?: number;
  length?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path
        d={`M-4 ${-length} L4 ${length} M4 ${-length} L-4 ${length}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </g>
  );
}

function Chromatid({
  x,
  y,
  rot = 0,
  length = 7,
}: {
  x: number;
  y: number;
  rot?: number;
  length?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path
        d={`M0 ${-length} L0 ${length}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </g>
  );
}

export function PhaseGlyph({ phase }: { phase: string }) {
  return (
    <svg viewBox="0 0 72 72" className="h-14 w-14 text-ink" aria-hidden>
      {phase === "cytokinesis" ? (
        <>
          <ellipse
            cx="24"
            cy="36"
            rx="14"
            ry="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="48"
            cy="36"
            rx="14"
            ry="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </>
      ) : (
        <circle cx="36" cy="36" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
      )}
      {phase === "prophase" ? (
        <>
          <Chromosome x={28} y={30} rot={-20} length={7} />
          <Chromosome x={42} y={28} rot={15} length={5} />
          <Chromosome x={34} y={44} rot={40} length={3} />
        </>
      ) : null}
      {phase === "metaphase" ? (
        <>
          <path d="M36 16 V56" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <Chromosome x={36} y={26} length={7} />
          <Chromosome x={36} y={36} length={5} />
          <Chromosome x={36} y={46} length={3} />
        </>
      ) : null}
      {phase === "anaphase" ? (
        <>
          {[7, 5, 3].map((length, i) => (
            <g key={length} data-chromosome={i + 1}>
              <Chromatid x={19 + i * 5} y={36} length={length} />
              <Chromatid x={53 - i * 5} y={36} length={length} />
            </g>
          ))}
        </>
      ) : null}
      {phase === "telophase" || phase === "cytokinesis" ? (
        <>
          <circle cx="24" cy="36" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="48" cy="36" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          {[7, 5, 3].map((length, i) => (
            <g key={length} data-chromosome={i + 1}>
              <Chromatid x={19 + i * 5} y={36} length={length} />
              <Chromatid x={43 + i * 5} y={36} length={length} />
            </g>
          ))}
        </>
      ) : null}
    </svg>
  );
}
