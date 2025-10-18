import { Progress } from 'antd';
import React, { useMemo } from 'react';

type Props = {
  /** 1-based current step */
  current: number;
  /** total steps (>=2) */
  total: number;
  /** bar height in px */
  strokeWidth?: number;
  color?: string;
  trailColor?: string;
  className?: string;
  style?: React.CSSProperties;
};

export default function ProgressStep({
  current,
  total,
  strokeWidth = 6,
  color = '#2152ff',
  trailColor = '#d9d9d9',
  className,
  style
}: Props) {
  const safeTotal = Math.max(2, total | 0);
  const safeCurrent = Math.min(Math.max(current | 0, 1), safeTotal);

  // discrete step fill: 1/2 → 0%, 2/2 → 100%
  const percent = useMemo(() => ((safeCurrent - 1) / (safeTotal - 1)) * 100, [safeCurrent, safeTotal]);

  return (
    <Progress
      type='line'
      percent={percent}
      showInfo={false}
      strokeLinecap='round'
      strokeColor={color}
      trailColor={trailColor}
      strokeWidth={strokeWidth}
      className={className}
      style={style}
    />
  );
}
