import React from 'react';

import { BacSiOiLogoImg } from '../../assets/images';
import styles from './AppLogo.module.scss';

export interface AppLogoProps {
  width?: number;
  height?: number;
}

export function AppLogo({ width, height }: AppLogoProps): React.ReactElement {
  const style = {
    ...(width && { width: `${width}px` }),
    ...(height && { height: `${height}px` })
  };

  return (
    <div className={styles.mark} style={style} aria-hidden='true'>
      <img src={BacSiOiLogoImg} alt='BacsiOi' className={styles.logoImg} style={style} />
    </div>
  );
}

export default AppLogo;
