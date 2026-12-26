import { useId } from "react";
import { CRACK_PATHS } from "./Crack";

interface HeartShapeProps {
  cracked?: boolean;
  className?: string;
  width?: number | string;
  height?: number | string;
}

export default function HeartShape({
  cracked = false,
  className = "",
  width,
  height,
}: HeartShapeProps) {
  const uid = useId().replace(/[:]/g, "");
  const gradId = `heart-grad-${uid}`;
  const glowId = `heart-glow-${uid}`;

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 200 185"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="#ff6d83" />
          <stop offset="58%" stopColor="#e51e43" />
          <stop offset="100%" stopColor="#a90027" />
        </radialGradient>
        <filter id={glowId} x="-70%" y="-70%" width="240%" height="240%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d="M100 174 C82 157 12 104 12 54 C12 25 32 8 58 8 C77 8 91 20 100 37 C109 20 123 8 142 8 C168 8 188 25 188 54 C188 104 118 157 100 174Z"
        fill={`url(#${gradId})`}
        stroke="#ff9aa9"
        strokeWidth="3"
        filter={`url(#${glowId})`}
      />

      <path
        d="M48 38 C56 23 71 20 83 30"
        fill="none"
        stroke="#ffc2ca"
        strokeWidth="5"
        strokeLinecap="round"
        opacity=".8"
      />

      {cracked && (
        <g
          fill="none"
          stroke="#650c24"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {CRACK_PATHS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      )}
    </svg>
  );
}