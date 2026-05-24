export type LogoCubePathsProps = {
  idPrefix: string;
  /** minimal：角标 / favicon；default：登录主视觉 / 品牌展示 */
  variant?: 'default' | 'minimal';
  showSceneDecor?: boolean;
  glowClassName?: string;
  sparkClassName?: string;
  outerFrameClassName?: string;
  floatBlockAClassName?: string;
  floatBlockBClassName?: string;
  floatBlockCClassName?: string;
  floatBlockDClassName?: string;
  particleClassName?: string;
  platformClassName?: string;
  glassCapClassName?: string;
  lightFlowClassName?: string;
  holoScanClassName?: string;
};

/** 等距玻璃迷你立方体 */
function MiniCube({
  p,
  tx,
  ty,
  scale = 1,
  opacity = 0.86,
  className,
}: {
  p: string;
  tx: number;
  ty: number;
  scale?: number;
  opacity?: number;
  className?: string;
}) {
  return (
    <g className={className}>
      <g transform={`translate(${tx} ${ty}) scale(${scale})`} opacity={opacity}>
        <polygon
          points="0,-9 14,0 0,9 -14,0"
          fill={`url(#${p}-glass-top)`}
          fillOpacity="0.4"
          stroke="#FFFFFF"
          strokeOpacity="0.48"
          strokeWidth="0.5"
        />
        <polygon
          points="14,0 0,9 0,18 14,9"
          fill={`url(#${p}-glass-right)`}
          fillOpacity="0.26"
          stroke="#5EA8FF"
          strokeOpacity="0.22"
          strokeWidth="0.45"
        />
        <polygon
          points="0,-9 14,0 0,18 -14,9"
          fill={`url(#${p}-glass-left)`}
          fillOpacity="0.18"
          stroke="#3B82FF"
          strokeOpacity="0.18"
          strokeWidth="0.45"
        />
      </g>
    </g>
  );
}

/**
 * 企业 AI 云基础设施 Logo · 等距玻璃立方体
 */
export function LogoCubePaths({
  idPrefix: p,
  variant = 'default',
  showSceneDecor = false,
  glowClassName,
  sparkClassName,
  outerFrameClassName,
  floatBlockAClassName,
  floatBlockBClassName,
  floatBlockCClassName,
  floatBlockDClassName,
  particleClassName,
  platformClassName,
  glassCapClassName,
  lightFlowClassName,
  holoScanClassName,
}: LogoCubePathsProps) {
  const isMinimal = variant === 'minimal';

  return (
    <>
      <defs>
        <linearGradient id={`${p}-solid-top`} x1="26%" y1="0%" x2="74%" y2="100%">
          <stop offset="0%" stopColor="#5EA8FF" />
          <stop offset="100%" stopColor="#3B82FF" />
        </linearGradient>
        <linearGradient id={`${p}-solid-left`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B82FF" />
          <stop offset="100%" stopColor="#1E5EFF" />
        </linearGradient>
        <linearGradient id={`${p}-solid-right`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5EA8FF" />
          <stop offset="100%" stopColor="#1E5EFF" />
        </linearGradient>
        <linearGradient id={`${p}-glass-top`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#5EA8FF" stopOpacity="0.24" />
        </linearGradient>
        <linearGradient id={`${p}-glass-left`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#3B82FF" stopOpacity="0.11" />
        </linearGradient>
        <linearGradient id={`${p}-glass-right`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4E8FF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#3B82FF" stopOpacity="0.09" />
        </linearGradient>
        <linearGradient id={`${p}-frame-stroke`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5EA8FF" stopOpacity="0.5" />
          <stop offset="50%" stopColor="#3B82FF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#1E5EFF" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id={`${p}-inner-glow`} cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#5EA8FF" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#3B82FF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#1E5EFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${p}-core-hot`} cx="42%" cy="34%" r="56%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#1E5EFF" stopOpacity="0" />
        </radialGradient>
        <filter id={`${p}-core-glow`} x="-42%" y="-42%" width="184%" height="184%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`${p}-soft-blur`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="0.9" />
        </filter>
        <linearGradient id={`${p}-holo-beam`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5EA8FF" stopOpacity="0" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#3B82FF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1E5EFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {showSceneDecor && !isMinimal && (
        <g opacity="0.18" aria-hidden="true">
          <line x1="118" y1="108" x2="158" y2="128" stroke="#3B82FF" strokeWidth="0.55" strokeOpacity="0.35" />
          <line x1="282" y1="108" x2="242" y2="128" stroke="#3B82FF" strokeWidth="0.55" strokeOpacity="0.35" />
          <line x1="200" y1="68" x2="200" y2="94" stroke="#5EA8FF" strokeWidth="0.5" strokeOpacity="0.28" />
        </g>
      )}

      <g transform="translate(200 130)">
        {/* 分层底座 */}
        <g className={platformClassName}>
          {!isMinimal && (
            <polygon
              points="0,34 82,66 0,98 -82,66"
              fill="#1E5EFF"
              fillOpacity="0.03"
              stroke="#5EA8FF"
              strokeOpacity="0.1"
              strokeWidth="0.5"
            />
          )}
          <polygon
            points="0,22 68,54 0,86 -68,54"
            fill="#1E5EFF"
            fillOpacity="0.045"
            stroke="#5EA8FF"
            strokeOpacity="0.13"
            strokeWidth="0.55"
          />
        </g>

        <ellipse
          className={glowClassName}
          cx="0"
          cy="5"
          rx={isMinimal ? 48 : 56}
          ry={isMinimal ? 38 : 44}
          fill={`url(#${p}-inner-glow)`}
        />

        {/* 透明外框立方体 */}
        {!isMinimal && (
          <g className={outerFrameClassName} opacity="0.65">
            <polygon
              points="0,-40 54,0 0,40 -54,0"
              fill="none"
              stroke={`url(#${p}-frame-stroke)`}
              strokeWidth="0.75"
              strokeOpacity="0.45"
            />
            <path
              d="M54 0 L0 40 L0 74 L54 34 Z"
              fill="none"
              stroke="#3B82FF"
              strokeOpacity="0.2"
              strokeWidth="0.6"
            />
            <path
              d="M0 -40 L54 0 L0 74 L-54 34 Z"
              fill="none"
              stroke="#5EA8FF"
              strokeOpacity="0.18"
              strokeWidth="0.6"
            />
            <path
              d="M-54 0 L0 40 L0 74 L-54 34 Z"
              fill="none"
              stroke="#3B82FF"
              strokeOpacity="0.16"
              strokeWidth="0.55"
            />
            <polygon
              points="0,-40 54,0 0,40 -54,0"
              fill={`url(#${p}-glass-top)`}
              fillOpacity="0.05"
            />
            <polygon
              className={holoScanClassName}
              points="0,-40 54,0 0,40 -54,0"
              fill={`url(#${p}-holo-beam)`}
              fillOpacity="0.12"
            />
          </g>
        )}

        {/* 全息光流 · 沿立方棱线缓慢流动 */}
        {!isMinimal && (
          <g className={lightFlowClassName} aria-hidden="true">
            <path
              d="M0,-40 L54,0 L0,40 L-54,0 Z"
              fill="none"
              stroke="#5EA8FF"
              strokeWidth="0.65"
              strokeOpacity="0.28"
              strokeLinecap="round"
            />
            <path
              d="M54,0 L0,40 L0,74 L54,34"
              fill="none"
              stroke="#3B82FF"
              strokeWidth="0.55"
              strokeOpacity="0.22"
              strokeLinecap="round"
            />
            <path
              d="M-54,0 L0,40 L0,74 L-54,34"
              fill="none"
              stroke="#1E5EFF"
              strokeWidth="0.55"
              strokeOpacity="0.2"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* 浮动数据模块（仅 default，对称 4 点） */}
        {!isMinimal && (
          <>
            <MiniCube p={p} tx={-72} ty={42} scale={0.9} className={floatBlockAClassName} />
            <MiniCube p={p} tx={76} ty={44} scale={0.86} className={floatBlockBClassName} />
            <MiniCube p={p} tx={-58} ty={-48} scale={0.76} opacity={0.8} className={floatBlockCClassName} />
            <MiniCube p={p} tx={64} ty={-46} scale={0.78} opacity={0.82} className={floatBlockDClassName} />
          </>
        )}

        {/* 顶层全息玻璃舱 */}
        <g className={glassCapClassName} transform="translate(0 -40)" opacity="0.92">
          <polygon
            points="0,-18 26,0 0,18 -26,0"
            fill={`url(#${p}-glass-top)`}
            fillOpacity="0.5"
            stroke="#FFFFFF"
            strokeOpacity="0.52"
            strokeWidth="0.65"
          />
          <polygon
            points="26,0 0,18 0,40 26,22"
            fill={`url(#${p}-glass-right)`}
            fillOpacity="0.3"
            stroke="#5EA8FF"
            strokeOpacity="0.26"
            strokeWidth="0.55"
          />
          <polygon
            points="0,-18 26,0 0,40 -26,22"
            fill={`url(#${p}-glass-left)`}
            fillOpacity="0.22"
            stroke="#3B82FF"
            strokeOpacity="0.2"
            strokeWidth="0.55"
          />
        </g>

        {/* 发光核心立方体 */}
        <g transform="translate(0 4)" filter={`url(#${p}-core-glow)`}>
          <polygon points="0,-27 40,0 0,27 -40,0" fill={`url(#${p}-solid-left)`} />
          <polygon points="40,0 0,27 0,52 40,25" fill={`url(#${p}-solid-right)`} />
          <polygon points="0,-27 40,0 0,52 -40,25" fill={`url(#${p}-solid-top)`} />
          <polygon points="0,-27 40,0 0,52 -40,25" fill={`url(#${p}-core-hot)`} fillOpacity="0.32" />
          <polygon
            points="0,-27 40,0"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <circle
            className={sparkClassName}
            cx="-7"
            cy="-23"
            r="2.8"
            fill="#FFFFFF"
            fillOpacity="0.78"
          />
        </g>

        {/* 环境微粒 */}
        {!isMinimal && (
          <g className={particleClassName} filter={`url(#${p}-soft-blur)`} aria-hidden="true">
            <circle cx="-48" cy="-26" r="1.2" fill="#5EA8FF" fillOpacity="0.4" />
            <circle cx="44" cy="-30" r="1" fill="#3B82FF" fillOpacity="0.35" />
            <circle cx="-32" cy="16" r="0.9" fill="#5EA8FF" fillOpacity="0.3" />
          </g>
        )}
      </g>
    </>
  );
}
