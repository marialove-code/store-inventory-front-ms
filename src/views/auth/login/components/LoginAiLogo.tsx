import { useId } from 'react';
import { motion } from 'framer-motion';
import { APP_TITLE } from '@/constants';

type LoginAiLogoProps = {
  size?: 'lg' | 'sm';
  className?: string;
};

const CX = 140;
const CY = 128;
const R_MAIN = 76;
const R_FRAME = 94;
const R_FRAME_OUT = 108;
const FADE_RINGS = [
  { r: 116, opacity: 0.12, width: 0.75 },
  { r: 124, opacity: 0.05, width: 0.55 },
];
const R_INNER = 50;
const R_MID = 63;

/** 左半完整图案透明度（与右侧同款，仅变浅） */
const GHOST_FILL_OPACITY = 0.16;

function circleOrbitPoints(cx: number, cy: number, radius: number, count = 8): [number, number][] {
  return Array.from({ length: count }, (_, i) => {
    const rad = (( -90 + i * (360 / count)) * Math.PI) / 180;
    return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)] as [number, number];
  });
}

/** 正面兔脸：左半同款浅图案，右半清晰 */
function RabbitMark({ uid }: { uid: string }) {
  const shiftY = 10;
  const faceCy = CY + 4 + shiftY;
  const earCy = CY - 42 + shiftY;
  const earInnerCy = CY - 38 + shiftY;
  const eyeCy = CY + shiftY;
  const noseCy = CY + 18 + shiftY;

  const face = (
    <>
      <ellipse
        cx={CX - 20}
        cy={earCy}
        rx={11}
        ry={28}
        fill={`url(#${uid}-textGrad)`}
        transform={`rotate(-12 ${CX - 20} ${earCy})`}
      />
      <ellipse
        cx={CX + 20}
        cy={earCy}
        rx={11}
        ry={28}
        fill={`url(#${uid}-textGrad)`}
        transform={`rotate(12 ${CX + 20} ${earCy})`}
      />
      <ellipse
        cx={CX - 18}
        cy={earInnerCy}
        rx={5}
        ry={15}
        fill="rgba(255,255,255,0.18)"
        transform={`rotate(-12 ${CX - 18} ${earInnerCy})`}
      />
      <ellipse
        cx={CX + 22}
        cy={earInnerCy}
        rx={5}
        ry={15}
        fill="rgba(255,255,255,0.22)"
        transform={`rotate(12 ${CX + 22} ${earInnerCy})`}
      />
      <ellipse cx={CX} cy={faceCy} rx={36} ry={34} fill={`url(#${uid}-textGrad)`} />
      <ellipse
        cx={CX}
        cy={faceCy}
        rx={36}
        ry={34}
        fill="none"
        stroke="rgba(255,255,255,0.24)"
        strokeWidth="1.2"
      />
      <circle cx={CX - 15} cy={eyeCy} r={3.8} fill="rgba(15,23,42,0.34)" />
      <circle cx={CX - 13.5} cy={eyeCy - 1.5} r={1.1} fill="rgba(255,255,255,0.82)" />
      <circle cx={CX + 15} cy={eyeCy} r={3.8} fill="rgba(15,23,42,0.34)" />
      <circle cx={CX + 16.5} cy={eyeCy - 1.5} r={1.1} fill="rgba(255,255,255,0.82)" />
      <ellipse cx={CX} cy={noseCy} rx={3.2} ry={2.5} fill="rgba(255,255,255,0.62)" />
    </>
  );

  return (
    <g aria-hidden>
      <g clipPath={`url(#${uid}-clipLeft)`} opacity={GHOST_FILL_OPACITY}>
        {face}
      </g>
      <g clipPath={`url(#${uid}-clipRight)`}>{face}</g>
      <line
        x1={CX}
        y1={CY - 62}
        x2={CX}
        y2={CY + 54}
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="0.8"
      />
    </g>
  );
}

/** 圆形主背景层 */
function CircleBody({ uid }: { uid: string }) {
  const bodyFill = (
    <>
      <circle cx={CX} cy={CY} r={R_MAIN} fill={`url(#${uid}-hex)`} />
      <circle cx={CX} cy={CY} r={R_MAIN} fill={`url(#${uid}-hexLight)`} />
      <circle cx={CX} cy={CY} r={R_MAIN} fill={`url(#${uid}-sheen)`} />
    </>
  );

  const bodyGhost = (
    <>
      {bodyFill}
      <circle
        cx={CX}
        cy={CY}
        r={R_INNER}
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.9"
        strokeDasharray="5 7"
      />
      <circle
        cx={CX}
        cy={CY}
        r={R_MID}
        fill="none"
        stroke="rgba(105,177,255,0.14)"
        strokeWidth="0.6"
        strokeDasharray="2 8"
      />
    </>
  );

  const bodyFx = (
    <>
      {[0, 1.4].map((delay) => (
        <motion.circle
          key={delay}
          cx={CX}
          cy={CY}
          fill="none"
          stroke="rgba(105,177,255,0.38)"
          strokeWidth="0.8"
          initial={{ r: 18, opacity: 0.5 }}
          animate={{ r: [18, R_MAIN], opacity: [0.45, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, delay, ease: 'easeOut' }}
        />
      ))}
      <motion.circle
        cx={CX}
        cy={CY}
        r={R_INNER}
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="0.9"
        strokeDasharray="5 7"
        animate={{ strokeDashoffset: [0, -24] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
      />
      <motion.circle
        cx={CX}
        cy={CY}
        r={R_MID}
        fill="none"
        stroke="rgba(105,177,255,0.16)"
        strokeWidth="0.6"
        strokeDasharray="2 8"
        animate={{ strokeDashoffset: [0, 20] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
      />
      <motion.line
        x1={CX - R_MAIN}
        x2={CX + R_MAIN}
        stroke="rgba(212,232,255,0.32)"
        strokeWidth="1.2"
        initial={{ y1: CY - R_MAIN, y2: CY - R_MAIN }}
        animate={{ y1: [CY - R_MAIN, CY + R_MAIN], y2: [CY - R_MAIN, CY + R_MAIN] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
      />
    </>
  );

  return (
    <>
      <g clipPath={`url(#${uid}-clipLeft)`} opacity={GHOST_FILL_OPACITY}>
        {bodyGhost}
      </g>
      <g clipPath={`url(#${uid}-clipRight)`}>
        {bodyFill}
        {bodyFx}
      </g>
      <RabbitMark uid={uid} />
    </>
  );
}

/** 核心圆形 Logo（半只兔 · 左隐右清） */
export function LoginAiLogo({ size = 'lg', className }: LoginAiLogoProps) {
  const uid = useId().replace(/:/g, '');
  const isLarge = size === 'lg';
  const orbitMain = circleOrbitPoints(CX, CY, R_MAIN);
  const orbitFrame = circleOrbitPoints(CX, CY, R_FRAME, 12);

  return (
    <motion.div
      className={className}
      animate={isLarge ? { y: [0, -7, 0], scale: [1, 1.015, 1] } : { y: [0, -2, 0] }}
      transition={{
        duration: isLarge ? 4.5 : 3.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`${APP_TITLE} Logo`}
        style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}
      >
        <defs>
          <clipPath id={`${uid}-clipLeft`}>
            <rect x="0" y="0" width={CX} height="280" />
          </clipPath>
          <clipPath id={`${uid}-clipRight`}>
            <rect x={CX} y="0" width={CX} height="280" />
          </clipPath>
          <clipPath id={`${uid}-circleClip`}>
            <circle cx={CX} cy={CY} r={R_MAIN} />
          </clipPath>
          <linearGradient id={`${uid}-hex`} x1="74" y1="52" x2="206" y2="204" gradientUnits="userSpaceOnUse">
            <stop stopColor="#69B1FF" />
            <stop offset="0.38" stopColor="#5EA8FF" />
            <stop offset="0.72" stopColor="#3B82FF" />
            <stop offset="1" stopColor="#1677FF" />
          </linearGradient>
          <radialGradient id={`${uid}-hexLight`} cx="70%" cy="35%" r="58%" gradientUnits="objectBoundingBox">
            <stop stopColor="#E8F3FF" stopOpacity="0.5" />
            <stop offset="0.45" stopColor="#B8DAFF" stopOpacity="0.18" />
            <stop offset="1" stopColor="#3B82FF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-sheen`} x1="0.12" y1="0" x2="0.88" y2="1">
            <stop stopColor="#FFFFFF" stopOpacity="0.24" />
            <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0.07" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-textGrad`} x1="120" y1="100" x2="160" y2="158" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="0.55" stopColor="#EFF6FF" />
            <stop offset="1" stopColor="#BFDBFE" />
          </linearGradient>
          <radialGradient id={`${uid}-platform`} cx="50%" cy="50%" r="50%">
            <stop stopColor="#1677FF" stopOpacity="0.32" />
            <stop offset="1" stopColor="#1677FF" stopOpacity="0" />
          </radialGradient>
          <filter id={`${uid}-softGlow`} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={`${uid}-nodeGlow`} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {FADE_RINGS.map((ring, i) => (
          <motion.circle
            key={ring.r}
            cx={CX}
            cy={CY}
            r={ring.r}
            stroke={`rgba(105,177,255,${ring.opacity})`}
            strokeWidth={ring.width}
            fill="none"
            animate={{ opacity: i === 0 ? [0.45, 0.85, 0.45] : [0.2, 0.5, 0.2] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
          />
        ))}

        <motion.g
          style={{ transformOrigin: `${CX}px ${CY}px` }}
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx={CX}
            cy={CY}
            r={R_FRAME_OUT}
            stroke="rgba(22,119,255,0.18)"
            strokeWidth="1"
            strokeDasharray="6 10"
            fill="none"
          />
        </motion.g>

        <motion.circle
          cx={CX}
          cy={CY}
          r={R_FRAME}
          stroke="rgba(22,119,255,0.28)"
          strokeWidth="1.4"
          fill="rgba(22,119,255,0.04)"
          animate={{ opacity: [0.5, 0.95, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.g
          style={{ transformOrigin: `${CX}px ${CY}px` }}
          animate={{ rotate: -360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx={CX}
            cy={CY}
            r={R_FRAME}
            stroke="rgba(105,177,255,0.3)"
            strokeWidth="0.8"
            strokeDasharray="3 14"
            fill="none"
          />
        </motion.g>

        <ellipse
          cx={CX}
          cy={isLarge ? 238 : 234}
          rx={isLarge ? 76 : 44}
          ry={isLarge ? 13 : 7}
          fill={`url(#${uid}-platform)`}
        />
        <motion.ellipse
          cx={CX}
          cy={isLarge ? 236 : 232}
          rx={isLarge ? 58 : 34}
          ry={isLarge ? 9 : 5}
          fill="rgba(22,119,255,0.06)"
          stroke="rgba(105,177,255,0.28)"
          strokeWidth="1"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />

        <g clipPath={`url(#${uid}-circleClip)`}>
          <CircleBody uid={uid} />
        </g>

        {/* 左半圆描边 — 若隐若现 */}
        <g clipPath={`url(#${uid}-clipLeft)`} opacity={GHOST_FILL_OPACITY}>
          <circle
            cx={CX}
            cy={CY}
            r={R_MAIN}
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.4"
          />
        </g>
        {/* 右半圆描边 — 清晰 */}
        <g clipPath={`url(#${uid}-clipRight)`}>
          <circle
            cx={CX}
            cy={CY}
            r={R_MAIN}
            fill="none"
            stroke="rgba(255,255,255,0.58)"
            strokeWidth="1.8"
            filter={`url(#${uid}-softGlow)`}
          />
          <circle cx={CX} cy={CY} r={R_MAIN} fill="none" stroke="rgba(184,218,255,0.22)" strokeWidth="0.8" />
        </g>

        {orbitMain.map(([x, y], i) => (
          <motion.g key={`m-${i}`} filter={`url(#${uid}-nodeGlow)`}>
            <motion.circle
              cx={x}
              cy={y}
              r={isLarge ? 4 : 2.5}
              fill="rgba(105,177,255,0.2)"
              animate={{
                r: [isLarge ? 4 : 2.5, isLarge ? 7 : 4, isLarge ? 4 : 2.5],
                opacity: [0.2, 0, 0.2],
              }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2, ease: 'easeOut' }}
            />
            <motion.circle
              cx={x}
              cy={y}
              r={isLarge ? 3 : 2}
              fill="#FFFFFF"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
            />
          </motion.g>
        ))}

        {orbitFrame.map(([x, y], i) => (
          <motion.circle
            key={`f-${i}`}
            cx={x}
            cy={y}
            r={2}
            fill="rgba(212,232,255,0.8)"
            animate={{ opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.12 + 0.5, ease: 'easeInOut' }}
          />
        ))}
      </svg>
    </motion.div>
  );
}
