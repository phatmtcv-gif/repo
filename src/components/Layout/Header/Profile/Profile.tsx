import { Avatar, Badge, Dropdown } from 'antd';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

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
import { ListMenuKeys, ROLES, ROLE_LABELS, ROUTES } from '@/utils';

import styles from './Profile.module.scss';

interface ProfileProps {
  name: string;
  role: Role;
}

export const Profile: React.FC<ProfileProps> = ({ name, role }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleMenuItemClick = (key: (typeof ListMenuKeys)[keyof typeof ListMenuKeys]) => {
    setDropdownOpen(false);
    navigate(`${ROUTES.MANAGEMENT}?selected_key=${key}`);
  };

  const handleLogoutClick = () => {
    setDropdownOpen(false);
    handleLogout();
  };
  const renderMenu = () => {
    switch (role) {
      case ROLES.PATIENT:
        return (
          <>
            <div className={styles.menuTile}>Thông tin bệnh nhân</div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.ACCOUNT_INFO)}>
              <IconUserCircle />
              <span>Thông tin tài khoản</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.BOOKING_INFO)}>
              <IconCalendar />
              <span>Thông tin đặt lịch</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.PRESCRIPTIONS)}>
              <IconMedicine />
              <span>Đơn thuốc</span>
            </div>
            <div className={styles.menuItem} onClick={handleLogoutClick}>
              <IconLogout01 />
              <span>Đăng xuất</span>
            </div>
          </>
        );

      case ROLES.DOCTOR:
        return (
          <>
            <div className={styles.menuTile}>Thông tin Bác sĩ</div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.ACCOUNT_INFO)}>
              <IconUserCircle />
              <span>Thông tin tài khoản</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.SCHEDULE_MANAGEMENT)}>
              <IconCalendar />
              <span>Quản lý lịch hẹn</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.TREATMENT)}>
              <IconFileCheck02 />
              <span>Kê đơn và điều trị</span>
            </div>
            <div className={styles.menuItem} onClick={handleLogoutClick}>
              <IconLogout01 />
              <span>Đăng xuất</span>
            </div>
          </>
        );

      case ROLES.PHARMACY:
        return (
          <>
            <div className={styles.menuTile}>Thông tin nhà thuốc</div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.ACCOUNT_INFO)}>
              <IconUserCircle />
              <span>Thông tin tài khoản</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.DRUG_MANAGEMENT)}>
              <IconFileSearch02 />
              <span>Quản lý đơn thuốc</span>
            </div>
            <div className={styles.menuItem} onClick={handleLogoutClick}>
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
        open={dropdownOpen}
        onOpenChange={setDropdownOpen}
      >
        <Avatar className={styles.avatar}>{name.charAt(0).toUpperCase()}</Avatar>
      </Dropdown>
    </div>
  );
};
