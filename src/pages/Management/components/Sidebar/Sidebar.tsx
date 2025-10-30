import { Layout } from 'antd';

import { ListMenuKeys } from '@/utils';

import Menu from '../Menu/Menu';
import styles from './Sidebar.module.scss';

interface SidebarProps {
  className?: string;
  menuKey: (typeof ListMenuKeys)[keyof typeof ListMenuKeys];
  setMenuKey: (key: (typeof ListMenuKeys)[keyof typeof ListMenuKeys]) => void;
}

export default function Sidebar({ className, setMenuKey, menuKey }: SidebarProps) {
  return (
    <Layout.Sider className={`${styles.sidebar} ${className}`} width={280}>
      <Menu menuKey={menuKey} setMenuKey={setMenuKey} />
    </Layout.Sider>
  );
}
