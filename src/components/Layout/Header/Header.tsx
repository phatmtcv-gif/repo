import { Layout } from 'antd';
import React, { useEffect } from 'react';
import { useIntl } from 'react-intl';
import { Link } from 'react-router-dom';

import { IconMarkerPin01 } from '@/assets/Icons';
import { useGetModalAtom, useMeAtom } from '@/atoms';
import { Badge, Button } from '@/components/ui';
import { useGetMe } from '@/hooks';
import { LoginModal, RegisterModal } from '@/pages/Home/component';
import RegisterSuccessModal from '@/pages/Home/component/RegisterSuccessModal';
import { MODAL_TYPES } from '@/utils';

import styles from './Header.module.scss';
import Logo from './Logo/Logo';
import { Profile } from './Profile/Profile';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const { formatMessage } = useIntl();

  const { meInfo, setMeInfo, accessToken } = useMeAtom();
  const { openModal } = useGetModalAtom();

  const getMe = useGetMe();

  const fetchMe = async () => {
    try {
      const res = await getMe();
      if (res.data) {
        setMeInfo(res.data);
      }
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchMe();
    }
  }, [accessToken]);

  return (
    <AntHeader className={styles.header}>
      <div className={styles.container}>
        <Logo />

        <nav className={styles.nav}>
          <Link to='/' className={styles.navLink}>
            {formatMessage({ id: 'nav_home' })}
          </Link>
          <a href='#' className={styles.navLink}>
            {formatMessage({ id: 'nav_health_info' })}
            <Badge className={styles.badge}>{formatMessage({ id: 'badge_new' })}</Badge>
          </a>
          <Button className={styles.pharmacyBtn} variant='outlined' icon={<IconMarkerPin01 />}>
            {formatMessage({ id: 'nav_pharmacy' })}
          </Button>
        </nav>

        {meInfo?.account_id ? (
          <div className={styles.profile}>
            <Profile name='John Doe' role={meInfo.role} />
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
        <RegisterModal />
        <RegisterSuccessModal />
        <LoginModal />
      </div>
    </AntHeader>
  );
};

export default Header;
