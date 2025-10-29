import { Drawer } from 'antd';
import React from 'react';

import Logo from '../Logo/Logo';
import Navigation from '../Navigation/Navigation';
import styles from './SideMenu.module.scss';

interface SideMenuProps {
  open: boolean;
  onClose: () => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ open, onClose }) => {
  return (
    <Drawer placement='left' closable={false} onClose={onClose} open={open} width={321} className={styles.sideMenu}>
      <div className={styles.header}>
        <Logo />
      </div>

      <Navigation />
    </Drawer>
  );
};

export default SideMenu;
