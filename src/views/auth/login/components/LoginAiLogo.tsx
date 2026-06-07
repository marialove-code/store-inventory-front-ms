import { useId } from 'react';
import { motion } from 'framer-motion';

type LoginAiLogoProps = {
  size?: 'lg' | 'sm';
  className?: string;
};

const CX = 140;
const CY = 128;
const R_MAIN = 76;
const R_FRAME = 94;
const R_FRAME_OUT = 108;
/** 外层渐隐六边形（半径递增、透明度递减） */
const FADE_RINGS = [
  { r: 116, opacity: 0.12, width: 0.75 },
  { r: 124, opacity: 0.05, width: 0.55 },
];
const R_INNER = 50;
const R_MID = 63;

/** 尖顶正六边形顶点（从顶部顶点顺时针） */
function hexPoints(cx: number, cy: number, radius: number): string {
  return hexVertices(cx, cy, radius)
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');
}

function hexVertices(cx: number, cy: number, radius: number): [number, number][] {
  return Array.from({ length: 6 }, (_, i) => {
    const rad = ((-90 + i * 60) * Math.PI) / 180;
    return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)] as [number, number];
  });
}

function hexEdgeMidpoints(vertices: [number, number][]): [number, number][] {
  return vertices.map((v, i) => {
    const next = vertices[(i + 1) % vertices.length];
    return [(v[0] + next[0]) / 2, (v[1] + next[1]) / 2];
  });
}

const HEX_MAIN = hexPoints(CX, CY, R_MAIN);
const HEX_FRAME = hexPoints(CX, CY, R_FRAME);
const HEX_FRAME_OUT = hexPoints(CX, CY, R_FRAME_OUT);
const HEX_INNER = hexPoints(CX, CY, R_INNER);
const HEX_MID = hexPoints(CX, CY, R_MID);
const MAIN_VERTICES = hexVertices(CX, CY, R_MAIN);
const EDGE_MIDPOINTS = hexEdgeMidpoints(MAIN_VERTICES);

const TEXT_PROPS = {
  textAnchor: 'middle' as const,
  dominantBaseline: 'central' as const,
  fontWeight: '700',
  fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif",
};

/** ZL 字标 — 与六边形同色域一体渲染 */
function ZlMark({ large, uid }: { large: boolean; uid: string }) {
  const fontSize = large ? 58 : 28;
  const letterSpacing = large ? 5 : 2;
  const y = large ? CY - 1 : CY;
  const dx = letterSpacing / 2;
  const shared = { x: CX, y, dx, fontSize, letterSpacing, ...TEXT_PROPS };

  return (
    <g aria-hidden>
      {/* 压印暗影 */}
      <text {...shared} y={y + 1.5} fill="rgba(15,23,42,0.28)">
        ZL
      </text>
      {/* 主体 — 渐变填充 + 细描边，与六边形高光一致 */}
      <text
        {...shared}
        fill={`url(#${uid}-textGrad)`}
        stroke="rgba(255,255,255,0.32)"
        strokeWidth="0.7"
        paintOrder="stroke fill"
      >
        ZL
      </text>
    </g>
  );
}

/** 核心六边形 Logo（ZL） */
export function LoginAiLogo({ size = 'lg', className }: LoginAiLogoProps) {
  const uid = useId().replace(/:/g, '');
  const isLarge = size === 'lg';

  return (
    <motion.div
      className={className}
      animate={
        isLarge
          ? { y: [0, -7, 0], scale: [1, 1.015, 1] }
          : { y: [0, -2, 0] }
      }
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
        aria-label="智联技术实验室 Logo"
        style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}
      >
        <defs>
          <clipPath id={`${uid}-hexClip`}>
            <polygon points={HEX_MAIN} />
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

        {/* 外层渐隐六边形 — 逐层变淡 */}
        {FADE_RINGS.map((ring, i) => (
          <motion.polygon
            key={ring.r}
            points={hexPoints(CX, CY, ring.r)}
            stroke={`rgba(105,177,255,${ring.opacity})`}
            strokeWidth={ring.width}
            fill="none"
            animate={{ opacity: i === 0 ? [0.45, 0.85, 0.45] : [0.2, 0.5, 0.2] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
          />
        ))}

        {/* 最外虚线环 — 缓慢旋转 */}
        <motion.g
          style={{ transformOrigin: `${CX}px ${CY}px` }}
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          <polygon
            points={HEX_FRAME_OUT}
            stroke="rgba(22,119,255,0.18)"
            strokeWidth="1"
            strokeDasharray="6 10"
            fill="none"
          />
        </motion.g>

        {/* 外框 — 呼吸 + 反向旋转虚线层 */}
        <motion.polygon
          points={HEX_FRAME}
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
          <polygon
            points={HEX_FRAME}
            stroke="rgba(105,177,255,0.3)"
            strokeWidth="0.8"
            strokeDasharray="3 14"
            fill="none"
          />
        </motion.g>

        {/* 底部悬浮投影 */}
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

        {/* 六边形主体 + ZL 同一裁剪层 */}
        <g clipPath={`url(#${uid}-hexClip)`}>
          <polygon points={HEX_MAIN} fill={`url(#${uid}-hex)`} />
          <polygon points={HEX_MAIN} fill={`url(#${uid}-hexLight)`} />
          <polygon points={HEX_MAIN} fill={`url(#${uid}-sheen)`} />

          {[0, 1.4].map((delay) => (
            <motion.circle
              key={delay}
              cx={CX}
              cy={CY}
              fill="none"
              stroke="rgba(105,177,255,0.38)"
              strokeWidth="0.8"
              initial={{ r: 18, opacity: 0.5 }}
              animate={{ r: [18, 68], opacity: [0.45, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, delay, ease: 'easeOut' }}
            />
          ))}

          <motion.polygon
            points={HEX_INNER}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="0.9"
            strokeDasharray="5 7"
            animate={{ strokeDashoffset: [0, -24] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          />
          <motion.polygon
            points={HEX_MID}
            stroke="rgba(105,177,255,0.16)"
            strokeWidth="0.6"
            strokeDasharray="2 8"
            animate={{ strokeDashoffset: [0, 20] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
          />
          {MAIN_VERTICES.map(([x, y], i) => (
            <line
              key={i}
              x1={CX}
              y1={CY}
              x2={x}
              y2={y}
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="0.7"
            />
          ))}

          {/* 准星留白，不遮挡 ZL */}
          <line x1={CX - 34} y1={CY} x2={CX - 20} y2={CY} stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" />
          <line x1={CX + 20} y1={CY} x2={CX + 34} y2={CY} stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" />
          <line x1={CX} y1={CY - 34} x2={CX} y2={CY - 20} stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" />
          <line x1={CX} y1={CY + 20} x2={CX} y2={CY + 34} stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" />

          <motion.line
            x1={CX - 58}
            y1={0}
            x2={CX + 58}
            y2={0}
            stroke="rgba(212,232,255,0.32)"
            strokeWidth="1.2"
            animate={{ y1: [58, 198], y2: [58, 198] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.line
            x1={CX - 58}
            y1={0}
            x2={CX + 58}
            y2={0}
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="4"
            animate={{ y1: [58, 198], y2: [58, 198] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />

          <ZlMark large={isLarge} uid={uid} />
        </g>

        <polygon
          points={HEX_MAIN}
          fill="none"
          stroke="rgba(255,255,255,0.58)"
          strokeWidth="1.8"
          filter={`url(#${uid}-softGlow)`}
        />
        <polygon points={HEX_MAIN} fill="none" stroke="rgba(184,218,255,0.22)" strokeWidth="0.8" />

        {MAIN_VERTICES.map(([x, y], i) => (
          <motion.g key={i} filter={`url(#${uid}-nodeGlow)`}>
            <motion.circle
              cx={x}
              cy={y}
              r={isLarge ? 4 : 2.5}
              fill="rgba(105,177,255,0.2)"
              animate={{ r: [isLarge ? 4 : 2.5, isLarge ? 7 : 4, isLarge ? 4 : 2.5], opacity: [0.2, 0, 0.2] }}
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

        {EDGE_MIDPOINTS.map(([x, y], i) => (
          <motion.rect
            key={i}
            x={x - 2}
            y={y - 2}
            width="4"
            height="4"
            fill="rgba(212,232,255,0.8)"
            transform={`rotate(${i * 60} ${x} ${y})`}
            animate={{ opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.15 + 0.5, ease: 'easeInOut' }}
          />
        ))}
      </svg>
    </motion.div>
  );
}
