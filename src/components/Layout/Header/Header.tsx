import { Layout } from 'antd';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { IconMarkerPin01 } from '@/assets/Icons';
import { useGetModalAtom } from '@/atoms';
import { Badge, Button } from '@/components/ui';
import { MODAL_TYPES } from '@/utils';

import styles from './Header.module.scss';
import Logo from './Logo/Logo';
import { Profile } from './Profile/Profile';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const [isLogin, setIsLogin] = useState(false);
  const { openModal } = useGetModalAtom();
  const { formatMessage } = useIntl();

  useEffect(() => {
    const checkLoginStatus = () => {
      setIsLogin(false);
    };

    checkLoginStatus();
  }, []);

  return (
    <AntHeader className={styles.header}>
      <div className={styles.container}>
        <Logo />

        <nav className={styles.nav}>
          <a href='#' className={styles.navLink}>
            {formatMessage({ id: 'nav_home' })}
          </a>
          <a href='#' className={styles.navLink}>
            {formatMessage({ id: 'nav_health_info' })}
            <Badge className={styles.badge}>{formatMessage({ id: 'badge_new' })}</Badge>
          </a>
          <Button className={styles.pharmacyBtn} variant='outlined' icon={<IconMarkerPin01 />}>
            {formatMessage({ id: 'nav_pharmacy' })}
          </Button>
        </nav>

        {isLogin ? (
          <div className={styles.profile}>
            <Profile name='John Doe' role='nhathuoc' />
          </div>
        ) : (
          <div className={styles.auth}>
            <Button variant='outlined' onClick={() => openModal(MODAL_TYPES.REGISTER_MODAL)}>
              {formatMessage({ id: 'auth_register' })}
            </Button>
            <Button onClick={() => openModal(MODAL_TYPES.LOGIN_MODAL)} variant='filled'>
              {formatMessage({ id: 'auth_login' })}
            </Button>
          </div>
        )}
      </div>
    </AntHeader>
  );
};

export default Header;
