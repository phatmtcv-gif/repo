import { Divider, Drawer } from 'antd';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useMeAtom } from '@/atoms';
import Menu from '@/pages/Management/components/Menu/Menu';
import { ListMenuKeys, ROUTES } from '@/utils';

import Logo from '../Logo/Logo';
import Navigation from '../Navigation/Navigation';
import styles from './SideMenu.module.scss';

interface SideMenuProps {
  open: boolean;
  onClose: () => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { meInfo } = useMeAtom();
  const [menuKey, setMenuKey] = useState<(typeof ListMenuKeys)[keyof typeof ListMenuKeys] | null>(null);

  useEffect(() => {
    if (!open) {
      setMenuKey(null);
    }
  }, [open]);

  return (
    <Drawer placement='left' closable={false} onClose={onClose} open={open} width={321} className={styles.sideMenu}>
      <div className={styles.header}>
        <Logo />
      </div>

      <Navigation />

      {meInfo?.id && (
        <>
          <Divider style={{ borderColor: '#919EAB33', borderWidth: '2px' }}></Divider>

          <Menu
            className={styles.menu}
            menuKey={menuKey}
            setMenuKey={(key) => {
              setMenuKey(key);
              onClose();
              navigate(`${ROUTES.MANAGEMENT}?selected_key=${key}`);
            }}
          />
        </>
      )}
    </Drawer>
  );
};

export default SideMenu;
