import React from 'react';
import logoStyles from './logoAnimated.module.css';

type LogoCubeGraphicProps = {
  idPrefix: string;
  withPulse?: boolean;
  showSceneDecor?: boolean;
};

function MiniWireCube({
  x,
  y,
  size,
  opacity,
  p,
}: {
  x: number;
  y: number;
  size: number;
  opacity: number;
  p: string;
}) {
  const h = size * 0.5;
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <polygon
        points={`0,${-h} ${size},0 0,${h} ${-size},0`}
        fill="none"
        stroke="#91CAFF"
        strokeOpacity="0.55"
        strokeWidth="0.8"
      />
      <polygon
        points={`${size},0 0,${h} 0,${h + size * 0.7} ${size},${size * 0.7}`}
        fill={`url(#${p}-glass-right)`}
        fillOpacity="0.12"
        stroke="#69B1FF"
        strokeOpacity="0.35"
        strokeWidth="0.6"
      />
      <polygon
        points={`0,${-h} ${size},0 0,${h + size * 0.7} ${-size},${size * 0.7}`}
        fill={`url(#${p}-glass-left)`}
        fillOpacity="0.1"
        stroke="#69B1FF"
        strokeOpacity="0.3"
        strokeWidth="0.6"
      />
    </g>
  );
}

/** 共用立方体主视觉（大/小 Logo 同一套图形） */
export function LogoCubeGraphic({
  idPrefix: p,
  withPulse = true,
  showSceneDecor = true,
}: LogoCubeGraphicProps) {
  return (
    <>
      <defs>
        <linearGradient id={`${p}-solid-top`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#69B1FF" />
          <stop offset="100%" stopColor="#4096FF" />
        </linearGradient>
        <linearGradient id={`${p}-solid-left`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B82FF" />
          <stop offset="100%" stopColor="#1677FF" />
        </linearGradient>
        <linearGradient id={`${p}-solid-right`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5EA8FF" />
          <stop offset="100%" stopColor="#1677FF" />
        </linearGradient>
        <linearGradient id={`${p}-glass-top`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#91CAFF" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${p}-glass-left`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#69B1FF" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={`${p}-glass-right`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B7D9FF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#4096FF" stopOpacity="0.18" />
        </linearGradient>
        <radialGradient id={`${p}-inner-glow`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#4096FF" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#1677FF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1677FF" stopOpacity="0" />
        </radialGradient>
        <filter id={`${p}-core-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {showSceneDecor && (
        <g opacity="0.5" aria-hidden="true">
          <polygon
            points="108,88 116,92 108,96 100,92"
            fill="#91CAFF"
            fillOpacity="0.35"
            stroke="#69B1FF"
            strokeOpacity="0.25"
            strokeWidth="0.5"
          />
          <polygon
            points="286,228 294,232 286,236 278,232"
            fill="#B7D9FF"
            fillOpacity="0.3"
          />
          <circle cx="302" cy="78" r="3" fill="#1677FF" fillOpacity="0.35" />
          <circle cx="92" cy="248" r="2.5" fill="#4096FF" fillOpacity="0.4" />
          <MiniWireCube x={118} y={218} size={10} opacity={0.55} p={p} />
          <MiniWireCube x={278} y={98} size={9} opacity={0.45} p={p} />
        </g>
      )}

      <g transform="translate(200 138)">
        <g opacity="0.48">
          <polygon
            points="0,36 92,82 0,128 -92,82"
            fill="#1677FF"
            fillOpacity="0.05"
            stroke="#91CAFF"
            strokeOpacity="0.22"
            strokeWidth="0.75"
          />
          <polygon
            points="0,24 78,70 0,116 -78,70"
            fill="#1677FF"
            fillOpacity="0.07"
            stroke="#91CAFF"
            strokeOpacity="0.3"
            strokeWidth="0.75"
          />
          <polygon
            points="0,12 64,58 0,104 -64,58"
            fill="#FFFFFF"
            fillOpacity="0.42"
            stroke="#69B1FF"
            strokeOpacity="0.4"
            strokeWidth="0.75"
          />
        </g>

        <ellipse
          className={withPulse ? logoStyles.glowPulse : undefined}
          cx="0"
          cy="-6"
          rx="68"
          ry="56"
          fill={`url(#${p}-inner-glow)`}
        />

        <g opacity="0.88">
          <g transform="translate(-58 2)">
            <polygon
              points="0,-14 20,0 0,14 -20,0"
              fill={`url(#${p}-glass-top)`}
              fillOpacity="0.42"
              stroke="#FFFFFF"
              strokeOpacity="0.5"
              strokeWidth="0.9"
            />
            <polygon
              points="20,0 0,14 0,32 20,18"
              fill={`url(#${p}-glass-right)`}
              fillOpacity="0.32"
              stroke="#91CAFF"
              strokeOpacity="0.35"
              strokeWidth="0.7"
            />
            <polygon
              points="0,-14 20,0 0,32 -20,18"
              fill={`url(#${p}-glass-left)`}
              fillOpacity="0.28"
              stroke="#69B1FF"
              strokeOpacity="0.3"
              strokeWidth="0.7"
            />
            <polygon
              points="0,-14 20,0 0,14 -20,0"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.62"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(58 2)">
            <polygon
              points="0,-14 20,0 0,14 -20,0"
              fill={`url(#${p}-glass-top)`}
              fillOpacity="0.42"
              stroke="#FFFFFF"
              strokeOpacity="0.5"
              strokeWidth="0.9"
            />
            <polygon
              points="20,0 0,14 0,32 20,18"
              fill={`url(#${p}-glass-right)`}
              fillOpacity="0.32"
              stroke="#91CAFF"
              strokeOpacity="0.35"
              strokeWidth="0.7"
            />
            <polygon
              points="0,-14 20,0 0,32 -20,18"
              fill={`url(#${p}-glass-left)`}
              fillOpacity="0.28"
              stroke="#69B1FF"
              strokeOpacity="0.3"
              strokeWidth="0.7"
            />
            <polygon
              points="0,-14 20,0 0,14 -20,0"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.62"
              strokeWidth="1"
            />
          </g>
        </g>

        <g opacity="0.35">
          <polygon
            points="-98,-42 -90,-37 -98,-32 -106,-37"
            fill="#91CAFF"
            fillOpacity="0.5"
            stroke="#69B1FF"
            strokeWidth="0.5"
            strokeOpacity="0.4"
          />
          <polygon
            points="98,-38 106,-33 98,-28 90,-33"
            fill="#91CAFF"
            fillOpacity="0.5"
            stroke="#69B1FF"
            strokeWidth="0.5"
            strokeOpacity="0.4"
          />
          <polygon points="-88,48 -80,53 -88,58 -96,53" fill="#B7D9FF" fillOpacity="0.4" />
          <polygon points="90,44 98,49 90,54 82,49" fill="#B7D9FF" fillOpacity="0.4" />
        </g>

        <g transform="translate(0 6)" filter={`url(#${p}-core-glow)`}>
          <polygon points="0,-24 38,0 0,24 -38,0" fill={`url(#${p}-solid-left)`} />
          <polygon points="38,0 0,24 0,56 38,32" fill={`url(#${p}-solid-right)`} />
          <polygon points="0,-24 38,0 0,56 -38,32" fill={`url(#${p}-solid-top)`} />
          <polygon
            points="0,-24 38,0"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.75"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle
            className={withPulse ? logoStyles.sparkPulse : undefined}
            cx="-8"
            cy="-20"
            r="4.5"
            fill="#FFFFFF"
            fillOpacity="0.92"
          />
        </g>

        <g transform="translate(0 -44)">
          <polygon
            points="0,-20 32,0 0,20 -32,0"
            fill={`url(#${p}-glass-top)`}
            fillOpacity="0.55"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <polygon
            points="32,0 0,20 0,46 32,26"
            fill={`url(#${p}-glass-right)`}
            fillOpacity="0.38"
            stroke="#91CAFF"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
          <polygon
            points="0,-20 32,0 0,46 -32,26"
            fill={`url(#${p}-glass-left)`}
            fillOpacity="0.3"
            stroke="#69B1FF"
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />
          <polygon
            points="0,-20 32,0 0,20 -32,0"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.72"
            strokeWidth="0.85"
          />
        </g>

        <g transform="translate(0 18)" opacity="0.28">
          <polygon
            points="0,-10 16,0 0,10 -16,0"
            fill="none"
            stroke="#91CAFF"
            strokeOpacity="0.5"
            strokeWidth="0.7"
          />
        </g>
      </g>
    </>
  );
}
