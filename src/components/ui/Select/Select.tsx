import { Select as AntdSelect } from 'antd';
import type { SelectProps as AntdSelectProps } from 'antd';

import { IconArrowDown } from '@/assets/Icons';

import styles from './Select.module.scss';

interface SelectProps extends AntdSelectProps {
  label?: string;
  options: { value: string | number; label: string }[];
}

export default function Select({ label, options, className, ...props }: SelectProps) {
  return (
    <AntdSelect
      className={`${styles.customSelect} ${className}`}
      placeholder={label}
      options={options}
      {...props}
      suffixIcon={<IconArrowDown />}
      popupClassName={styles.customPopup}
    />
  );
}
