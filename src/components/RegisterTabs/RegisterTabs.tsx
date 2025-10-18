import React from 'react';

import { AuditOutlined, MedicineBoxOutlined, UserOutlined } from '@ant-design/icons';

import styles from './RegisterTabs.module.scss';

export type RegisterRole = 'patient' | 'doctor' | 'pharmacy';

export interface RegisterTabsProps {
  value: RegisterRole;
  onChange: (value: RegisterRole) => void;
}

const OPTIONS: Array<{ key: RegisterRole; label: string; icon: React.ReactNode }> = [
  { key: 'patient', label: 'Bệnh nhân', icon: <UserOutlined /> },
  { key: 'doctor', label: 'Bác sĩ', icon: <AuditOutlined /> },
  { key: 'pharmacy', label: 'Nhà thuốc', icon: <MedicineBoxOutlined /> }
];

export function RegisterTabs({ value, onChange }: RegisterTabsProps) {
  return (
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
  );
}

export default RegisterTabs;
