import { Layout, Menu } from 'antd';

import { CalendarOutlined, FileTextOutlined, UserOutlined } from '@ant-design/icons';

import styles from './sidebar.module.scss';

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  return (
    <Layout.Sider className={`${styles.sidebar} ${className}`} width={240}>
      <div className={styles.header}>
        <div className={styles.badge}>Bác sĩ</div>
        <div className={styles.doctorName}>PGS. TS Trần Minh Tín</div>
      </div>

      <div className={styles.overview}>Tổng quan</div>

      <Menu
        mode='vertical'
        className={styles.menu}
        items={[
          {
            key: '1',
            icon: <UserOutlined />,
            label: 'Thông tin tài khoản'
          },
          {
            key: '2',
            icon: <CalendarOutlined />,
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
            icon: <FileTextOutlined />,
            label: 'Kế đơn điều trị'
          }
        ]}
      />
    </Layout.Sider>
  );
}
