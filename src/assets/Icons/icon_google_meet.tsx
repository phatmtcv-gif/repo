import React from 'react';

interface IconGoogleMeetProps {
  disabled?: boolean;
}

const IconGoogleMeet = ({ disabled = false }: IconGoogleMeetProps) => {
  const disabledColor = '#DFE3E8';

  return (
    <svg width='36' height='36' viewBox='0 0 36 36' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <rect width='36' height='36' rx='8' fill={'white'} />
      <path
        d='M14 11.3999L10 15.3999L12 16.6379L14 15.3999L15.1294 13.3999L14 11.3999Z'
        fill={disabled ? disabledColor : '#FF2820'}
      />
      <path d='M14 15.3999H10V20.5999L12 21.6982L14 20.5999V15.3999Z' fill={disabled ? disabledColor : '#0084FF'} />
      <path
        d='M10 20.6001V23.2668C10 24.0001 10.6 24.6001 11.3333 24.6001H14L15.1294 22.4769L14 20.6001H10Z'
        fill={disabled ? disabledColor : '#0066DD'}
      />
      <path
        d='M25.1739 12.8199L22.7 14.7796V14.7997L21.8932 17.88L22.7 20.9973L25.1629 22.9795C25.4934 23.2568 26 23.0239 26 22.5913V13.2081C26 12.7755 25.5044 12.5426 25.1739 12.8199Z'
        fill={disabled ? disabledColor : '#00AD3C'}
      />
      <path
        d='M22.7 14.7798V12.7179C22.7 11.993 22.1128 11.3999 21.395 11.3999H18.785H14V15.3999H18.9V17.9999L21.5326 17.7066L22.7 14.7798Z'
        fill={disabled ? disabledColor : '#FFBA00'}
      />
      <path
        d='M18.9 20.6H14V24.6H18.785H21.395C22.1128 24.6 22.7 24.0078 22.7 23.2839V21L21.394 18.3168L18.9 18V20.6Z'
        fill={disabled ? disabledColor : '#00AD3C'}
      />
      <path d='M18.9 17.9999L22.7 20.9999V14.7798L18.9 17.9999Z' fill={disabled ? disabledColor : '#00831E'} />
    </svg>
  );
};

export default IconGoogleMeet;
