/**
 * 登录 / 注册左栏共用：与 LoginPage 视觉 100% 一致的叉车 3D 主插画
 */

function FloatingGearMini({ x, y, r, opacity }: { x: number; y: number; r: number; opacity: number }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity} fill="none" stroke="rgba(130, 168, 210, 0.5)" strokeWidth="0.9">
      <circle r={r} />
      <circle r={r * 0.36} />
      <path d={`M0 ${-r}v${r * 0.42}M0 ${r * 0.42}v${r * 0.42}M${-r} 0h${r * 0.42}M${r * 0.42} 0h${r * 0.42}`} />
    </g>
  );
}

export default function ForkliftHeroIllustration() {
  return (
    <svg
      viewBox="0 0 720 440"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
      style={{
        width: '100%',
        maxWidth: 720,
        height: 'auto',
        maxHeight: 'min(58vh, 460px)',
        display: 'block',
      }}
    >
      <defs>
        <linearGradient id="refLiftBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f2f8ff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#d8eafc" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#b8d4f0" stopOpacity="0.48" />
        </linearGradient>
        <linearGradient id="refLiftMast" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#eef6ff" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#a8c4e6" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="refLiftFork" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#c4ddf4" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="refLiftCrate" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fbff" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#b8d2ee" stopOpacity="0.42" />
        </linearGradient>
        <radialGradient id="refLiftGround" cx="32%" cy="48%" r="78%">
          <stop offset="0%" stopColor="rgba(255, 224, 180, 0.38)" />
          <stop offset="28%" stopColor="rgba(200, 224, 246, 0.42)" />
          <stop offset="72%" stopColor="rgba(140, 184, 220, 0.28)" />
          <stop offset="100%" stopColor="rgba(120, 168, 204, 0.08)" />
        </radialGradient>
        <filter id="refLiftSoftShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="b" />
          <feOffset in="b" dy="6" result="o" />
          <feFlood floodColor="#5a7ca8" floodOpacity="0.14" result="f" />
          <feComposite in="f" in2="o" operator="in" result="s" />
          <feMerge>
            <feMergeNode in="s" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="720" height="440" fill="rgba(230, 244, 252, 0.06)" />

      <FloatingGearMini x={56} y={72} r={18} opacity={0.28} />
      <FloatingGearMini x={640} y={96} r={14} opacity={0.24} />
      <FloatingGearMini x={620} y={280} r={20} opacity={0.2} />
      <FloatingGearMini x={100} y={320} r={12} opacity={0.22} />
      <FloatingGearMini x={520} y={48} r={10} opacity={0.26} />

      <g opacity="0.12" transform="translate(32 132)">
        <path
          d="M24 148 L24 108 Q28 84 52 78 L228 70 Q258 66 274 86 L288 148 Z"
          fill="rgba(160, 198, 236, 0.55)"
        />
        <rect x="278" y="24" width="10" height="128" rx="2" fill="rgba(180, 210, 240, 0.5)" />
      </g>

      <ellipse cx="360" cy="382" rx="290" ry="34" fill="url(#refLiftGround)" />
      <ellipse cx="360" cy="378" rx="268" ry="26" fill="rgba(110, 158, 200, 0.12)" />

      <g filter="url(#refLiftSoftShadow)" transform="translate(88 52)">
        <path
          d="M28 252 L28 184 Q32 148 64 140 L286 126 Q322 122 342 152 L362 252 Z"
          fill="url(#refLiftBody)"
          stroke="rgba(130, 172, 212, 0.4)"
          strokeWidth="1.15"
        />
        <rect x="36" y="184" width="56" height="78" rx="10" fill="rgba(228, 240, 252, 0.52)" stroke="rgba(150, 188, 224, 0.36)" strokeWidth="1" />
        <path
          d="M204 132 L310 120 L320 212 L204 224 Z"
          fill="rgba(252, 254, 255, 0.55)"
          stroke="rgba(150, 188, 220, 0.34)"
          strokeWidth="1"
        />
        <rect x="338" y="44" width="18" height="212" rx="4" fill="url(#refLiftMast)" stroke="rgba(130, 168, 208, 0.38)" strokeWidth="1" />
        <rect x="362" y="44" width="12" height="212" rx="3" fill="rgba(236, 244, 252, 0.4)" stroke="rgba(130, 168, 208, 0.26)" strokeWidth="0.9" />
        <path
          d="M378 196 L520 172 L524 186 L382 210 Z"
          fill="url(#refLiftFork)"
          stroke="rgba(140, 180, 218, 0.42)"
          strokeWidth="1"
        />
        <path
          d="M378 214 L518 192 L522 206 L382 228 Z"
          fill="url(#refLiftFork)"
          stroke="rgba(140, 180, 218, 0.38)"
          strokeWidth="1"
        />
        <g transform="translate(400 118)">
          <path d="M0 18 L48 0 L96 14 L48 32 Z" fill="rgba(220, 236, 250, 0.55)" stroke="rgba(140, 176, 210, 0.38)" strokeWidth="0.9" />
          <path d="M0 18 L0 42 L48 58 L48 32 Z" fill="rgba(200, 224, 246, 0.45)" stroke="rgba(130, 168, 200, 0.32)" strokeWidth="0.85" />
          <path d="M48 32 L48 58 L96 44 L96 14 Z" fill="rgba(180, 212, 240, 0.42)" stroke="rgba(130, 168, 200, 0.3)" strokeWidth="0.85" />
          <path
            d="M18 -42 L78 -22 L78 8 L18 -12 Z"
            fill="url(#refLiftCrate)"
            stroke="rgba(130, 170, 210, 0.36)"
            strokeWidth="0.9"
          />
          <path
            d="M18 -12 L18 8 L78 28 L78 8 Z"
            fill="rgba(210, 230, 248, 0.48)"
            stroke="rgba(130, 170, 210, 0.32)"
            strokeWidth="0.85"
          />
          <path
            d="M78 -22 L118 -6 L118 22 L78 8 Z"
            fill="rgba(190, 220, 246, 0.42)"
            stroke="rgba(130, 170, 210, 0.28)"
            strokeWidth="0.85"
          />
        </g>
        <circle cx="96" cy="256" r="30" fill="rgba(240, 248, 255, 0.62)" stroke="rgba(140, 178, 214, 0.38)" strokeWidth="1.1" />
        <circle cx="96" cy="256" r="12" fill="rgba(205, 226, 246, 0.52)" />
        <circle cx="288" cy="258" r="26" fill="rgba(240, 248, 255, 0.58)" stroke="rgba(140, 178, 214, 0.34)" strokeWidth="1" />
        <circle cx="288" cy="258" r="10" fill="rgba(205, 226, 246, 0.48)" />
      </g>

      <g transform="translate(588 248)" opacity="0.55">
        <circle r="24" fill="rgba(244, 250, 255, 0.5)" stroke="rgba(140, 178, 214, 0.38)" strokeWidth="1" />
        <circle r="10" fill="rgba(215, 232, 248, 0.45)" stroke="rgba(130, 168, 208, 0.32)" strokeWidth="0.9" />
        <circle r="4" fill="rgba(185, 212, 240, 0.38)" />
      </g>
    </svg>
  );
}
