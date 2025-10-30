import React from 'react';

interface IconSearchProps {
  color?: 'primary' | 'secondary' | 'text/secondary';
}

const IconSearch = ({ color = 'primary' }: IconSearchProps) => {
  const strokeColor = () => {
    switch (color) {
      case 'primary':
        return '#F5F5F5';
      case 'secondary':
        return '#1E1E1E';
      case 'text/secondary':
        return '#637381';
      default:
        return '#F5F5F5';
    }
  };

  return (
    <svg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M14 14L11.1 11.1M12.6667 7.33333C12.6667 10.2789 10.2789 12.6667 7.33333 12.6667C4.38781 12.6667 2 10.2789 2 7.33333C2 4.38781 4.38781 2 7.33333 2C10.2789 2 12.6667 4.38781 12.6667 7.33333Z'
        stroke={strokeColor()}
        stroke-width='1.6'
        stroke-linecap='round'
        stroke-linejoin='round'
      />
    </svg>
  );
};

export default IconSearch;
