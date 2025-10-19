import React from 'react';

import { IconPharmacy, IconStethoscopeIcon } from '@/assets/Icons';

import { UserOutlined } from '@ant-design/icons';

import styles from './RegisterTabs.module.scss';

export type RegisterRole = 'patient' | 'doctor' | 'pharmacy';

export interface RegisterTabsProps {
  value: RegisterRole;
  onChange: (value: RegisterRole) => void;
}

const OPTIONS: Array<{ key: RegisterRole; label: string; icon: React.ReactNode }> = [
  { key: 'patient', label: 'Bệnh nhân', icon: <UserOutlined size={24} /> },
  { key: 'doctor', label: 'Bác sĩ', icon: <IconStethoscopeIcon size={24} /> },
  { key: 'pharmacy', label: 'Nhà thuốc', icon: <IconPharmacy /> }
];

export function RegisterTabs({ value, onChange }: RegisterTabsProps) {
  return (
    <div className={styles.container}>
      <div className={styles.tabs} role='tablist' aria-label='Chọn vai trò đăng ký'>
        {OPTIONS.map((option) => (
          <button
            key={option.key}
            type='button'
            role='tab'
            aria-selected={value === option.key}
            aria-pressed={value === option.key}
            className={styles.pill}
            onClick={() => onChange(option.key)}
          >
            <span className={styles.icon}>{option.icon}</span>
            <span className={styles.label}>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default RegisterTabs;
