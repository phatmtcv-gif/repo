import { Layout, Spin, Tabs } from 'antd';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import IconPlus from '@/assets/Icons/icon_plus';
import { useGetModalAtom } from '@/atoms';
import { Button, SpinLoading } from '@/components/ui';
import { messageError, messageSuccess, useAppointmentCounts, useAppointments, useUpdateAppointment } from '@/hooks';
import { AppointmentStatus } from '@/types/book-appointment';
import { MODAL_TYPES } from '@/utils';

import AppointmentCard from './AppointmentCard/appointment-card';
import AppointmentModal from './AppointmentModal/appointment-modal';
import styles from './ScheduleManagement.module.scss';

export default function AppointmentManager() {
  const [activeTab, setActiveTab] = useState('approved');
  const { openModal, isVisibleModal } = useGetModalAtom();
  const { updateAppointment, isLoading: isUpdating } = useUpdateAppointment();
  const isFirstMount = useRef(true);

  // Map tab keys to API filter parameters
  const getTabFilters = useCallback((tab: string) => {
    switch (tab) {
      case 'offline':
        // "Tại phòng khám" tab filters by mode='onsite' (not status)
        return { mode: 'onsite', status: 'new' };
      case 'online':
        return { mode: 'online', status: 'new' };
      case 'rejected':
      case 'approved':
        // Other tabs filter by status
        return { status: tab };
      default:
        return {};
    }
  }, []);

  const tabFilters = useMemo(() => getTabFilters(activeTab), [activeTab, getTabFilters]);

  // Memoize options to prevent creating new object reference on every render
  const appointmentOptions = useMemo(
    () => ({
      limit: 5,
      ...tabFilters
    }),
    [tabFilters]
  );

  // Fetch appointments filtered by active tab with infinite scroll
  const { items, isLoading, isLoadingMore, loadMore, refreshAll } = useAppointments(appointmentOptions);

  // Fetch appointment counts from API
  const { counts: tabCounts, refetch: refetchCounts } = useAppointmentCounts();

  // Refetch appointments and counts when tab changes (skip initial mount)
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    refreshAll();
    refetchCounts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  // Handle accept appointment
  const handleAccept = useCallback(
    async (id: number) => {
      try {
        await updateAppointment(id, AppointmentStatus.APPROVED);
        // Refresh the appointments list and counts after successful update
        refreshAll();
        refetchCounts();
        messageSuccess('Chấp nhận thành công', 'Lịch hẹn đã được chấp nhận');
      } catch {
        messageError('Chấp nhận thất bại', 'Không thể chấp nhận lịch hẹn. Vui lòng thử lại.');
      }
    },
    [updateAppointment, refreshAll, refetchCounts]
  );

  // Handle reject appointment
  const handleReject = useCallback(
    async (id: number) => {
      try {
        await updateAppointment(id, AppointmentStatus.REJECTED);
        // Refresh the appointments list and counts after successful update
        refreshAll();
        refetchCounts();
        messageSuccess('Từ chối thành công', 'Lịch hẹn đã được từ chối');
      } catch (error) {
        console.error('Failed to reject appointment:', error);
        messageError('Từ chối thất bại', 'Không thể từ chối lịch hẹn. Vui lòng thử lại.');
      }
    },
    [updateAppointment, refreshAll, refetchCounts]
  );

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
      {isUpdating && <SpinLoading size='large' overlay={true} />}

      <div className={styles.appointmentsList}>
        {isLoading ? (
          <Spin size='large' />
        ) : !items || items.length === 0 ? (
          <div style={{ textAlign: 'center' }}>Không có lịch hẹn nào</div>
        ) : (
          <>
            {items.map((appointment) => (
              <AppointmentCard
                key={`${activeTab}-${appointment?.id ?? 'unknown'}`}
                appointment={appointment}
                onAccept={handleAccept}
                onReject={handleReject}
                isLoading={isUpdating}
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
