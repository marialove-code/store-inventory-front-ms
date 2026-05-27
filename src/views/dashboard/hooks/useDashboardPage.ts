import { useMemo } from 'react';
import { ADMIN_PRIMARY } from '@/constants';
import { hotPartsTop10, partsStockPie, salesTrend7d, todoList } from '../mockChartData';

export function useDashboardPage() {
  const lineConfig = useMemo(
    () => ({
      data: salesTrend7d,
      xField: 'day',
      yField: 'value',
      height: 300,
      smooth: true,
      color: ADMIN_PRIMARY,
      lineStyle: { lineWidth: 2.5 },
      point: { size: 4, shape: 'circle', style: { fill: ADMIN_PRIMARY, stroke: '#fff', lineWidth: 1 } },
      axis: {
        y: { labelFormatter: (v: string) => `¥${(Number(v) / 1000).toFixed(1)}k` },
      },
    }),
    [],
  );

  const pieConfig = useMemo(
    () => ({
      data: partsStockPie,
      angleField: 'value',
      colorField: 'type',
      height: 300,
      radius: 0.88,
      innerRadius: 0.52,
      label: {
        text: 'type',
        style: { fontSize: 11, fill: '#4e5969' },
      },
      legend: { color: { position: 'right', rowPadding: 5 } },
      scale: {
        color: {
          range: ['#1E5EFF', '#3B82FF', '#5EA8FF', '#8EBFFF', '#B7D9FF', '#DCE6FF'],
        },
      },
      style: { stroke: '#fff', lineWidth: 1 },
    }),
    [],
  );

  const columnConfig = useMemo(
    () => ({
      data: hotPartsTop10,
      xField: 'name',
      yField: 'sales',
      height: 320,
      color: ADMIN_PRIMARY,
      style: { radiusTopLeft: 4, radiusTopRight: 4, maxWidth: 28 },
      axis: {
        x: { labelAutoRotate: true, labelAutoHide: true },
        y: { title: '销量（件）' },
      },
    }),
    [],
  );

  return { lineConfig, pieConfig, columnConfig, todoList };
}
