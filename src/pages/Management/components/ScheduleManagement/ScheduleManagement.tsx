import { Layout, Spin, Tabs } from 'antd';
import { useCallback, useEffect, useMemo, useState } from 'react';

import IconPlus from '@/assets/Icons/icon_plus';
import { useGetModalAtom } from '@/atoms';
import { Button } from '@/components/ui';
import { messageError, messageSuccess, useAppointments, useUpdateAppointment } from '@/hooks';
import { AppointmentStatus } from '@/types/book-appointment';
import { MODAL_TYPES } from '@/utils';

import AppointmentCard from './AppointmentCard/appointment-card';
import AppointmentModal from './AppointmentModal/appointment-modal';
import styles from './ScheduleManagement.module.scss';

export default function AppointmentManager() {
  const [activeTab, setActiveTab] = useState('approved');
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const { openModal, isVisibleModal } = useGetModalAtom();
  const { updateAppointment, isLoading: isUpdating } = useUpdateAppointment();

  // Map tab keys to API filter parameters
  const getTabFilters = useCallback((tab: string) => {
    switch (tab) {
      case 'offline':
        // "Tại phòng khám" tab filters by mode='onsite' (not status)
        return { mode: 'onsite' };
      case 'approved':
      case 'online':
      case 'rejected':
        // Other tabs filter by status
        return { status: tab };
      default:
        return {};
    }
  }, []);

  const tabFilters = useMemo(() => getTabFilters(activeTab), [activeTab, getTabFilters]);

  // Fetch appointments filtered by active tab with infinite scroll
  const { items, isLoading, isLoadingMore, loadMore, refreshAll } = useAppointments({
    limit: 10,
    ...tabFilters
  });

  // Handle accept appointment
  const handleAccept = useCallback(
    async (id: number) => {
      try {
        setUpdatingId(id);
        await updateAppointment(id, AppointmentStatus.APPROVED);
        // Refresh the appointments list after successful update
        refreshAll();
        messageSuccess('Chấp nhận thành công', 'Lịch hẹn đã được chấp nhận');
      } catch (error) {
        console.error('Failed to accept appointment:', error);
        messageError('Chấp nhận thất bại', 'Không thể chấp nhận lịch hẹn. Vui lòng thử lại.');
      } finally {
        setUpdatingId(null);
      }
    },
    [updateAppointment, refreshAll]
  );

  // Handle reject appointment
  const handleReject = useCallback(
    async (id: number) => {
      try {
        setUpdatingId(id);
        await updateAppointment(id, AppointmentStatus.REJECTED);
        // Refresh the appointments list after successful update
        refreshAll();
        messageSuccess('Từ chối thành công', 'Lịch hẹn đã được từ chối');
      } catch (error) {
        console.error('Failed to reject appointment:', error);
        messageError('Từ chối thất bại', 'Không thể từ chối lịch hẹn. Vui lòng thử lại.');
      } finally {
        setUpdatingId(null);
      }
    },
    [updateAppointment, refreshAll]
  );

  // TODO: Replace with real API call to get tab counts
  // Fake tab counts for now - will implement API call later
  const tabCounts = useMemo(() => {
    return {
      approved: 12,
      online: 8,
      offline: 5,
      rejected: 3
    };
  }, []);

  // Infinite scroll: Load more when scrolling near the bottom
  const handleScroll = useCallback(() => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;

    if (scrollTop + clientHeight >= scrollHeight - 100) {
      loadMore();
    }
  }, [loadMore]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const tabItems = [
    {
      key: 'approved',
      label: (
        <span>
          Đã duyệt <span className={`${styles.badge} ${styles.approved}`}>{tabCounts.approved}</span>
        </span>
      )
    },
    {
      key: 'online',
      label: (
        <span>
          Khám Online <span className={`${styles.badge} ${styles.online}`}>{tabCounts.online}</span>
        </span>
      )
    },
    {
      key: 'offline',
      label: (
        <span>
          Tại phòng khám <span className={`${styles.badge} ${styles.clinic}`}>{tabCounts.offline}</span>
        </span>
      )
    },
    {
      key: 'rejected',
      label: (
        <span>
          Từ chối <span className={`${styles.badge} ${styles.rejected}`}>{tabCounts.rejected}</span>
        </span>
      )
    }
  ];

  return (
    <Layout.Content className={styles.content}>
      <div className={styles.header}>
        <h1 className={styles.title}>Quản lý lịch hẹn</h1>
        <Button
          onClick={() => openModal(MODAL_TYPES.APPOINTMENT_MODAL)}
          variant='outlined'
          icon={<IconPlus />}
          className={styles.createBtn}
        >
          Tạo lịch hẹn
        </Button>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} className={styles.tabs} />

      <div className={styles.appointmentsList}>
        {isLoading ? (
          <Spin size='large' />
        ) : !items || items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>Không có lịch hẹn nào</div>
        ) : (
          <>
            {items.map((appointment) => (
              <AppointmentCard
                key={`${activeTab}-${appointment?.id ?? 'unknown'}`}
                appointment={appointment}
                onAccept={handleAccept}
                onReject={handleReject}
                isLoading={isUpdating && updatingId === appointment.id}
              />
            ))}
            {isLoadingMore && (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <Spin size='large' />
              </div>
            )}
          </>
        )}
      </div>
      <AppointmentModal open={isVisibleModal === MODAL_TYPES.APPOINTMENT_MODAL} onClose={() => openModal(null)} />
    </Layout.Content>
  );
}
