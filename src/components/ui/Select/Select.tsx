import { Select as AntdSelect } from 'antd';
import type { SelectProps as AntdSelectProps } from 'antd';

import { IconArrowDown } from '@/assets/Icons';

interface SelectProps extends AntdSelectProps {
  label?: string;
  options: { value: string; label: string }[];
}

export default function Select({ label, options, ...props }: SelectProps) {
  return (
    <AntdSelect
      placeholder={label}
      options={options}
      {...props}
      suffixIcon={<IconArrowDown />}
      popupClassName='custom-select-dropdown'
    />
  );
}
