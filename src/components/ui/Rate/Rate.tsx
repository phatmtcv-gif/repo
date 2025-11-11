import { Rate as AntdRate, RateProps } from 'antd';
import React from 'react';

import { IconStar } from '@/assets/Icons';

import styles from './Rate.module.scss';

const Rate: React.FC<RateProps> = ({ className, ...props }) => {
  return (
    <AntdRate
      character={(propsStar) => {
        const currentValue = props.value !== undefined ? props.value : props.defaultValue || 0;
        return <IconStar active={propsStar.index !== undefined && propsStar.index < currentValue} />;
      }}
      className={`${styles.rate} ${className}`}
      {...props}
    />
  );
};

export default Rate;
