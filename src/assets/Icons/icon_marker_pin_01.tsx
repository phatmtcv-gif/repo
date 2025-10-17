import React from 'react';

interface IconProps {
  color?: 'primary' | 'secondary';
}

const IconMarkerPin01: React.FC<IconProps> = ({ color = 'primary' }) => {
  const strokeColor = () => {
    switch (color) {
      case 'primary':
        return '#2331F2';
      case 'secondary':
        return '#637381';
      default:
        return '#2331F2';
    }
  };

  return (
    <svg width='20' height='20' viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M10.0002 10.8327C11.3809 10.8327 12.5002 9.71339 12.5002 8.33268C12.5002 6.95197 11.3809 5.83268 10.0002 5.83268C8.61945 5.83268 7.50016 6.95197 7.50016 8.33268C7.50016 9.71339 8.61945 10.8327 10.0002 10.8327Z'
        stroke={strokeColor()}
        stroke-width='2'
        stroke-linecap='round'
        stroke-linejoin='round'
      />
      <path
        d='M10.0002 18.3327C13.3335 14.9993 16.6668 12.0146 16.6668 8.33268C16.6668 4.65078 13.6821 1.66602 10.0002 1.66602C6.31826 1.66602 3.3335 4.65078 3.3335 8.33268C3.3335 12.0146 6.66683 14.9993 10.0002 18.3327Z'
        stroke={strokeColor()}
        stroke-width='2'
        stroke-linecap='round'
        stroke-linejoin='round'
      />
    </svg>
  );
};

export default IconMarkerPin01;
