import { Menu as MenuAntd } from 'antd';
import React from 'react';
import { useLocation } from 'react-router-dom';

import {
  IconCalendarCheck02,
  IconClock,
  IconFile,
  IconFileCheck02,
  IconLogout01,
  IconMedicine,
  IconUserCircle
} from '@/assets/Icons';
import { useGetModalAtom, useMeAtom } from '@/atoms';
import { Tag } from '@/components/ui';
import { useLogout } from '@/hooks';
import { DoctorProfile } from '@/types/user';
import { ListMenuKeys, MODAL_TYPES, ROLES, ROLE_LABELS } from '@/utils';

import { CalendarOutlined } from '@ant-design/icons';

import styles from './Menu.module.scss';

interface MenuProps {
  className?: string;
  menuKey: (typeof ListMenuKeys)[keyof typeof ListMenuKeys] | null;
  setMenuKey: (key: (typeof ListMenuKeys)[keyof typeof ListMenuKeys]) => void;
}

const Menu: React.FC<MenuProps> = ({ menuKey, setMenuKey, className }) => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedKey = queryParams.get('selected_key') || '';
  const { meInfo } = useMeAtom();
  const { logout } = useLogout();
  const { openModal } = useGetModalAtom();

  const isVerified = meInfo?.is_verified;

  const handleUpdateCertificate = () => {
    if (meInfo?.role === ROLES.DOCTOR) {
      openModal(MODAL_TYPES.DOCTOR_ONBOARDING_MODAL);
    } else if (meInfo?.role === ROLES.PHARMACY) {
      openModal(MODAL_TYPES.PHARMACY_ONBOARDING_MODAL);
    }
  };

  const renderMenuItems = () => {
    switch (meInfo?.role) {
      case ROLES.DOCTOR:
        return [
          {
            key: ListMenuKeys.ACCOUNT_INFO,
            icon: <IconUserCircle type='secondary' width={24} height={24} />,
            label: 'Thông tin tài khoản'
          },
          {
            key: ListMenuKeys.SCHEDULE_MANAGEMENT,
            icon: <IconCalendarCheck02 type='secondary' />,
            label: 'Quản lý lịch hẹn'
            // children: [
            //   {
            //     key: ListMenuKeys.SCHEDULE_MANAGEMENT,
            //     label: 'Quản lý lịch hẹn'
            //   }
            // ]
          },
          {
            key: ListMenuKeys.TREATMENT,
            icon: <IconFileCheck02 type='secondary' width={24} height={24} />,
            label: 'Kế đơn điều trị',
            children: [
              {
                key: ListMenuKeys.TREATMENT,
                label: 'Quản lý đơn thuốc'
              }
            ]
          },
          {
            key: ListMenuKeys.BLOG_MANAGEMENT,
            icon: <IconCalendarCheck02 type='secondary' />,
            label: 'Quản lý bài viết'
          },
          // <div className={styles.menuItem} onClick={handleLogoutClick}>
          //     <IconLogout01 />
          //     <span>{formatMessage({ id: 'logout_menu' })}</span>
          //   </div>
          {
            key: ListMenuKeys.LOGOUT,
            icon: <IconLogout01 />,
            label: 'Đăng xuất'
          }
        ];
      case ROLES.PHARMACY:
        return [
          {
            key: ListMenuKeys.ACCOUNT_INFO,
            icon: <IconUserCircle type='secondary' width={24} height={24} />,
            label: 'Thông tin tài khoản'
          },
          {
            key: ListMenuKeys.DRUG_MANAGEMENT,
            icon: <CalendarOutlined />,
            label: 'Đơn thuốc',
            children: [
              {
                key: ListMenuKeys.DRUG_MANAGEMENT,
                label: 'Quản lý đơn thuốc'
              }
            ]
          },
          {
            key: ListMenuKeys.LOGOUT,
            icon: <IconLogout01 />,
            label: 'Đăng xuất'
          }
        ];
      case ROLES.PATIENT:
        return [
          {
            key: ListMenuKeys.ACCOUNT_INFO,
            icon: <IconUserCircle type='secondary' width={24} height={24} />,
            label: 'Hồ sơ tài khoản'
          },
          {
            key: ListMenuKeys.PROFILE_MEDICAL_INFO,
            icon: <IconFile width={24} height={24} />,
            label: 'Hồ sơ y tế'
          },
          {
            key: ListMenuKeys.BOOKING_INFO,
            icon: <IconCalendarCheck02 type='secondary' />,
            label: 'Lịch sử khám bệnh'
          },
          {
            key: ListMenuKeys.PRESCRIPTIONS,
            icon: <IconMedicine width={24} height={24} />,
            label: 'Lịch sử mua thuốc'
          },
          {
            key: ListMenuKeys.LOGOUT,
            icon: <IconLogout01 />,
            label: 'Đăng xuất'
          }
        ];
    }
  };

  const handleSelectMenu = (key: (typeof ListMenuKeys)[keyof typeof ListMenuKeys]) => {
    setMenuKey(key);
    if (key === ListMenuKeys.LOGOUT) {
      logout();
    }
  };

  return (
    <div className={className}>
      <div className={styles.header}>
        <Tag className={meInfo?.role ? `${styles?.[meInfo.role]} ${styles.tag}` : styles.tag}>
          {meInfo?.role && ROLE_LABELS[meInfo?.role]}
        </Tag>
        <div className={styles.doctorName}>
          {meInfo?.role === ROLES.PHARMACY ? meInfo.pharmacy_name : (meInfo as DoctorProfile)?.full_name || ''}
        </div>
      </div>

      <div className={styles.menuContainer}>
        <div className={styles.overview}>Tổng quan</div>

        {!isVerified && (meInfo?.role === ROLES.DOCTOR || meInfo?.role === ROLES.PHARMACY) && (
          <div className={styles.pendingApprovalItem} onClick={handleUpdateCertificate}>
            <IconClock type='primary' />
            <span>{'Hồ sơ của bạn đang chờ phê duyệt'}</span>
          </div>
        )}

        <MenuAntd
          defaultSelectedKeys={[selectedKey]}
          selectedKeys={[menuKey || '']}
          onSelect={(info) => handleSelectMenu(info.key as (typeof ListMenuKeys)[keyof typeof ListMenuKeys])}
          style={{ border: 'none' }}
          mode='inline'
          className={styles.menu}
          items={renderMenuItems()}
        />
      </div>
    </div>
  );
};

export default Menu;
