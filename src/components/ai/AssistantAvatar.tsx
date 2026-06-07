import { useId } from 'react';

/** 兔子小助手品牌图标（SVG） */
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
      <circle cx="24" cy="24" r="22" fill={`url(#bg-${gradId})`} />
      <ellipse cx="16" cy="14" rx="5" ry="9" fill="#fff" opacity="0.95" transform="rotate(-8 16 14)" />
      <ellipse cx="32" cy="14" rx="5" ry="9" fill="#fff" opacity="0.95" transform="rotate(8 32 14)" />
      <circle cx="24" cy="26" r="11" fill={`url(#face-${gradId})`} />
      <circle cx="20" cy="25" r="1.8" fill="#1677ff" opacity="0.85" />
      <circle cx="28" cy="25" r="1.8" fill="#1677ff" opacity="0.85" />
      <path
        d="M21 30c2 1.5 4 1.5 6 0"
        stroke="#1677ff"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <ellipse cx="24" cy="29" rx="2" ry="1.5" fill="rgba(22,119,255,0.25)" />
      <defs>
        <linearGradient id={`bg-${gradId}`} x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#69B1FF" />
          <stop offset="1" stopColor="#1677FF" />
        </linearGradient>
        <linearGradient id={`face-${gradId}`} x1="13" y1="15" x2="35" y2="37" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e0e7ff" />
        </linearGradient>
      </defs>
    </svg>
  );
}
