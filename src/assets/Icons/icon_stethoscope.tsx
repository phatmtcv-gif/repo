// StethoscopeIcon.tsx
import * as React from 'react';

export type StethoscopeIconProps = React.SVGProps<SVGSVGElement> & {
  size?: number;
};

export const IconStethoscope: React.FC<StethoscopeIconProps> = ({ size = 20, ...props }) => (
  <svg
    width={size}
    height={size} // giữ đúng tỉ lệ 20x22
    viewBox='0 0 20 22'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    {/* NOTE: mình đổi stroke cố định #637381 sang currentColor để ăn theo màu text */}
    <path
      d='M4.15788 2.05176H2.05263C1.47128 2.05176 1 2.52304 1 3.1044V6.78864C1 9.98611 3.59203 12.5782 6.78947 12.5782C9.98692 12.5782 12.5789 9.98611 12.5789 6.78864V3.1044C12.5789 2.52304 12.1076 2.05176 11.5263 2.05176H9.42105'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M16.7893 14.6844V16.0002C16.7893 18.7616 14.5507 21.0002 11.7893 21.0002C9.02787 21.0002 6.78931 18.7616 6.78931 16.0002V14.6844'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path d='M9.4209 1V3.10528' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
    <path d='M4.15796 1V3.10528' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
    <path
      d='M18.8948 12.5789C18.8948 13.7416 17.9523 14.6842 16.7896 14.6842C15.627 14.6842 14.6844 13.7416 14.6844 12.5789C14.6844 11.4163 15.627 10.4736 16.7896 10.4736C17.9523 10.4736 18.8948 11.4163 18.8948 12.5789Z'
      stroke='currentColor'
      strokeWidth='2'
    />
  </svg>
);

export default IconStethoscope;
