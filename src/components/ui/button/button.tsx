import { Button as AntdButton } from 'antd';
import type { ButtonProps as AntdButtonProps } from 'antd';
import type React from 'react';

import styles from './button.module.scss';

interface ButtonProps extends Omit<AntdButtonProps, 'type'> {
  variant?: 'outlined' | 'filled';
  children?: React.ReactNode;
  icon?: React.ReactNode;
  buttonSize?: 'small' | 'middle' | 'large';
}

export default function Button({
  variant = 'filled',
  children,
  icon,
  buttonSize = 'large',
  className = '',
  ...props
}: ButtonProps) {
  const buttonType = variant === 'outlined' ? 'default' : 'primary';

  return (
    <AntdButton
      type={buttonType}
      size={buttonSize}
      icon={icon}
      className={`${className} ${styles[variant]}`}
      {...props}
    >
      {children}
    </AntdButton>
  );
}
