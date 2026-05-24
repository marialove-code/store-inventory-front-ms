import React from 'react';

export type LogoCubePathsProps = {
  idPrefix: string;
  /** 主视觉保留极淡环境点缀（默认关闭，更克制） */
  showSceneDecor?: boolean;
  glowClassName?: string;
  sparkClassName?: string;
};

/**
 * 精简版品牌立方体：单一核心 + 顶层玻璃模块 + 轻底座
 * 企业级 AI 基础设施视觉，减少概念图式堆砌
 */
export function LogoCubePaths({
  idPrefix: p,
  showSceneDecor = false,
  glowClassName,
  sparkClassName,
}: LogoCubePathsProps) {
  return (
    <>
      <defs>
        <linearGradient id={`${p}-solid-top`} x1="24%" y1="0%" x2="76%" y2="100%">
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
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#5EA8FF" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`${p}-glass-left`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3B82FF" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id={`${p}-glass-right`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B7D9FF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3B82FF" stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id={`${p}-inner-glow`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#3B82FF" stopOpacity="0.28" />
          <stop offset="70%" stopColor="#1E5EFF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#1E5EFF" stopOpacity="0" />
        </radialGradient>
        <filter id={`${p}-core-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {showSceneDecor && (
        <g opacity="0.25" aria-hidden="true">
          <circle cx="118" cy="92" r="2" fill="#3B82FF" fillOpacity="0.4" />
          <circle cx="288" cy="232" r="2" fill="#5EA8FF" fillOpacity="0.35" />
        </g>
      )}

      <g transform="translate(200 132)">
        {/* 单层底座 */}
        <polygon
          points="0,20 72,56 0,92 -72,56"
          fill="#1E5EFF"
          fillOpacity="0.04"
          stroke="#5EA8FF"
          strokeOpacity="0.14"
          strokeWidth="0.6"
        />

        <ellipse
          className={glowClassName}
          cx="0"
          cy="2"
          rx="52"
          ry="42"
          fill={`url(#${p}-inner-glow)`}
        />

        {/* 顶层玻璃模块 */}
        <g transform="translate(0 -40)" opacity="0.92">
          <polygon
            points="0,-18 28,0 0,18 -28,0"
            fill={`url(#${p}-glass-top)`}
            fillOpacity="0.5"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="0.75"
          />
          <polygon
            points="28,0 0,18 0,40 28,22"
            fill={`url(#${p}-glass-right)`}
            fillOpacity="0.32"
            stroke="#5EA8FF"
            strokeOpacity="0.28"
            strokeWidth="0.65"
          />
          <polygon
            points="0,-18 28,0 0,40 -28,22"
            fill={`url(#${p}-glass-left)`}
            fillOpacity="0.24"
            stroke="#3B82FF"
            strokeOpacity="0.22"
            strokeWidth="0.65"
          />
        </g>

        {/* 核心立方体 */}
        <g transform="translate(0 8)" filter={`url(#${p}-core-glow)`}>
          <polygon points="0,-26 40,0 0,26 -40,0" fill={`url(#${p}-solid-left)`} />
          <polygon points="40,0 0,26 0,54 40,28" fill={`url(#${p}-solid-right)`} />
          <polygon points="0,-26 40,0 0,54 -40,28" fill={`url(#${p}-solid-top)`} />
          <polygon
            points="0,-26 40,0"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle
            className={sparkClassName}
            cx="-6"
            cy="-22"
            r="3"
            fill="#FFFFFF"
            fillOpacity="0.75"
          />
        </g>
      </g>
    </>
  );
}
