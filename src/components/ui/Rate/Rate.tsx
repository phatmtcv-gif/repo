import { Rate as AntdRate, RateProps } from 'antd';
import React from 'react';

import { IconStar } from '@/assets/Icons';

import styles from './Rate.module.scss';

const Rate: React.FC<RateProps> = ({ className, ...props }) => {
  return (
    <AntdRate
      character={({ index }) => <IconStar active={index !== undefined && index < (props.defaultValue || 0)} />}
      className={`${styles.rate} ${className}`}
      {...props}
    />
  );
};

export default Rate;
