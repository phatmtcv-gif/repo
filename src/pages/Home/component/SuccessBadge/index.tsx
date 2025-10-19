import React from 'react';

export function SuccessBadge(): React.ReactElement {
  return (
    <div
      style={{
        width: 64,
        height: 64,
        borderRadius: '50%',
        background: '#F0F6FF',
        display: 'grid',
        placeItems: 'center'
      }}
    >
      <span role='img' aria-label='confetti' style={{ fontSize: 28 }}>
        🎉
      </span>
    </div>
  );
}

export default SuccessBadge;
