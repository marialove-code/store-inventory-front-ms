import { useId } from 'react';

/** 智联小助手品牌图标（SVG） */
export function AssistantAvatar({ size = 28 }: { size?: number }) {
  const gradId = useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="24" cy="22" r="11" fill={`url(#face-${gradId})`} />
      <path
        d="M14 34c2.5-4 6.5-6 10-6s7.5 2 10 6"
        stroke="rgba(255,255,255,0.92)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="19" cy="21" r="1.8" fill="#1e5eff" opacity="0.85" />
      <circle cx="29" cy="21" r="1.8" fill="#1e5eff" opacity="0.85" />
      <path
        d="M20 26c2 2 6 2 8 0"
        stroke="#1e5eff"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M8 20c0-8 7.2-14 16-14s16 6 16 14"
        stroke="rgba(255,255,255,0.8)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="38" cy="10" r="5.5" fill="#7c3aed" />
      <path
        d="M36 10h4M38 8v4"
        stroke="#fff"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M6 14l2 2M4 20h3M6 26l2-2"
        stroke="#fbbf24"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id={`face-${gradId}`} x1="13" y1="11" x2="35" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e0e7ff" />
        </linearGradient>
      </defs>
    </svg>
  );
}
