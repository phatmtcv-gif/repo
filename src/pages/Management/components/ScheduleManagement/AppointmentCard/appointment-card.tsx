import dayjs from 'dayjs';

import { Avatar } from 'antd';
import { useCallback, useMemo } from 'react';

import { IconGoogleMeet, IconMarkerPin02 } from '@/assets/Icons';
import { Button } from '@/components/ui';
import { AppointmentResponse } from '@/types/book-appointment';

import styles from './appointment-card.module.scss';

interface AppointmentCardProps {
  appointment: AppointmentResponse;
  onAccept?: (appointment: AppointmentResponse) => void;
  onReject?: (appointment: AppointmentResponse) => void;
  onConfirmDone?: (appointment: AppointmentResponse) => void;
  isLoading?: boolean;
}

/**
 * Convert minutes from midnight to HH:mm format
 */
const formatTimeFromMinutes = (minutes: number | null | undefined): string => {
  if (minutes == null || typeof minutes !== 'number' || isNaN(minutes)) {
    return '--:--';
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
};

/**
 * Format booking day from DD-MM-YYYY to display format
 */
const formatBookingDate = (bookingDay: string | null | undefined): string => {
  if (!bookingDay || typeof bookingDay !== 'string') {
    return 'Ngày không hợp lệ';
  }
  const date = dayjs(bookingDay, 'DD-MM-YYYY');
  if (!date.isValid()) return bookingDay;
  return date.format('DD [tháng] MM, YYYY');
};

/**
 * Get display status for UI
 * Returns the actual appointment status: 'new', 'approved', 'rejected', or 'done'
 */
const getAppointmentStatus = (appointment: AppointmentResponse | null | undefined): string => {
  if (!appointment) return 'new';
  return appointment.status || 'new';
};

/**
 * Safely get notes string
 */
const getNotes = (notes: string | null | undefined): string => {
  if (!notes || typeof notes !== 'string') {
    return 'Không có mô tả';
  }
  return notes;
};

/**
 * Safely get notes substring for condition link
 */
const getNotesPreview = (notes: string | null | undefined, maxLength = 50): string => {
  if (!notes || typeof notes !== 'string') {
    return 'Không có';
  }
  return notes.length > maxLength ? notes.substring(0, maxLength) : notes;
};

export default function AppointmentCard({
  appointment,
  onAccept,
  onReject,
  onConfirmDone,
  isLoading = false
}: AppointmentCardProps) {
  // Memoized computed values - must be before early return
  const appointmentStatus = useMemo(() => getAppointmentStatus(appointment), [appointment]);
  const isOnline = useMemo(() => appointment?.appointment_type === 'online', [appointment?.appointment_type]);
  const linkOnline = useMemo(() => appointment?.link_online?.trim() || '', [appointment?.link_online]);
  const hasMeetLink = useMemo(() => isOnline || linkOnline !== '', [isOnline, linkOnline]);

  const timeStr = useMemo(
    () => `${formatTimeFromMinutes(appointment?.start_time)} - ${formatTimeFromMinutes(appointment?.end_time)}`,
    [appointment?.start_time, appointment?.end_time]
  );
  const dateStr = useMemo(() => formatBookingDate(appointment?.booking_day), [appointment?.booking_day]);
  const platform = useMemo(() => {
    if (isOnline && appointmentStatus === 'approved' && linkOnline) {
      return linkOnline;
    }
    return isOnline ? 'Online - Google Meet' : 'Tại phòng khám';
  }, [isOnline, appointmentStatus, linkOnline]);

  const appointmentId = appointment?.id ?? 'N/A';
  const notesPreview = useMemo(
    () => getNotesPreview(appointment?.specialty_sub_name),
    [appointment?.specialty_sub_name]
  );
  const notes = useMemo(
    () => getNotes(appointment?.notes?.length > 0 ? appointment?.notes : appointment?.initial_description),
    [appointment?.notes, appointment?.initial_description]
  );
  const isRejected = appointmentStatus === 'rejected';

  // Get rejection reason from API
  const rejectionReason = useMemo(() => {
    if (isRejected) {
      return appointment?.reason_reject || '';
    }
    return '';
  }, [isRejected, appointment?.reason_reject]);

  // Get rejection status text based on reject_by field
  const rejectionStatusText = useMemo(() => {
    if (!isRejected) return '';
    const rejectBy = appointment?.reject_by;
    if (rejectBy === 'patient') {
      return 'Bệnh nhân từ chối';
    }
    // Default to doctor rejection
    return 'Bác sĩ từ chối';
  }, [isRejected, appointment?.reject_by]);

  // Memoized handlers
  const handleAccept = useCallback(() => {
    if (appointment && onAccept) {
      onAccept(appointment);
    }
  }, [appointment, onAccept]);

  const handleReject = useCallback(() => {
    if (appointment && onReject) {
      onReject(appointment);
    }
  }, [appointment, onReject]);

  const handleEnterAppointment = useCallback(() => {
    if (linkOnline) {
      window.open(linkOnline, '_blank', 'noopener,noreferrer');
    }
  }, [linkOnline]);

  const handleConfirmDone = useCallback(() => {
    if (appointment && onConfirmDone) {
      onConfirmDone(appointment);
    }
  }, [appointment, onConfirmDone]);

  // Safety check for appointment
  if (!appointment) {
    return null;
  }

  return (
    <div className={`${styles.card} ${isRejected ? styles.rejected : ''}`}>
      <div className={styles.cardContent}>
        <div className={styles.patientInfo}>
          <Avatar size={48} className={styles.avatar} src={appointment?.patient_avatar ?? ''} />
          <div className={styles.patientDetails}>
            <h3 className={styles.patientName}>{appointment?.patient_name || `ID: ${appointmentId}`}</h3>
            <div className={styles.condition}>
              <span className={styles.conditionLabel}>Bệnh lý</span>
              {isRejected ? (
                <span className={styles.conditionLink}>{notesPreview}</span>
              ) : (
                <a href='#' className={styles.conditionLink}>
                  {notesPreview}
                </a>
              )}
            </div>
            <p className={styles.description}>{notes}</p>
          </div>
        </div>

        <div className={styles.appointmentDetails}>
          <div className={styles.detailsInfo}>
            <div className={styles.timeSection}>
              <div className={styles.label}>Thời gian đặt lịch khám</div>
              <div className={styles.timeDateContainer}>
                <div className={styles.time}>{timeStr}</div>
                <div className={styles.date}>{dateStr}</div>
              </div>
            </div>

            <div className={styles.statusSection}>
              {isOnline ? <IconGoogleMeet /> : <IconMarkerPin02 />}
              <div className={styles.status}>
                <div className={styles.label}>Hình thức</div>
                <span>{platform}</span>
              </div>
            </div>
          </div>
          {isRejected && (
            <div className={styles.rejectionContainer}>
              <div className={styles.rejectionStatus}>{rejectionStatusText}</div>
              {rejectionReason?.trim() && <div className={styles.rejectionReason}>{rejectionReason}</div>}
            </div>
          )}
          <div className={styles.actions}>
            {appointmentStatus === 'new' ? (
              // New appointments: Show Accept/Reject buttons
              <>
                <Button
                  variant='outlined'
                  block
                  className={styles.cancelBtn}
                  onClick={handleReject}
                  disabled={isLoading}
                  loading={isLoading}
                >
                  Từ chối
                </Button>
                <Button
                  variant='filled'
                  block
                  className={styles.enterBtn}
                  onClick={handleAccept}
                  disabled={isLoading}
                  loading={isLoading}
                >
                  Chấp nhận
                </Button>
              </>
            ) : appointmentStatus === 'approved' ? (
              // Approved online/both appointments: Show "Enter appointment" and "Confirm done" buttons
              <>
                <Button
                  variant='outlined'
                  block
                  className={styles.confirmDoneBtn}
                  onClick={handleConfirmDone}
                  disabled={isLoading}
                >
                  Đóng phiên khám
                </Button>
                {hasMeetLink && !isRejected && (
                  <Button variant='filled' block className={styles.enterBtn} onClick={handleEnterAppointment}>
                    Vào phòng khám
                  </Button>
                )}
              </>
            ) : appointmentStatus === 'completed' ? (
              // Completed appointments: Show "Đã khám" button
              <Button variant='outlined' block disabled className={styles.doneBtn}>
                Đã khám
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
