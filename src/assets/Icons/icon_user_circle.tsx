import React from 'react';

interface IconUserCircleProps {
  width?: string | number;
  height?: string | number;
  type?: 'primary' | 'secondary';
}

const IconUserCircle = ({ width = 16, height = 16, type = 'primary' }: IconUserCircleProps) => {
  const strokeColor = type === 'primary' ? '#212B36' : '#637381';

  return (
    <svg width={width} height={height} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <g clip-path='url(#clip0_8272_7936)'>
        <path
          d='M3.5442 12.9586C3.94975 12.0031 4.89662 11.333 6 11.333H10C11.1034 11.333 12.0503 12.0031 12.4558 12.9586M10.6667 6.33301C10.6667 7.80577 9.47276 8.99967 8 8.99967C6.52724 8.99967 5.33334 7.80577 5.33334 6.33301C5.33334 4.86025 6.52724 3.66634 8 3.66634C9.47276 3.66634 10.6667 4.86025 10.6667 6.33301ZM14.6667 7.99967C14.6667 11.6816 11.6819 14.6663 8 14.6663C4.3181 14.6663 1.33334 11.6816 1.33334 7.99967C1.33334 4.31778 4.3181 1.33301 8 1.33301C11.6819 1.33301 14.6667 4.31778 14.6667 7.99967Z'
          stroke={strokeColor}
          stroke-width='1.5'
          stroke-linecap='round'
          stroke-linejoin='round'
        />
      </g>
      <defs>
        <clipPath id='clip0_8272_7936'>
          <rect width='16' height='16' fill='white' />
        </clipPath>
      </defs>
    </svg>
  );
};

export default IconUserCircle;
