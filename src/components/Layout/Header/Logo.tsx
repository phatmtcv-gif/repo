import React from 'react';

import styles from './Logo.module.scss';

const Logo: React.FC = () => {
  return (
    <div className={styles.logoContainer}>
      <span onClick={() => (window.location.href = '/')}>54Vie</span>
    </div>
  );
};

export default Logo;
