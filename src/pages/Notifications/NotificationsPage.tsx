import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import { useMeAtom } from '@/atoms/AuthAtom';
import type { Role } from '@/types/user';

import NotificationList, { NotificationListRef } from './NotificationList';
import styles from './NotificationsPage.module.scss';

const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { meInfo } = useMeAtom();
  const listRef = useRef<NotificationListRef>(null);

  const role = (meInfo?.role ?? 'patient') as Role;

  const handleBack = () => {
    navigate(-1);
  };

  const handleMarkAllClick = () => {
    listRef.current?.markAllAsRead();
  };

  return (
    <div className={styles.notificationsPage}>
      <header className={styles.header}>
        <button type='button' className={styles.backButton} onClick={handleBack}>
          <span className={styles.backIcon}>{'‹'}</span>
          <span className={styles.backLabel}>Quay lại</span>
        </button>
        <h1 className={styles.title}>Thông báo</h1>
        <div className={styles.headerRight}>
          <button type='button' className={styles.markAllButton} onClick={handleMarkAllClick}>
            Đánh dấu tất cả đã đọc
          </button>
        </div>
      </header>
      <main className={styles.content}>
        <NotificationList ref={listRef} role={role} />
      </main>
    </div>
  );
};

export default NotificationsPage;
