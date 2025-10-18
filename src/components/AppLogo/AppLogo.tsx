import React from 'react';

import { BacSiOiLogoImg } from '../../assets/images';
import styles from './AppLogo.module.scss';

export function AppLogo(): React.ReactElement {
  return (
    <div className={styles.logo} aria-label='BacsiOi logo'>
      <div className={styles.mark} aria-hidden='true'>
        <img src={BacSiOiLogoImg} alt='BacsiOi' className={styles.logoImg} />
      </div>
    </div>
  );
}

export default AppLogo;
