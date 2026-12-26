export const CRACK_PATHS = [
  "M104 37 L91 58 L108 72 L88 91 L108 108 L91 127 L105 143 L99 161",
  "M91 58 L75 64 L82 78",
  "M108 72 L126 67 L119 84",
  "M88 91 L70 100 L80 111",
  "M108 108 L128 117 L115 130",
  "M91 127 L76 139 L91 147",
];

interface CrackProps {
  className?: string;
  stroke?: string;
  strokeWidth?: number;
}

export default function Crack({
  className = "",
  stroke = "#4a0a1c",
  strokeWidth = 3.2,
}: CrackProps) {
  return (
    <svg
      className={className}
      viewBox="60 30 80 140"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {CRACK_PATHS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}