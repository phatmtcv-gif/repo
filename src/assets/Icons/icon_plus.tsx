import React from 'react';

interface IconPlusProps {
  type?: 'primary' | 'secondary';
}

const IconPlus = ({ type = 'primary' }: IconPlusProps) => {
  const fillColor = type === 'primary' ? '#2331F2' : '#161C24';
  return (
    <svg width='20' height='20' viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M9.99996 4.16699V15.8337M4.16663 10.0003H15.8333'
        stroke={fillColor}
        stroke-width='2'
        stroke-linecap='round'
        stroke-linejoin='round'
      />
    </svg>
  );
};

export default IconPlus;
