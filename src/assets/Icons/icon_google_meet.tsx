import React from 'react';

interface IconGoogleMeetProps {
  disabled?: boolean;
}

const IconGoogleMeet = ({ disabled = false }: IconGoogleMeetProps) => {
  const disabledColor = '#DFE3E8';

  return (
    <svg width='33' height='33' viewBox='0 0 33 33' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <g filter='url(#filter0_d_13219_21200)'>
        <rect x='1.5' y='1.5' width='28' height='28' rx='8' fill='white' shapeRendering='crispEdges' />
        <rect x='1.5' y='1.5' width='28' height='28' rx='8' stroke='#E3E3E3' shapeRendering='crispEdges' />
        <path
          d='M11.5 8.90002L7.5 12.9L9.5 14.1381L11.5 12.9L12.6294 10.9L11.5 8.90002Z'
          fill={disabled ? disabledColor : '#FF2820'}
        />
        <path d='M11.5 12.9H7.5V18.1L9.5 19.1983L11.5 18.1V12.9Z' fill={disabled ? disabledColor : '#0084FF'} />
        <path
          d='M7.5 18.1V20.7666C7.5 21.5 8.1 22.1 8.83334 22.1H11.5L12.6294 19.9768L11.5 18.1H7.5Z'
          fill={disabled ? disabledColor : '#0066DD'}
        />
        <path
          d='M22.6738 10.3203L20.1999 12.28V12.3001L19.3931 15.3804L20.1999 18.4977L22.6628 20.4799C22.9933 20.7572 23.4999 20.5243 23.4999 20.0917V10.7084C23.4999 10.2759 23.0043 10.043 22.6738 10.3203Z'
          fill={disabled ? disabledColor : '#00AD3C'}
        />
        <path
          d='M20.2 12.2799V10.2181C20.2 9.49315 19.6128 8.90002 18.895 8.90002H16.285H11.5V12.9H16.4V15.5L19.0326 15.2067L20.2 12.2799Z'
          fill={disabled ? disabledColor : '#FFBA00'}
        />
        <path
          d='M16.4 18.1H11.5V22.1H16.285H18.895C19.6128 22.1 20.2 21.5078 20.2 20.7839V18.5L18.894 15.8168L16.4 15.5V18.1Z'
          fill={disabled ? disabledColor : '#00AD3C'}
        />
        <path d='M16.3999 15.5L20.1999 18.5V12.2799L16.3999 15.5Z' fill={disabled ? disabledColor : '#00831E'} />
      </g>
      <defs>
        <filter
          id='filter0_d_13219_21200'
          x='0'
          y='0'
          width='33'
          height='33'
          filterUnits='userSpaceOnUse'
          colorInterpolationFilters='sRGB'
        >
          <feFlood floodOpacity='0' result='BackgroundImageFix' />
          <feColorMatrix
            in='SourceAlpha'
            type='matrix'
            values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
            result='hardAlpha'
          />
          <feOffset dx='1' dy='1' />
          <feGaussianBlur stdDeviation='1' />
          <feComposite in2='hardAlpha' operator='out' />
          <feColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0' />
          <feBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow_13219_21200' />
          <feBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow_13219_21200' result='shape' />
        </filter>
      </defs>
    </svg>
  );
};

export default IconGoogleMeet;
