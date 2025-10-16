import { Layout } from 'antd';
import React from 'react';
import { useNavigate } from 'react-router-dom';

import { IconLogoText, IconMarkerPin01 } from '@/assets/Icons';
import { BacSiOiLogoImg } from '@/assets/images';
import { Badge, Button } from '@/components/ui';
import { ROUTES } from '@/utils';

import styles from './Header.module.scss';

// import LanguageSwitcher from './LanguageSwitcher';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const navigate = useNavigate();
  return (
    <AntHeader className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo} onClick={() => navigate(ROUTES.HOME)}>
          <div className={styles.logoImage}>
            <img src={BacSiOiLogoImg} alt='BacsiOi Logo' />
          </div>
          <span className={styles.logoText}>
            <IconLogoText />
          </span>
        </div>

        <nav className={styles.nav}>
          <a href='#' className={styles.navLink}>
            Trang chủ
          </a>
          <a href='#' className={styles.navLink}>
            Thông tin y tế
            <Badge className={styles.badge}>Mới</Badge>
          </a>
          <Button className={styles.pharmacyBtn} variant='outlined' icon={<IconMarkerPin01 />}>
            Tìm nhà thuốc
          </Button>
        </nav>

        <div className={styles.auth}>
          <Button variant='outlined'>Đăng ký</Button>
          <Button variant='filled'>Đăng nhập</Button>
          {/* <LanguageSwitcher /> */}
        </div>
      </div>
    </AntHeader>
  );
};

export default Header;
