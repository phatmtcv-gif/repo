import { Progress } from 'antd';
import React from 'react';

import styles from './ProgressBar.module.scss';

interface ProgressBarProps {
  percent: number;
  showInfo?: boolean;
  status?: 'normal' | 'success' | 'exception' | 'active';
  strokeColor?: string;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percent,
  showInfo = true,
  status = 'normal',
  strokeColor,
  className
}) => {
  return (
    <div className={`${styles.progressBar} ${className || ''}`}>
      <Progress
        percent={percent}
        showInfo={showInfo}
        status={status}
        strokeColor={strokeColor}
        className={styles.progress}
      />
    </div>
  );
};
