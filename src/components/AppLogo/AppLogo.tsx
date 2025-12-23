import React from 'react';

import { BacSiOiLogoImg } from '../../assets/images';
import styles from './AppLogo.module.scss';

export function AppLogo(): React.ReactElement {
  return (
    <div className={styles.mark} aria-hidden='true'>
      <img src={BacSiOiLogoImg} alt='BacsiOi' className={styles.logoImg} />
    </div>
  );
}

export default AppLogo;
