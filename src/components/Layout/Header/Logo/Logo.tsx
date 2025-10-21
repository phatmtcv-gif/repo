import React from 'react';
import { useNavigate } from 'react-router-dom';

import IconLogoText from '@/assets/Icons/icon_logo_text';
import { BacSiOiLogoImg } from '@/assets/images';
import { ROUTES } from '@/utils/pathRoutes';

import styles from './Logo.module.scss';

const Logo: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.logo} onClick={() => navigate(ROUTES.HOME)}>
      <div className={styles.logoImage}>
        <img src={BacSiOiLogoImg} alt='BacsiOi Logo' />
      </div>
      <span className={styles.logoText}>
        <IconLogoText />
      </span>
    </div>
  );
};

export default Logo;
