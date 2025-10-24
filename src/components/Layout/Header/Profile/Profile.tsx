import { Avatar, Badge, Dropdown } from 'antd';
import React from 'react';
import { Link } from 'react-router-dom';

import {
  IconBell02,
  IconCalendar,
  IconFileCheck02,
  IconFileSearch02,
  IconLogout01,
  IconMedicine,
  IconUserCircle
} from '@/assets/Icons';
import { Tag } from '@/components/ui';
import { handleLogout } from '@/hooks';
import { Role } from '@/types/user';
import { ROLES, ROLE_LABELS, ROUTES } from '@/utils';

import styles from './Profile.module.scss';

interface ProfileProps {
  name: string;
  role: Role;
}

export const Profile: React.FC<ProfileProps> = ({ name, role }) => {
  const renderMenu = () => {
    switch (role) {
      case ROLES.PATIENT:
        return (
          <>
            <div className={styles.menuTile}>Thông tin bệnh nhân</div>
            <Link to={ROUTES.MANAGEMENT} className={styles.menuItem}>
              <IconUserCircle />
              <span>Thông tin tài khoản</span>
            </Link>
            <Link to={ROUTES.MANAGEMENT} className={styles.menuItem}>
              <IconCalendar />
              <span>Thông tin đặt lịch</span>
            </Link>
            <Link to={ROUTES.MANAGEMENT} className={styles.menuItem}>
              <IconMedicine />
              <span>Đơn thuốc</span>
            </Link>
            <div className={styles.menuItem} onClick={handleLogout}>
              <IconLogout01 />
              <span>Đăng xuất</span>
            </div>
          </>
        );

      case ROLES.DOCTOR:
        return (
          <>
            <div className={styles.menuTile}>Thông tin Bác sĩ</div>
            <Link to={ROUTES.MANAGEMENT} className={styles.menuItem}>
              <IconUserCircle />
              <span>Thông tin tài khoản</span>
            </Link>
            <Link to={ROUTES.MANAGEMENT} className={styles.menuItem}>
              <IconCalendar />
              <span>Quản lý lịch hẹn</span>
            </Link>
            <Link to={ROUTES.MANAGEMENT} className={styles.menuItem}>
              <IconFileCheck02 />
              <span>Kê đơn và điều trị</span>
            </Link>
            <div className={styles.menuItem} onClick={handleLogout}>
              <IconLogout01 />
              <span>Đăng xuất</span>
            </div>
          </>
        );

      case ROLES.PHARMACY:
        return (
          <>
            <div className={styles.menuTile}>Thông tin nhà thuốc</div>
            <Link to={ROUTES.MANAGEMENT} className={styles.menuItem}>
              <IconUserCircle />
              <span>Thông tin tài khoản</span>
            </Link>
            <Link to={ROUTES.MANAGEMENT} className={styles.menuItem}>
              <IconFileSearch02 />
              <span>Quản lý đơn thuốc</span>
            </Link>
            <div className={styles.menuItem} onClick={handleLogout}>
              <IconLogout01 />
              <span>Đăng xuất</span>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  const menuContent = (
    <div className={styles.userMenu}>
      <div className={styles.header}>
        <Avatar className={styles.avatar}>{name.charAt(0).toUpperCase()}</Avatar>
        <div>
          <div className={styles.name}>{name}</div>
          <Tag className={`${styles.role} ${styles[role]}`}>{ROLE_LABELS[role]}</Tag>
        </div>
      </div>
      {renderMenu()}
    </div>
  );

  return (
    <div className={styles.profileContainer}>
      <div className={styles.notification}>
        <IconBell02 />
        <Badge className={styles.badge} count={1} />
      </div>
      <Dropdown
        className={styles.dropdown}
        dropdownRender={() => menuContent}
        placement='bottomRight'
        trigger={['click']}
        arrow={false}
      >
        <Avatar className={styles.avatar}>{name.charAt(0).toUpperCase()}</Avatar>
      </Dropdown>
    </div>
  );
};
