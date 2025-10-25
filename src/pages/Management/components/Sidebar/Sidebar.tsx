import { Layout, Menu } from 'antd';

import { IconCalendarCheck02, IconFileCheck02, IconUserCircle } from '@/assets/Icons';
import { useMeAtom } from '@/atoms';
import { Tag } from '@/components/ui';
import { ROLES, ROLE_LABELS } from '@/utils';

import { CalendarOutlined } from '@ant-design/icons';

import styles from './Sidebar.module.scss';

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const { meInfo } = useMeAtom();
  // const [collapsed, setCollapsed] = useState(false);

  const renderMenuItems = () => {
    switch (meInfo?.role) {
      case ROLES.DOCTOR:
        return [
          {
            key: '1',
            icon: <IconUserCircle type='secondary' width={24} height={24} />,
            label: 'Thông tin tài khoản'
          },
          {
            key: '2',
            icon: <IconCalendarCheck02 type='secondary' />,
            label: 'Quản lý lịch hẹn',
            children: [
              {
                key: '2-1',
                label: 'Quản lý lịch hẹn'
              }
            ]
          },
          {
            key: '3',
            icon: <IconFileCheck02 type='secondary' width={24} height={24} />,
            label: 'Kế đơn điều trị',
            children: [
              {
                key: '3-1',
                label: 'Quản lý đơn thuốc'
              }
            ]
          }
        ];
      case ROLES.PHARMACY:
        return [
          {
            key: '1',
            icon: <IconUserCircle type='secondary' width={24} height={24} />,
            label: 'Thông tin tài khoản'
          },
          {
            key: '2',
            icon: <CalendarOutlined />,
            label: 'Đơn thuốc',
            children: [
              {
                key: '2-1',
                label: 'Quản lý đơn thuốc'
              }
            ]
          }
        ];
      case ROLES.PATIENT:
        return [
          {
            key: '1',
            icon: <IconUserCircle type='secondary' width={24} height={24} />,
            label: 'Thông tin tài khoản'
          }
        ];
    }
  };

  return (
    <Layout.Sider
      // collapsible
      // collapsed={collapsed}
      // onCollapse={(value) => setCollapsed(value)}
      className={`${styles.sidebar} ${className}`}
      width={280}
    >
      <div className={styles.header}>
        <Tag className={meInfo?.role ? `${styles?.[meInfo.role]} ${styles.tag}` : styles.tag}>
          {meInfo?.role && ROLE_LABELS[meInfo?.role]}
        </Tag>
        <div className={styles.doctorName}>PGS. TS Trần Minh Tín</div>
      </div>

      <div className={styles.menuContainer}>
        <div className={styles.overview}>Tổng quan</div>

        <Menu style={{ border: 'none' }} mode='inline' className={styles.menu} items={renderMenuItems()} />
      </div>
    </Layout.Sider>
  );
}
