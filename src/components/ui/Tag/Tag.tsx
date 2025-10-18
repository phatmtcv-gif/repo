import { Tag as AntTag } from 'antd';
import type { TagProps as AntTagProps } from 'antd';
import React from 'react';

import styles from './Tag.module.scss';

const Tag: React.FC<AntTagProps> = ({ className, ...props }) => {
  return <AntTag {...props} className={`${styles.customTag} ${className}`} />;
};

export default Tag;
