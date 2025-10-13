import { Spin } from 'antd';
import React from 'react';

import styles from './SpinLoading.module.scss';

/**
 * SpinLoading component based on Ant Design's Spin
 *
 * @param size - Size of the loading indicator: 'small', 'default', or 'large'
 * @param overlay - Whether to show the spinner with a full-screen overlay
 * @param tip - Additional loading text displayed beneath the spinner
 * @param spinning - Whether the spinner is visible
 * @param delay - Delay before the loading state is shown (in milliseconds)
 */
export interface SpinLoadingProps {
  size?: 'small' | 'default' | 'large';
  overlay?: boolean;
  tip?: string;
  spinning?: boolean;
  delay?: number;
}

const SpinLoading: React.FC<SpinLoadingProps> = ({ size = 'default', overlay = true, tip, spinning = true, delay }) => (
  <div className={`${styles.spinLoading} ${overlay ? '' : styles.noOverlay}`}>
    <Spin size={size} tip={tip} spinning={spinning} delay={delay} />
  </div>
);

export default SpinLoading;
