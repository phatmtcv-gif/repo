import { Skeleton, Spin } from 'antd';
import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  useMarkAllNotificationsAsRead,
  useMarkNotificationsAsRead,
  useNotificationCount,
  useNotifications
} from '@/hooks/services';
import { NotificationItem, NotificationType } from '@/types/notification';
import { Role } from '@/types/user';
import { ListMenuKeys, ROLES, ROUTES } from '@/utils';
import { getRelativeTime } from '@/utils/datetime';

import styles from './NotificationDropdown.module.scss';

interface NotificationDropdownProps {
  open: boolean;
  onClose?: () => void;
  role: Role;
}

export interface NotificationDropdownRef {
  refreshFirstPage: () => void;
}

const NotificationDropdown = forwardRef<NotificationDropdownRef, NotificationDropdownProps>(
  ({ open, onClose, role }, ref) => {
    const [enabled, setEnabled] = useState(false);
    const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
    const [isMarkingAllAsRead, setIsMarkingAllAsRead] = useState(false);
    const prevOpenRef = useRef(open);
    const sentinelRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const { items, isLoading, isLoadingMore, isReachingEnd, loadMore, refreshFirstPage, mutateItem, mutateAllItems } =
      useNotifications({
        limit: 10,
        enabled
      });
    const markAsRead = useMarkNotificationsAsRead();
    const markAllAsRead = useMarkAllNotificationsAsRead();
    const { mutate: mutateCount } = useNotificationCount();

    const navigate = useNavigate();

    // Expose refreshFirstPage to parent via ref
    useImperativeHandle(ref, () => ({
      refreshFirstPage
    }));

    // Track if we've loaded data at least once
    useEffect(() => {
      if (!isLoading && enabled) {
        setHasLoadedOnce(true);
      }
    }, [isLoading, enabled]);

    // Enable fetching when dropdown opens
    useEffect(() => {
      if (open) {
        setEnabled(true);
      }
    }, [open]);

    // Refetch first page when dropdown opens and enabled is true
    useEffect(() => {
      const wasClosed = !prevOpenRef.current && open;
      if (open && enabled && wasClosed) {
        refreshFirstPage();
      }
      // Update prevOpenRef after checking
      prevOpenRef.current = open;
    }, [open, enabled, refreshFirstPage]);

    // Setup Intersection Observer for infinite scroll
    useEffect(() => {
      if (!enabled || !open) return;

      const sentinel = sentinelRef.current;
      const root = listRef.current;
      if (!sentinel || !root) return;

      const observer = new IntersectionObserver(
        (entries) => {
          const [entry] = entries;
          if (entry.isIntersecting && !isReachingEnd && !isLoadingMore) {
            loadMore();
          }
        },
        {
          root,
          rootMargin: '0px',
          threshold: 0.1
        }
      );

      observer.observe(sentinel);

      return () => {
        observer.disconnect();
      };
    }, [enabled, open, isReachingEnd, isLoadingMore, loadMore, items.length]);

    const handleNotificationClick = async (notification: NotificationItem) => {
      // Mark as read if not already read
      if (!notification.is_read) {
        try {
          // Optimistic update: update UI immediately
          mutateItem(notification.id, { is_read: true });
          // Call API to mark as read
          await markAsRead([notification.id]);
          // Update count badge after successful API call
          mutateCount();
        } catch (error) {
          // Rollback on error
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
      // Handle navigation or action based on notification metadata
      // if (notification.metadata?.link_web) {
      //   window.location.href = notification.metadata.link_web;
      // }
      if (onClose) {
        onClose();
      }
    };

    const handleMarkAllAsRead = async () => {
      try {
        setIsMarkingAllAsRead(true);
        // Optimistic update: update all items to is_read: true
        mutateAllItems({ is_read: true });
        // Call API to mark all as read
        await markAllAsRead();
        // Refetch count and list after successful API call
        mutateCount();
        refreshFirstPage();
      } catch (error) {
        // Rollback on error
        mutateAllItems({ is_read: false });
        console.error('Failed to mark all notifications as read:', error);
      } finally {
        setIsMarkingAllAsRead(false);
      }
    };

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

    const renderSkeleton = () => {
      return Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className={styles.notificationItem}>
          <div className={styles.notificationContent}>
            <Skeleton active title={{ width: '70%' }} paragraph={{ rows: 2, width: ['90%', '40%'] }} />
          </div>
        </div>
      ));
    };

    const showEmptyState = !isLoading && items.length === 0 && hasLoadedOnce;

    return (
      <div className={styles.notificationDropdown}>
        {!showEmptyState && (
          <div className={styles.header}>
            <div className={styles.headerTitle}>Thông báo</div>
            <button className={styles.markAllButton} onClick={handleMarkAllAsRead} disabled={isMarkingAllAsRead}>
              {isMarkingAllAsRead ? 'Đang xử lý...' : 'Đánh dấu tất cả đã đọc'}
            </button>
          </div>
        )}
        <div ref={listRef} className={styles.notificationList}>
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
  }
);

NotificationDropdown.displayName = 'NotificationDropdown';

export default NotificationDropdown;
