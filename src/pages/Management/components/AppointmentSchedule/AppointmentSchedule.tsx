import { Layout, Spin, Tabs } from 'antd';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { messageWarning, useAppointmentCounts, useCancelPatientAppointment, usePatientAppointments } from '@/hooks';

import styles from './AppointmentSchedule.module.scss';
import CancelAppointmentModal from './CancelAppointmentModal/CancelAppointmentModal';
import PatientAppointmentCard from './PatientAppointmentCard/PatientAppointmentCard';

export default function AppointmentSchedule() {
  const [activeTab, setActiveTab] = useState('all');
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const selectedAppointmentIdRef = useRef<number | null>(null);
  const isFirstMount = useRef(true);
  const { cancelAppointment, isLoading: isCancelling } = useCancelPatientAppointment();

  // Map tab keys to API filter parameters
  const getTabFilters = useCallback((tab: string) => {
    const baseFilters: { limit: number; status?: string } = {
      limit: 10
    };

    switch (tab) {
      case 'upcoming':
        return { ...baseFilters, status: 'approved' };
      case 'pending':
        return { ...baseFilters, status: 'new' };
      case 'completed':
        return { ...baseFilters, status: 'completed' };
      case 'rejected':
        return { ...baseFilters, status: 'rejected' };
      case 'all':
      default:
        return baseFilters;
    }
  }, []);

  const tabFilters = useMemo(() => getTabFilters(activeTab), [activeTab, getTabFilters]);

  // Fetch appointments filtered by active tab with infinite scroll
  const { items, isLoading, isLoadingMore, loadMore, refreshAll } = usePatientAppointments(tabFilters);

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

  // Calculate counts for tabs
  const allCount = useMemo(() => {
    return (
      (tabCounts.approved || 0) + (tabCounts.rejected || 0) + (tabCounts.completed || 0) + (tabCounts.pending || 0)
    );
  }, [tabCounts]);

  const pendingCount = tabCounts.pending || 0;

  // Handle cancel appointment
  const handleCancelClick = useCallback((appointmentId: number) => {
    selectedAppointmentIdRef.current = appointmentId;
    setIsCancelModalOpen(true);
  }, []);

  const handleCloseCancelModal = useCallback(() => {
    setIsCancelModalOpen(false);
    selectedAppointmentIdRef.current = null;
  }, []);

  const handleConfirmCancel = useCallback(
    async (reason: string) => {
      const appointmentId = selectedAppointmentIdRef.current;
      if (!appointmentId) return;

      try {
        await cancelAppointment({
          appointmentId,
          reason_reject: reason
        });
        setIsCancelModalOpen(false);
        selectedAppointmentIdRef.current = null;
        // Show success toast
        messageWarning('Huỷ lịch hẹn thành công', 'Lịch hẹn đã được huỷ thành công.');
        // Refresh appointments and counts
        refreshAll();
        refetchCounts();
      } catch (error) {
        // Error is handled by the hook's error handler
        console.error('Failed to cancel appointment:', error);
      }
    },
    [cancelAppointment, refreshAll, refetchCounts]
  );

  const tabItems = [
    {
      key: 'all',
      label: (
        <span>
          Tất cả <span className={`${styles.badge} ${styles.all}`}>{allCount}</span>
        </span>
      )
    },
    {
      key: 'upcoming',
      label: (
        <span>
          Sắp diễn ra <span className={`${styles.badge} ${styles.upcoming}`}>{tabCounts.approved || 0}</span>
        </span>
      )
    },
    {
      key: 'pending',
      label: (
        <span>
          Chờ phản hồi <span className={`${styles.badge} ${styles.pending}`}>{pendingCount}</span>
        </span>
      )
    },
    {
      key: 'completed',
      label: (
        <span>
          Hoàn tất <span className={`${styles.badge} ${styles.completed}`}>{tabCounts.completed || 0}</span>
        </span>
      )
    },
    {
      key: 'rejected',
      label: (
        <span>
          Đã hủy <span className={`${styles.badge} ${styles.rejected}`}>{tabCounts.rejected || 0}</span>
        </span>
      )
    }
  ];

  return (
    <Layout.Content className={styles.content}>
      <div className={styles.header}>
        <h1 className={styles.title}>Lịch khám</h1>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} className={styles.tabs} />

      <div className={styles.appointmentsList}>
        {isLoading && items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Spin size='large' />
          </div>
        ) : items.length === 0 ? (
          <div className={styles.emptyState}>Không có lịch khám nào</div>
        ) : (
          <>
            {items.map((appointment) => (
              <PatientAppointmentCard
                key={`${appointment?.id ?? 'unknown'}`}
                appointment={appointment}
                onCancelClick={handleCancelClick}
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

      <CancelAppointmentModal
        open={isCancelModalOpen}
        onClose={handleCloseCancelModal}
        onConfirm={handleConfirmCancel}
        isLoading={isCancelling}
        appointment={items.find((item) => item.id === selectedAppointmentIdRef.current) || null}
      />
    </Layout.Content>
  );
}
