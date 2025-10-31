import React from 'react';
import { useIntl } from 'react-intl';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/utils';

import { IconMarkerPin01 } from '@/assets/Icons';
import { Badge, Button } from '@/components/ui';

import styles from './Navigation.module.scss';

interface NavigationProps {
  className?: string;
}

const Navigation: React.FC<NavigationProps> = ({ className }) => {
  const { formatMessage } = useIntl();
  return (
    <nav className={`${styles.nav} ${className}`}>
      <Link to='/' className={styles.navLink}>
        {formatMessage({ id: 'nav_home' })}
      </Link>
      <Link to={ROUTES.MEDICAL_INFO} className={styles.navLink}>
        {formatMessage({ id: 'nav_health_info' })}
        <Badge className={styles.badge}>{formatMessage({ id: 'badge_new' })}</Badge>
      </Link>
      <Button className={styles.pharmacyBtn} variant='outlined' icon={<IconMarkerPin01 />}>
        {formatMessage({ id: 'nav_pharmacy' })}
      </Button>
    </nav>
  );
};

export default Navigation;
