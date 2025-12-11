import { Layout, Spin, Tabs } from 'antd';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import IconPlus from '@/assets/Icons/icon_plus';
import { useGetModalAtom } from '@/atoms';
import PageTitle from '@/components/PageTitle/PageTitle';
import { Button, SpinLoading } from '@/components/ui';
import { messageError, messageSuccess, useAppointmentCounts, useAppointments, useUpdateAppointment } from '@/hooks';
import { AppointmentResponse, AppointmentStatus } from '@/types/book-appointment';
import { ListMenuKeys, MODAL_TYPES } from '@/utils';

import AppointmentCard from './AppointmentCard/appointment-card';
import AppointmentModal from './AppointmentModal/appointment-modal';
import ConfirmAppointmentModal from './ConfirmAppointmentModal/confirm-appointment-modal';
import ConfirmDoneAppointmentModal from './ConfirmDoneAppointmentModal/confirm-done-appointment-modal';
import RejectAppointmentModal from './RejectAppointmentModal/reject-appointment-modal';
import styles from './ScheduleManagement.module.scss';

export default function AppointmentManager({
  setMenuKey
}: {
  setMenuKey: (key: (typeof ListMenuKeys)[keyof typeof ListMenuKeys]) => void;
}) {
  const [activeTab, setActiveTab] = useState('approved');
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentResponse | null>(null);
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
      case 'completed':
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

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const isApproved = urlParams.get('is_approved');

    if (isApproved) {
      openModal(MODAL_TYPES.APPOINTMENT_MODAL);
    }
  }, []);

  // Handle accept appointment - open confirmation modal
  const handleAccept = useCallback(
    (appointment: AppointmentResponse) => {
      setSelectedAppointment(appointment);
      openModal(MODAL_TYPES.CONFIRM_APPOINTMENT_MODAL);
    },
    [openModal]
  );

  // Handle confirm appointment after modal confirmation
  const handleConfirmAppointment = useCallback(async () => {
    if (!selectedAppointment) return;

    try {
      await updateAppointment({
        id: selectedAppointment?.id ?? 0,
        params: {
          status: AppointmentStatus.APPROVED
        }
      });
      // Refresh the appointments list and counts after successful update
      refreshAll();
      refetchCounts();
      messageSuccess('Chấp nhận thành công', 'Lịch hẹn đã được chấp nhận');
      openModal(null);
      setSelectedAppointment(null);
    } catch {
      messageError('Chấp nhận thất bại', 'Không thể chấp nhận lịch hẹn. Vui lòng thử lại.');
    }
  }, [selectedAppointment, updateAppointment, refreshAll, refetchCounts, openModal]);

  // Handle close confirmation modal
  const handleCloseConfirmModal = useCallback(() => {
    openModal(null);
    setSelectedAppointment(null);
  }, [openModal]);

  // Handle reject appointment - open rejection modal
  const handleReject = useCallback(
    (appointment: AppointmentResponse) => {
      setSelectedAppointment(appointment);
      openModal(MODAL_TYPES.REJECT_APPOINTMENT_MODAL);
    },
    [openModal]
  );

  // Handle confirm rejection after modal confirmation
  const handleConfirmRejection = useCallback(
    async (reasonText: string) => {
      if (!selectedAppointment) return;

      try {
        await updateAppointment({
          id: selectedAppointment?.id ?? 0,
          params: {
            status: AppointmentStatus.REJECTED,
            reason_reject: reasonText
          }
        });
        // Refresh the appointments list and counts after successful update
        refreshAll();
        refetchCounts();
        messageSuccess('Từ chối thành công', 'Lịch hẹn đã được từ chối');
        openModal(null);
        setSelectedAppointment(null);
      } catch (error) {
        console.error('Failed to reject appointment:', error);
        messageError('Từ chối thất bại', 'Không thể từ chối lịch hẹn. Vui lòng thử lại.');
      }
    },
    [selectedAppointment, updateAppointment, refreshAll, refetchCounts, openModal]
  );

  // Handle close rejection modal
  const handleCloseRejectModal = useCallback(() => {
    openModal(null);
    setSelectedAppointment(null);
  }, [openModal]);

  // Handle confirm done appointment - open confirmation modal
  const handleConfirmDone = useCallback(
    (appointment: AppointmentResponse) => {
      setSelectedAppointment(appointment);
      openModal(MODAL_TYPES.CONFIRM_DONE_APPOINTMENT_MODAL);
    },
    [openModal]
  );

  // Handle confirm done appointment after modal confirmation
  const handleConfirmDoneAppointment = useCallback(async () => {
    if (!selectedAppointment) return;

    try {
      await updateAppointment({
        id: selectedAppointment?.id ?? 0,
        params: {
          status: 'completed'
        }
      });
      // Refresh the appointments list and counts after successful update
      refreshAll();
      refetchCounts();
      messageSuccess('Xác nhận đã khám thành công', 'Lịch hẹn đã được xác nhận đã khám');
      openModal(null);
      setSelectedAppointment(null);
      setMenuKey(ListMenuKeys.TREATMENT);
    } catch (error) {
      console.error('Failed to confirm done appointment:', error);
      messageError('Xác nhận thất bại', 'Không thể xác nhận đã khám. Vui lòng thử lại.');
    }
  }, [selectedAppointment, updateAppointment, refreshAll, refetchCounts, openModal, setMenuKey]);

  // Handle close confirm done modal
  const handleCloseConfirmDoneModal = useCallback(() => {
    openModal(null);
    setSelectedAppointment(null);
  }, [openModal]);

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
    },
    {
      key: 'completed',
      label: (
        <span>
          Đã Khám <span className={`${styles.badge} ${styles.completed}`}>{tabCounts.completed}</span>
        </span>
      )
    }
  ];

  return (
    <Layout.Content className={styles.content}>
      <div className={styles.header}>
        <PageTitle title='Quản lý lịch hẹn' />
        <Button
          onClick={() => openModal(MODAL_TYPES.APPOINTMENT_MODAL)}
          variant='outlined'
          icon={<IconPlus />}
          className={styles.createBtn}
        >
          Tạo lịch làm việc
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
                onConfirmDone={handleConfirmDone}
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
      <ConfirmAppointmentModal
        open={isVisibleModal === MODAL_TYPES.CONFIRM_APPOINTMENT_MODAL}
        onClose={handleCloseConfirmModal}
        appointment={selectedAppointment}
        onConfirm={handleConfirmAppointment}
        isLoading={isUpdating}
      />
      <RejectAppointmentModal
        open={isVisibleModal === MODAL_TYPES.REJECT_APPOINTMENT_MODAL}
        onClose={handleCloseRejectModal}
        appointment={selectedAppointment}
        onConfirm={handleConfirmRejection}
        isLoading={isUpdating}
      />
      <ConfirmDoneAppointmentModal
        open={isVisibleModal === MODAL_TYPES.CONFIRM_DONE_APPOINTMENT_MODAL}
        onClose={handleCloseConfirmDoneModal}
        appointment={selectedAppointment}
        onConfirm={handleConfirmDoneAppointment}
        isLoading={isUpdating}
      />
    </Layout.Content>
  );
}
