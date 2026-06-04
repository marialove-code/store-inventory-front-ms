import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ChartResizeBoxProps {
  className?: string;
  minHeight?: number;
  children: (resizeKey: number) => ReactNode;
}

/** 监听容器尺寸变化，触发图表重绘适配（配合 autoFit） */
export function ChartResizeBox({ className, minHeight = 200, children }: ChartResizeBoxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [resizeKey, setResizeKey] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const sync = () => {
      setResizeKey((k) => k + 1);
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    window.addEventListener('resize', sync);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{ width: '100%', minHeight: minHeight > 0 ? minHeight : undefined, height: '100%' }}
    >
      {children(resizeKey)}
    </div>
  );
}
