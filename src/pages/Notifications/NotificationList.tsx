import { Skeleton, Spin } from 'antd';
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  useMarkAllNotificationsAsRead,
  useMarkNotificationsAsRead,
  useNotificationCount,
  useNotifications
} from '@/hooks/services';
import { NotificationItem, NotificationType } from '@/types/notification';
import type { Role } from '@/types/user';
import { ListMenuKeys, ROLES, ROUTES } from '@/utils';
import { getRelativeTime } from '@/utils/datetime';

import styles from './NotificationList.module.scss';

interface NotificationListProps {
  role: Role;
}

export interface NotificationListRef {
  markAllAsRead: () => void;
}

const NotificationList = forwardRef<NotificationListRef, NotificationListProps>(({ role }, ref) => {
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const { items, isLoading, isLoadingMore, isReachingEnd, loadMore, refreshFirstPage, mutateItem, mutateAllItems } =
    useNotifications({
      limit: 10,
      enabled: true,
      disableCache: true
    });
  const markAsRead = useMarkNotificationsAsRead();
  const markAllAsRead = useMarkAllNotificationsAsRead();
  const { mutate: mutateCount } = useNotificationCount();

  const navigate = useNavigate();

  // Track if we've loaded data at least once
  useEffect(() => {
    if (!isLoading) {
      setHasLoadedOnce(true);
    }
  }, [isLoading]);

  // Setup Intersection Observer for infinite scroll using viewport as root
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !isReachingEnd && !isLoadingMore) {
          loadMore();
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
      }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [isReachingEnd, isLoadingMore, loadMore, items.length]);

  const handleNotificationClick = async (notification: NotificationItem) => {
    if (!notification.is_read) {
      try {
        mutateItem(notification.id, { is_read: true });
        await markAsRead([notification.id]);
        mutateCount();
      } catch (error) {
        mutateItem(notification.id, { is_read: false });
        console.error('Failed to mark notification as read:', error);
      }
    }

    switch (notification.type) {
      case NotificationType.PRESCRIPTION:
        break;
      case NotificationType.APPOINTMENT: {
        const selectedKey = role === ROLES.DOCTOR ? ListMenuKeys.SCHEDULE_MANAGEMENT : ListMenuKeys.BOOKING_INFO;
        navigate(`${ROUTES.MANAGEMENT}?selected_key=${selectedKey}`);
        break;
      }
      case NotificationType.MESSAGE:
        break;
    }
  };

  const handleMarkAllAsRead = useCallback(async () => {
    try {
      mutateAllItems({ is_read: true });
      await markAllAsRead();
      mutateCount();
      refreshFirstPage();
    } catch (error) {
      mutateAllItems({ is_read: false });
      console.error('Failed to mark all notifications as read:', error);
    }
  }, [markAllAsRead, mutateAllItems, mutateCount, refreshFirstPage]);

  const renderNotificationItem = (item: NotificationItem) => {
    return (
      <div
        key={item.id}
        className={`${styles.notificationItem} ${!item.is_read ? styles.unread : ''}`}
        onClick={() => handleNotificationClick(item)}
      >
        <div className={styles.notificationContent}>
          <div className={styles.notificationTitle}>{item.title}</div>
          <div className={styles.notificationText}>{item.content}</div>
          <div className={styles.notificationTime}>{getRelativeTime(item.created_at)}</div>
        </div>
        {!item.is_read && <div className={styles.unreadBadge} />}
      </div>
    );
  };

  const emptyState = (
    <div className={styles.emptyState}>
      <div className={styles.emptyText}>Không có thông báo nào</div>
    </div>
  );

  const renderSkeleton = () =>
    Array.from({ length: 6 }).map((_, index) => (
      <div key={index} className={styles.notificationItem}>
        <div className={styles.notificationContent}>
          <Skeleton active title={{ width: '70%' }} paragraph={{ rows: 2, width: ['90%', '40%'] }} />
        </div>
      </div>
    ));

  const showEmptyState = !isLoading && items.length === 0 && hasLoadedOnce;

  useImperativeHandle(
    ref,
    () => ({
      markAllAsRead: handleMarkAllAsRead
    }),
    [handleMarkAllAsRead]
  );

  return (
    <div className={styles.notificationPanel}>
      <div className={styles.notificationList}>
        {isLoading && items.length === 0 ? (
          <div className={styles.loadingContainer}>{renderSkeleton()}</div>
        ) : showEmptyState ? (
          emptyState
        ) : items.length > 0 ? (
          <>
            {items.map(renderNotificationItem)}
            {isLoadingMore && (
              <div className={styles.loadingMore}>
                <Spin size='small' />
              </div>
            )}
            {!isReachingEnd && <div ref={sentinelRef} className={styles.sentinel} />}
          </>
        ) : null}
      </div>
    </div>
  );
});

NotificationList.displayName = 'NotificationList';

export default NotificationList;
