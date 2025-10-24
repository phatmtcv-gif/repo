import React from 'react';

interface IconFileCheck02Props {
  width?: string | number;
  height?: string | number;
  type?: 'primary' | 'secondary';
}

const IconFileCheck02 = ({ width = 16, height = 16, type = 'primary' }: IconFileCheck02Props) => {
  const strokeColor = type === 'primary' ? '#212B36' : '#637381';
  return (
    <svg width={width} height={height} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M13.3333 8.33301V4.53301C13.3333 3.4129 13.3333 2.85285 13.1153 2.42503C12.9236 2.0487 12.6176 1.74274 12.2413 1.55099C11.8135 1.33301 11.2534 1.33301 10.1333 1.33301H5.86666C4.74655 1.33301 4.1865 1.33301 3.75868 1.55099C3.38235 1.74274 3.07639 2.0487 2.88464 2.42503C2.66666 2.85285 2.66666 3.4129 2.66666 4.53301V11.4663C2.66666 12.5864 2.66666 13.1465 2.88464 13.5743C3.07639 13.9506 3.38235 14.2566 3.75868 14.4484C4.1865 14.6663 4.74655 14.6663 5.86666 14.6663H7.99999M9.33332 7.33301H5.33332M6.66666 9.99967H5.33332M10.6667 4.66634H5.33332M9.66666 12.6663L11 13.9997L14 10.9997'
        stroke={strokeColor}
        stroke-width='1.5'
        stroke-linecap='round'
        stroke-linejoin='round'
      />
    </svg>
  );
};

export default IconFileCheck02;
