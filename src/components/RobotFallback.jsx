// Flat 2D take on the 3D robot, shown when the browser has no WebGL.
// Same palette and parts as Robot.jsx: round head with visor face, ears,
// antennae, boxy body, waving arm.
const C = {
  shell: "#8fb4d4",
  shellHi: "#c4dcef",
  shellLo: "#5f84a8",
  joint: "#27364a",
  cyan: "#35dcef",
  purple: "#8a63c8",
  eye: "#57db96",
  button: "#e8683a",
};

const CX = 180; // horizontal centre of the drawing

function Limb({ side, waving }) {
  // Shoulder sits on the body edge; the waving arm is raised and bent.
  const upper = waving ? -128 : side * -10;
  const elbow = waving ? -38 : side * -8;
  return (
    <g transform={`translate(${CX + side * 60} 304) rotate(${upper})`}>
      <rect x="-11" y="8" width="22" height="52" rx="11" fill="url(#shell)" />
      <circle r="17" fill={C.joint} />
      <circle r="17" fill="none" stroke={C.cyan} strokeWidth="2" opacity="0.7" />
      <g transform="translate(0 58)">
        <g className={waving ? "rf-wave" : undefined}>
          <g transform={`rotate(${elbow})`}>
            <rect x="-10" y="4" width="20" height="46" rx="10" fill="url(#shell)" />
            <circle r="13" fill={C.joint} />
            <g transform="translate(0 56)">
              <circle r="13" fill={C.joint} />
              {[-6.5, 0, 6.5].map((x) => (
                <rect key={x} x={x - 3.5} y="6" width="7" height="20" rx="3.5" fill={C.joint} />
              ))}
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

function Leg({ side }) {
  const x = CX + side * 26;
  return (
    <g>
      <rect x={x - 11} y="380" width="22" height="46" rx="11" fill="url(#shell)" />
      <circle cx={x} cy="381" r="15" fill={C.joint} />
      <circle cx={x} cy="424" r="13" fill={C.joint} />
      <rect x={x - 10} y="424" width="20" height="32" rx="10" fill="url(#shell)" />
      <rect x={x - 21} y="450" width="42" height="24" rx="12" fill="url(#shell)" />
      <rect x={x - 22} y="471" width="44" height="8" rx="4" fill={C.joint} />
      <rect x={x - 12} y="460" width="24" height="3" rx="1.5" fill={C.cyan} filter="url(#rf-glow)" />
    </g>
  );
}

export default function RobotFallback({ className = "" }) {
  return (
    <svg
      viewBox="0 0 360 484"
      role="img"
      aria-label="Friendly waving robot"
      className={className}
    >
      <style>{`
        .rf-float { animation: rf-float 5s ease-in-out infinite; }
        .rf-wave { animation: rf-wave 0.9s ease-in-out infinite alternate; }
        .rf-blink { animation: rf-blink 5s infinite; transform-box: fill-box; transform-origin: center; }
        @keyframes rf-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes rf-wave { from { transform: rotate(-10deg); } to { transform: rotate(14deg); } }
        @keyframes rf-blink { 0%,96%,100% { transform: scaleY(1); } 98% { transform: scaleY(0.1); } }
        @media (prefers-reduced-motion: reduce) {
          .rf-float, .rf-wave, .rf-blink { animation: none; }
        }
      `}</style>
      <defs>
        <radialGradient id="shell" cx="35%" cy="28%" r="85%">
          <stop offset="0" stopColor={C.shellHi} />
          <stop offset="0.55" stopColor={C.shell} />
          <stop offset="1" stopColor={C.shellLo} />
        </radialGradient>
        <radialGradient id="visor" cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="#14183a" />
          <stop offset="1" stopColor="#030412" />
        </radialGradient>
        <filter id="rf-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g className="rf-float">
        {/* Antennae */}
        {[-1, 1].map((side) => (
          <g key={`ant${side}`}>
            <line
              x1={CX + side * 62}
              y1="128"
              x2={CX + side * 95}
              y2="64"
              stroke={C.joint}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx={CX + side * 95} cy="62" r="10" fill={C.eye} filter="url(#rf-glow)" />
            <circle cx={CX + side * 95} cy="62" r="15" fill="none" stroke={C.cyan} strokeWidth="2.5" filter="url(#rf-glow)" />
          </g>
        ))}

        {/* Ears sit behind the head */}
        {[-1, 1].map((side) => (
          <g key={`ear${side}`}>
            <rect x={CX + side * 114 - 14} y="168" width="28" height="70" rx="14" fill="url(#shell)" />
            <ellipse cx={CX + side * 123} cy="203" rx="6" ry="35" fill="none" stroke={C.cyan} strokeWidth="3" filter="url(#rf-glow)" />
            <ellipse cx={CX + side * 121} cy="203" rx="5" ry="24" fill={side < 0 ? C.purple : C.cyan} />
          </g>
        ))}

        <Limb side={-1} />
        <Limb side={1} waving />
        <Leg side={-1} />
        <Leg side={1} />

        {/* Body */}
        <rect x="133" y="279" width="94" height="102" rx="28" fill="url(#shell)" />
        <rect x="159" y="301" width="42" height="52" rx="6" fill={C.joint} />
        {[317, 325, 333].map((y) => (
          <rect key={y} x="167" y={y - 1.5} width="26" height="3" rx="1.5" fill={C.cyan} filter="url(#rf-glow)" />
        ))}
        <circle cx={CX} cy="346" r="5" fill={C.button} filter="url(#rf-glow)" />
        <ellipse cx={CX} cy="369" rx="42" ry="6" fill="none" stroke={C.cyan} strokeWidth="3" filter="url(#rf-glow)" />

        {/* Head */}
        <ellipse cx={CX} cy="200" rx="111" ry="97" fill="url(#shell)" />
        <path
          d="M 90 154 A 111 97 0 0 1 270 154"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.25"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect
          x="207"
          y="106"
          width="9"
          height="26"
          rx="4.5"
          fill={C.button}
          transform="rotate(-9 211 119)"
          filter="url(#rf-glow)"
        />
        {/* Visor face */}
        <ellipse cx={CX} cy="202" rx="80" ry="52" fill="url(#visor)" />
        <g className="rf-blink">
          <rect x="145" y="180" width="17" height="32" rx="8.5" fill={C.eye} filter="url(#rf-glow)" />
          <rect x="198" y="180" width="17" height="32" rx="8.5" fill={C.eye} filter="url(#rf-glow)" />
        </g>
        <path
          d="M 165 220 Q 180 238 195 220"
          fill="none"
          stroke={C.eye}
          strokeWidth="3.5"
          strokeLinecap="round"
          filter="url(#rf-glow)"
        />
      </g>
    </svg>
  );
}
