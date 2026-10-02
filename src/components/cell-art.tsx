import { roundCoordinate } from "@/lib/diagram";

// Shared stylized cutaways; colors identify structures, dimensions are not to scale.

export function CellArtDefs({ id }: { id: string }) {
  return (
    <defs>
      {[
        ["fluid", "fluid-light", "fluid"],
        ["blue", "blue-light", "blue"],
        ["teal", "teal-light", "teal"],
        ["coral", "coral-light", "coral"],
        ["gold", "gold-light", "gold"],
        ["green", "green-light", "green"],
        ["water", "water-light", "water"],
      ].map(([name, light, dark]) => (
        <radialGradient key={name} id={`${id}-${name}`} cx="30%" cy="22%" r="90%">
          <stop stopColor={`var(--bio-${light})`} />
          <stop offset=".55" stopColor={`var(--bio-${dark})`} />
          <stop offset="1" stopColor={`var(--bio-${dark})`} stopOpacity=".85" />
        </radialGradient>
      ))}
      <pattern id={`${id}-grain`} width="37" height="31" patternUnits="userSpaceOnUse">
        <circle cx="7" cy="8" r="1" fill="var(--bio-boundary)" opacity=".12" />
        <circle cx="26" cy="24" r="1.5" fill="var(--bio-boundary)" opacity=".08" />
        <path d="M17 16h2" stroke="var(--bio-boundary)" opacity=".13" />
      </pattern>
    </defs>
  );
}

export function NucleusArt({ id, nucleolus = true }: { id: string; nucleolus?: boolean }) {
  return (
    <g className="organelle-art">
      <circle r="80" fill={`url(#${id}-blue)`} stroke="var(--bio-blue-edge)" strokeWidth="4" />
      <circle r="73" fill="none" stroke="var(--bio-blue-light)" strokeWidth="2.5" />
      <path d="M-57-32C-42-65 21-66 51-38" className="art-highlight" strokeWidth="4" />
      <g
        fill="none"
        stroke="var(--bio-blue-edge)"
        strokeWidth="3"
        opacity=".5"
        strokeLinecap="round"
      >
        <path d="M-45-26C-60-5-9-14-26 9S-55 29-29 48S21 32 11 18" />
        <path d="M-15-53C18-66 36-42 14-31S-5-4 9-7" />
        <path d="M52-17C31-30 56 10 36 26S25 57 2 52" />
      </g>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={roundCoordinate(Math.cos(a) * 77)}
            cy={roundCoordinate(Math.sin(a) * 77)}
            r="4"
            fill="var(--bio-blue-edge)"
            stroke="var(--bio-blue-light)"
            strokeWidth="1.5"
          />
        );
      })}
      {nucleolus ? <NucleolusArt id={id} /> : null}
    </g>
  );
}
export function NucleolusArt({ id }: { id: string }) {
  return (
    <g>
      <circle cx="22" cy="-12" r="23" fill="var(--bio-blue-edge)" />
      <circle cx="19" cy="-16" r="17" fill={`url(#${id}-blue)`} />
      <path d="M8-21Q18-32 28-22" className="art-highlight" strokeWidth="2" />
    </g>
  );
}
export function MitochondrionArt({ id }: { id: string }) {
  return (
    <g className="organelle-art">
      <path
        d="M-72-18C-55-46 8-48 55-29C88-16 89 17 61 33C32 50-26 43-62 28C-83 19-84 0-72-18Z"
        fill={`url(#${id}-coral)`}
        stroke="var(--bio-coral-edge)"
        strokeWidth="3"
      />
      <path
        d="M-66-15C-49-37 10-38 54-22C76-12 80 12 56 25C29 39-21 34-56 22C-71 15-77 0-66-15Z"
        fill="var(--bio-coral-light)"
        fillOpacity=".36"
        stroke="var(--bio-coral-edge)"
        strokeWidth="2"
      />
      {[-46, -22, 2, 26, 50].map((x, i) => (
        <path
          key={x}
          d={`M${x - 6} ${-34 + Math.abs(i - 2) * 5}C${x - 9}-7 ${x + 12} 2 ${x + 3} 19C${x - 5} 31 ${x - 18} 13 ${x - 12} 6C${x - 4}-6 ${x - 20}-17 ${x - 14} ${-34 + Math.abs(i - 2) * 5}`}
          fill="none"
          stroke="var(--bio-coral-edge)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      <path d="M-54-30C-21-43 20-38 47-27" className="art-highlight" strokeWidth="3" />
      <path
        d="M-42 12C-32 0-18 14-30 23S-47 19-42 12"
        fill="none"
        stroke="var(--bio-coral-edge)"
        strokeWidth="1.5"
        opacity=".55"
      />
      {[
        [-14, 22],
        [17, 26],
        [46, 16],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2" fill="var(--bio-coral-edge)" opacity=".5" />
      ))}
    </g>
  );
}
export function ChloroplastArt({ id }: { id: string }) {
  return (
    <g className="organelle-art">
      <ellipse
        rx="76"
        ry="37"
        fill={`url(#${id}-green)`}
        stroke="var(--bio-green-edge)"
        strokeWidth="3"
      />
      <ellipse rx="69" ry="30" fill="none" stroke="var(--bio-green-light)" strokeWidth="2" />
      <path d="M-49-24C-21-39 25-30 46-23" className="art-highlight" strokeWidth="3" />
      <path d="M-44 8H43M-43-3H40" stroke="var(--bio-green-edge)" strokeWidth="2" opacity=".65" />
      {[-42, -8, 28].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          {[-12, -6, 0, 6, 12].map((y) => (
            <rect
              key={y}
              x="-11"
              y={y}
              width="23"
              height="5"
              rx="2.5"
              fill="var(--bio-green-edge)"
              stroke="var(--bio-green-light)"
              strokeWidth=".8"
            />
          ))}
        </g>
      ))}
      <path
        d="M48 4C58-1 62 13 52 17S43 9 48 4"
        fill="none"
        stroke="var(--bio-green-edge)"
        strokeWidth="1.3"
      />
    </g>
  );
}
export function GolgiArt({ id }: { id: string }) {
  return (
    <g className="organelle-art">
      {[-30, -14, 2, 18, 34].map((y, i) => (
        <path
          key={y}
          d={`M${-57 + i * 5} ${y}Q0 ${y - 29} ${58 - i * 4} ${y}Q${62 - i * 4} ${y + 9} ${48 - i * 4} ${y + 8}Q0 ${y - 9} ${-45 + i * 5} ${y + 9}Q${-64 + i * 5} ${y + 11} ${-57 + i * 5} ${y}Z`}
          fill={`url(#${id}-gold)`}
          stroke="var(--bio-gold-edge)"
          strokeWidth="1.7"
        />
      ))}
      {[
        [70, -22, 9],
        [77, 8, 7],
        [60, 37, 8],
        [-71, -13, 7],
        [-61, 32, 5],
      ].map(([x, y, r]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={r}
          fill={`url(#${id}-gold)`}
          stroke="var(--bio-gold-edge)"
          strokeWidth="1.5"
        />
      ))}
    </g>
  );
}
export function ERArt({ rough = false }: { id: string; rough?: boolean }) {
  return (
    <g className="organelle-art" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {(rough ? [-25, -5, 15, 35] : [-24, 0, 24]).map((y, i) => (
        <g key={y}>
          <path
            d={`M-84 ${y}C-53 ${y - 24}-24 ${y + 20} 12 ${y + 5}S54 ${y - 18} 81 ${y + 1}`}
            stroke="var(--bio-teal)"
            strokeWidth={rough ? 13 : 9}
          />
          <path
            d={`M-84 ${y - 2}C-53 ${y - 26}-24 ${y + 18} 12 ${y + 3}S54 ${y - 20} 81 ${y - 1}`}
            stroke="var(--bio-teal-light)"
            strokeWidth={rough ? 5 : 3}
          />
          {rough
            ? [-62, -32, -2, 29, 57].map((x, j) => (
                <circle
                  key={x}
                  cx={x}
                  cy={roundCoordinate(y - 11 + Math.sin(j + i) * 7)}
                  r="3.7"
                  fill="var(--bio-gold-edge)"
                  stroke="var(--bio-gold-light)"
                  strokeWidth="1"
                />
              ))
            : null}
        </g>
      ))}
      {!rough ? (
        <path
          d="M-57-20C-33-48 22-40 44-19M-25 27Q21 53 62 27"
          stroke="var(--bio-teal)"
          strokeWidth="8"
        />
      ) : null}
    </g>
  );
}
export function RibosomeArt({ id }: { id: string }) {
  return (
    <g>
      <path
        d="M-11 0C-16-8-6-15 3-11C13-12 19-2 11 3Z"
        fill={`url(#${id}-gold)`}
        stroke="var(--bio-gold-edge)"
        strokeWidth="1.3"
      />
      <path
        d="M-8 4Q2 0 10 5Q9 15 1 14Q-7 14-8 4Z"
        fill="var(--bio-gold)"
        stroke="var(--bio-gold-edge)"
        strokeWidth="1.2"
      />
    </g>
  );
}
export function BacteriumArt({ id }: { id: string }) {
  return (
    <g className="organelle-art">
      <rect
        x="-135"
        y="-63"
        width="270"
        height="126"
        rx="63"
        fill={`url(#${id}-teal)`}
        stroke="var(--bio-teal-edge)"
        strokeWidth="5"
      />
      <rect
        x="-125"
        y="-53"
        width="250"
        height="106"
        rx="53"
        fill={`url(#${id}-fluid)`}
        stroke="var(--bio-teal-light)"
        strokeWidth="2"
      />
      <path
        d="M-66-12C-16-54 58-21 37 1S-55 45-33 10S72 11 56-12S-8-37-32-7S2 45 40 16"
        fill="none"
        stroke="var(--bio-blue)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {[
        [-91, -17],
        [-75, 27],
        [-38, -34],
        [5, -35],
        [66, -21],
        [83, 18],
        [18, 34],
        [-9, 23],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(.4)`}>
          <RibosomeArt id={id} />
        </g>
      ))}
      <path
        d="M132 6C166-20 159 45 198 33S233-9 262 22"
        fill="none"
        stroke="var(--bio-teal)"
        strokeWidth="4"
      />
      <path
        d="M-88-65L-92-79M-39-65L-41-80M20-65L24-80M77-60L86-73M-83 62L-91 77M-34 65L-36 81M28 65L35 80"
        stroke="var(--bio-teal-edge)"
        strokeWidth="2"
      />
    </g>
  );
}

export function OrganelleArt({ id, structure }: { id: string; structure: string }) {
  switch (structure) {
    case "nucleus":
      return <NucleusArt id={id} />;
    case "nucleolus":
      return (
        <g transform="translate(-22 12) scale(1.4)">
          <NucleolusArt id={id} />
        </g>
      );
    case "mitochondrion":
      return <MitochondrionArt id={id} />;
    case "chloroplast":
      return <ChloroplastArt id={id} />;
    case "golgi":
      return <GolgiArt id={id} />;
    case "ribosome":
      return (
        <g transform="scale(3)">
          <RibosomeArt id={id} />
        </g>
      );
    case "rer":
    case "ser":
      return <ERArt id={id} rough={structure === "rer"} />;
    case "vacuole":
      return (
        <ellipse
          rx="77"
          ry="59"
          fill={`url(#${id}-water)`}
          stroke="var(--bio-water-edge)"
          strokeWidth="4"
        />
      );
    case "lysosome":
      return (
        <g>
          <circle
            r="49"
            fill={`url(#${id}-coral)`}
            stroke="var(--bio-coral-edge)"
            strokeWidth="3"
          />
          <circle cx="-18" cy="6" r="6" fill="var(--bio-coral-edge)" />
          <circle cx="14" cy="-12" r="7" fill="var(--bio-coral-edge)" />
        </g>
      );
    case "wall":
      return (
        <rect
          x="-67"
          y="-57"
          width="134"
          height="114"
          rx="23"
          fill="none"
          stroke="var(--bio-green)"
          strokeWidth="19"
        />
      );
    case "membrane":
      return (
        <g>
          {[-55, -28, 0, 28, 55].map((x) => (
            <g key={x}>
              <path
                d={`M${x - 3}-31V-4M${x + 3}-31V-4M${x - 3} 31V4M${x + 3} 31V4`}
                stroke="var(--bio-gold)"
                strokeWidth="3"
              />
              <circle cx={x} cy="-38" r="9" fill="var(--bio-teal)" />
              <circle cx={x} cy="38" r="9" fill="var(--bio-teal)" />
            </g>
          ))}
        </g>
      );
    case "centriole":
      return (
        <g stroke="var(--bio-blue-edge)" strokeWidth="3" fill={`url(#${id}-blue)`}>
          <rect x="-69" y="-14" width="73" height="27" rx="9" />
          <rect x="15" y="-50" width="27" height="90" rx="9" />
        </g>
      );
    case "cytoskeleton":
      return (
        <g fill="none" stroke="var(--bio-teal)" strokeWidth="5" strokeLinecap="round">
          <path d="M-76-40C-20-6 32-47 77 3M-76 4C-23 49 23-14 72 35M-70 58C-22-9 45 16 69-52" />
        </g>
      );
    default:
      return null;
  }
}
