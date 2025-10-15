import { Badge as AntBadge } from 'antd';
import type { BadgeProps as AntBadgeProps } from 'antd';
import React from 'react';

import styles from './Badge.module.scss';

interface BadgeProps extends AntBadgeProps {
  children?: React.ReactNode;
}

const Badge = ({ className, ...props }: BadgeProps) => {
  return <AntBadge className={`${styles.badge} ${className}`} {...props} />;
};

export default Badge;
