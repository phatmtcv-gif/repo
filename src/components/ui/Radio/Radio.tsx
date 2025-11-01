import { Radio as RadioAntd, RadioProps } from 'antd';
import React from 'react';

import styles from './Radio.module.scss';

const Radio: React.FC<RadioProps> & {
  Group: typeof RadioAntd.Group;
  Button: typeof RadioAntd.Button;
} = (props) => {
  const { className, ...rest } = props;
  return <RadioAntd {...rest} className={`${styles.radio} ${className}`} />;
};

Radio.Group = RadioAntd.Group;
Radio.Button = RadioAntd.Button;

export default Radio;
