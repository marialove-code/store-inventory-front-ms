import layout from './authPageLayout.module.css';

/**
 * 登录 / 注册页背景
 * 浅蓝白渐变 + 淡网格 + 半透明几何立方体（轻量化 SVG）
 */
export default function AuthPageBackground() {
  return (
    <div className={layout.bgDecor} aria-hidden="true">
      <div className={layout.bgAmbient} />
      <div className={layout.bgOrbs} />
      <div className={layout.bgGrid} />
      <svg
        className={layout.bgCubes}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 左上 · 半透明线框立方体群 */}
        <g opacity="0.14" transform="translate(80 120)">
          <path
            d="M0 24 L28 10 L56 24 L28 38 Z"
            fill="rgba(22,119,255,0.08)"
            stroke="#1677ff"
            strokeWidth="0.8"
          />
          <path d="M28 10 L28 38 L56 24" fill="none" stroke="#1677ff" strokeWidth="0.7" opacity="0.6" />
          <path d="M0 24 L0 52 L28 66 L28 38" fill="none" stroke="#3b82ff" strokeWidth="0.65" opacity="0.5" />
          <g transform="translate(72 48) scale(0.85)" opacity="0.9">
            <path
              d="M0 20 L22 8 L44 20 L22 32 Z"
              fill="rgba(22,119,255,0.06)"
              stroke="#1677ff"
              strokeWidth="0.7"
            />
            <path d="M22 8 L22 32 L44 20" fill="none" stroke="#1677ff" strokeWidth="0.6" />
          </g>
        </g>
        {/* 右下 · 装饰立方 */}
        <g opacity="0.12" transform="translate(1180 580)">
          <path
            d="M0 28 L32 12 L64 28 L32 44 Z"
            fill="rgba(22,119,255,0.07)"
            stroke="#1677ff"
            strokeWidth="0.75"
          />
          <path d="M32 12 L32 44 L64 28" fill="none" stroke="#3b82ff" strokeWidth="0.65" />
          <path d="M0 28 L0 56 L32 72 L32 44" fill="none" stroke="#1677ff" strokeWidth="0.6" opacity="0.55" />
        </g>
        {/* 右上 · 轻量节点连线 */}
        <g opacity="0.1" stroke="#1677ff" strokeWidth="0.7" fill="none">
          <path d="M1100 80 H1240 V200 M1240 80 L1320 140" />
          <circle cx="1240" cy="200" r="2" fill="#1677ff" fillOpacity="0.35" />
          <circle cx="1320" cy="140" r="1.5" fill="#3b82ff" fillOpacity="0.3" />
        </g>
        {/* 左下 · 淡线 */}
        <g opacity="0.08" stroke="#1677ff" strokeWidth="0.65" fill="none">
          <path d="M60 680 L200 600 L340 680" />
        </g>
      </svg>
    </div>
  );
}
