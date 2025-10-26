import React from 'react';

interface IconWarningProps {
  width?: number | string;
  height?: number | string;
}

const IconWarning = ({ width = 16, height = 16 }: IconWarningProps) => {
  return (
    <svg width={width} height={height} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M8 2L2 12H14L8 2Z'
        fill='#FF6B35'
        stroke='#FF6B35'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path d='M8 6V10' stroke='white' strokeWidth='1.5' strokeLinecap='round' />
      <circle cx='8' cy='11' r='0.5' fill='white' />
    </svg>
  );
};

export default IconWarning;

