import { Input as AntdInput } from 'antd';
import type { InputProps as AntdInputProps } from 'antd';
import type React from 'react';

import styles from './Input.module.scss';

/**
 * Generic Input Component
 *
 * A customizable input component built on top of Ant Design's Input component.
 * Provides consistent styling and behavior across the application.
 *
 * @example
 * // Basic usage
 * <Input placeholder="Enter your name" />
 *
 * @example
 * // With validation
 * <Input
 *   placeholder="Enter your email"
 *   error={hasError}
 *   helperText={errorMessage}
 * />
 *
 * @example
 * // Different variants and sizes
 * <Input variant="filled" inputSize="small" placeholder="Small filled input" />
 * <Input variant="outlined" inputSize="large" placeholder="Large outlined input" />
 *
 * @example
 * // With icons
 * <Input
 *   leftIcon={<SearchIcon />}
 *   rightIcon={<ClearIcon />}
 *   placeholder="Search..."
 * />
 */

interface InputProps extends Omit<AntdInputProps, 'size'> {
  variant?: 'outlined' | 'filled';
  inputSize?: 'small' | 'middle' | 'large';
  error?: boolean;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export default function Input({
  inputSize = 'large',
  error = false,
  helperText,
  leftIcon,
  rightIcon,
  className,
  placeholder,
  ...props
}: InputProps) {
  return (
    <div className={styles.inputWrapper}>
      <AntdInput
        size={inputSize}
        placeholder={placeholder}
        className={`${styles.input} ${className}`}
        prefix={leftIcon}
        suffix={rightIcon}
        {...props}
      />
      {helperText && <span className={`${styles.helperText} ${error ? styles.errorText : ''}`}>{helperText}</span>}
    </div>
  );
}
