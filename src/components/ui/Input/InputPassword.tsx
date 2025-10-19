import { Input as AntdInput } from 'antd';
import type { InputProps as AntdInputProps } from 'antd';
import type React from 'react';

import styles from './Input.module.scss';

/**
 * Password Input Component
 *
 * A specialized input component for password fields built on top of Ant Design's Input.Password.
 * Provides consistent styling and behavior with password visibility toggle functionality.
 *
 * @example
 * // Basic usage
 * <Input.Password placeholder="Enter your password" />
 *
 * @example
 * // With validation
 * <Input.Password
 *   placeholder="Enter your password"
 *   error={hasError}
 *   helperText={errorMessage}
 * />
 *
 * @example
 * // Different variants and sizes
 * <Input.Password variant="filled" inputSize="small" placeholder="Small password input" />
 * <Input.Password variant="outlined" inputSize="large" placeholder="Large password input" />
 *
 * @example
 * // With visibility toggle disabled
 * <Input.Password
 *   placeholder="Enter your password"
 *   visibilityToggle={false}
 * />
 */

interface InputPasswordProps extends Omit<AntdInputProps, 'size'> {
  variant?: 'outlined' | 'filled';
  inputSize?: 'small' | 'middle' | 'large';
  error?: boolean;
  helperText?: string;
  visibilityToggle?: boolean;
}

export default function InputPassword({
  inputSize = 'large',
  error = false,
  helperText,
  className,
  placeholder,
  visibilityToggle = true,
  ...props
}: InputPasswordProps) {
  return (
    <div className={styles.inputWrapper}>
      <AntdInput.Password
        size={inputSize}
        placeholder={placeholder}
        className={`${styles.input} ${className}`}
        visibilityToggle={visibilityToggle}
        {...props}
      />
      {helperText && <span className={`${styles.helperText} ${error ? styles.errorText : ''}`}>{helperText}</span>}
    </div>
  );
}
