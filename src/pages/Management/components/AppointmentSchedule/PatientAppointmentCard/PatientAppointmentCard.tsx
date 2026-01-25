import dayjs from 'dayjs';

import { Dropdown } from 'antd';
import type { MenuProps } from 'antd';
import { useCallback, useMemo } from 'react';

import { IconGoogleMeet, IconMarkerPin02 } from '@/assets/Icons';
import { Button } from '@/components/ui';
import { messageError } from '@/hooks';
import { AppointmentResponse } from '@/types/book-appointment';

import { MoreOutlined } from '@ant-design/icons';

import styles from './PatientAppointmentCard.module.scss';

interface PatientAppointmentCardProps {
  appointment: AppointmentResponse;
  onCancelClick?: (appointmentId: number) => void;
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
  return date.format('DD/MM/YYYY');
};

/**re
 * Get appointment status
 */
const getAppointmentStatus = (appointment: AppointmentResponse | null | undefined): string => {
  if (!appointment) return 'new';
  return appointment.status || 'new';
};

/**
 * Format price with thousand separators
 */
const formatPrice = (price: number | null | undefined): string => {
  if (price == null || typeof price !== 'number' || isNaN(price)) {
    return '0';
  }
  return price.toLocaleString('vi-VN');
};

/**
 * Get Google Maps URL for address
 */
const getGoogleMapsUrl = (address: string): string => {
  const encodedAddress = encodeURIComponent(address);
  return `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
};

export default function PatientAppointmentCard({ appointment, onCancelClick }: PatientAppointmentCardProps) {
  const appointmentStatus = useMemo(() => getAppointmentStatus(appointment), [appointment]);
  const isOnline = useMemo(() => appointment?.appointment_type === 'online', [appointment?.appointment_type]);
  const linkOnline = useMemo(() => appointment?.link_online?.trim() || '', [appointment?.link_online]);
  const isRejected = appointmentStatus === 'rejected';
  const isPending = appointmentStatus === 'new';
  const isApproved = appointmentStatus === 'approved';
  const isDone = appointmentStatus === 'completed';

  // Get doctor info from appointment data
  const doctorName = useMemo(() => {
    return appointment?.doctor_name || 'Bác sĩ';
  }, [appointment?.doctor_name]);

  const doctorAvatar = useMemo(() => {
    return appointment?.doctor_avatar || '';
  }, [appointment?.doctor_avatar]);

  const doctorTitle = useMemo(() => {
    // For now, we'll use a placeholder or fetch from doctor profile
    // This might need to be added to the API response
    return appointment?.doctor_title || '';
  }, [appointment]);

  const clinicAddress = useMemo(() => {
    // Check if appointment has clinic address
    if (appointment?.clinic_address) {
      return appointment.clinic_address;
    }
    // Otherwise use doctor's clinic address
    return '';
  }, [appointment]);

  const timeStr = useMemo(
    () => `${formatTimeFromMinutes(appointment?.start_time)}-${formatTimeFromMinutes(appointment?.end_time)}`,
    [appointment?.start_time, appointment?.end_time]
  );
  const dateStr = useMemo(() => formatBookingDate(appointment?.booking_day), [appointment?.booking_day]);
  const mobileDateStr = useMemo(() => {
    if (!appointment?.booking_day) return '';
    const date = dayjs(appointment.booking_day, 'DD-MM-YYYY');
    return date.isValid() ? date.format('DD/MM/YYYY') : appointment.booking_day;
  }, [appointment?.booking_day]);

  const pathology = useMemo(
    () => appointment?.specialty_sub_name || appointment?.initial_description || 'Không có',
    [appointment?.specialty_sub_name, appointment?.initial_description]
  );

  const message = useMemo(
    () => appointment?.notes || appointment?.initial_description || 'Không có mô tả',
    [appointment?.notes, appointment?.initial_description]
  );

  const priceFormatted = useMemo(() => `${formatPrice(appointment?.price || 0)} đ/lần`, [appointment?.price]);

  const rejectionMessage = useMemo(() => {
    if (!isRejected) return '';
    const rejectBy = appointment?.reject_by;
    const reason = appointment?.reason_reject || '';

    if (rejectBy === 'doctor') {
      return reason
        ? `Bác sĩ từ chối khám bệnh vì ${reason}`
        : 'Bác sĩ từ chối khám bệnh vì cảm thấy Khách hàng chưa phù hợp. Giờ khám hơi kết cho bác sĩ.';
    }
    // Default to patient rejection
    return reason ? `Bệnh nhân huỷ lịch hẹn vì ${reason}` : 'Bệnh nhân huỷ lịch hẹn';
  }, [isRejected, appointment?.reject_by, appointment?.reason_reject]);

  // Format doctor name with title
  const doctorDisplayName = useMemo(() => {
    if (doctorTitle) {
      return `${doctorTitle} - ${doctorName}`;
    }
    return doctorName;
  }, [doctorName, doctorTitle]);

  // Get status badge text
  const statusBadgeText = useMemo(() => {
    if (isPending) return 'Chờ phản hồi';
    if (isApproved) return 'Đã đồng ý';
    if (isDone) return 'Hoàn tất';
    if (isRejected) return 'Đã hủy';
    return '';
  }, [isPending, isApproved, isDone, isRejected]);

  // Handlers
  const handleEnterAppointment = useCallback(() => {
    if (linkOnline) {
      window.open(linkOnline, '_blank', 'noopener,noreferrer');
    }
  }, [linkOnline]);

  const handleOpenGoogleMap = useCallback(() => {
    if (clinicAddress) {
      const url = getGoogleMapsUrl(clinicAddress);
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      messageError('Không tìm thấy địa chỉ phòng khám');
    }
  }, [clinicAddress]);

  const handleCancelClick = useCallback(() => {
    if (appointment?.id && onCancelClick) {
      onCancelClick(appointment.id);
    }
  }, [appointment?.id, onCancelClick]);

  // Menu items for dropdown
  const menuItems: MenuProps['items'] = useMemo(() => {
    if (isRejected) {
      return [];
    }
    if (isDone) {
      // For completed appointments, show view more options
      return [
        {
          key: 'viewMore',
          label: 'Xem thêm'
          // TODO: Add onClick handler to view appointment details/prescription
        }
      ];
    }
    return [
      {
        key: 'cancel',
        label: 'Huỷ lịch hẹn',
        onClick: handleCancelClick
      }
    ];
  }, [isRejected, isDone, handleCancelClick]);

  // Safety check
  if (!appointment) {
    return null;
  }

  // Render button based on status and appointment type
  const renderButton = () => {
    if (isPending) {
      return (
        <div className={styles.pendingButtonContainer}>
          <Button variant='outlined' disabled className={styles.pendingBtn}>
            Vào khám với Bác Sĩ
          </Button>
          <Dropdown menu={{ items: menuItems }} trigger={['click']} placement='bottomRight'>
            <button className={styles.ellipsisBtn} type='button'>
              <MoreOutlined />
            </button>
          </Dropdown>
        </div>
      );
    }

    if (isApproved) {
      if (isOnline) {
        return (
          <div className={styles.approvedButtonContainer}>
            <Button variant='filled' className={styles.enterBtn} onClick={handleEnterAppointment}>
              Vào khám với Bác Sĩ
            </Button>
            <Dropdown menu={{ items: menuItems }} trigger={['click']} placement='bottomRight'>
              <button className={styles.ellipsisBtn} type='button'>
                <MoreOutlined />
              </button>
            </Dropdown>
          </div>
        );
      } else {
        return (
          <div className={styles.approvedButtonContainer}>
            <Button variant='filled' className={styles.enterBtn} onClick={handleOpenGoogleMap}>
              Mở Google Map
            </Button>
            <Dropdown menu={{ items: menuItems }} trigger={['click']} placement='bottomRight'>
              <button className={styles.ellipsisBtn} type='button'>
                <MoreOutlined />
              </button>
            </Dropdown>
          </div>
        );
      }
    }

    if (isDone) {
      // Hide all buttons when status is completed
      return null;
    }

    if (isRejected) {
      // No button for rejected
      return null;
    }

    return null;
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardContent}>
        <div className={styles.doctorInfo}>
          <div className={styles.doctorInfoHeader}>
            <img src={doctorAvatar} alt={doctorName} className={styles.avatar} />
            <h3 className={styles.doctorName}>{doctorDisplayName}</h3>

            <div className={styles.mobileTopSection}>
              {statusBadgeText && (
                <div className={styles.statusBadge} data-status={appointmentStatus}>
                  {statusBadgeText}
                </div>
              )}
              <div className={styles.timeSection}>
                <div className={styles.date}>{mobileDateStr}</div>
                <div className={styles.time}>{timeStr}</div>
              </div>
            </div>
          </div>

          <div className={styles.doctorDetails}>
            <h3 className={styles.doctorNameDesktop}>{doctorDisplayName}</h3>
            <div className={styles.formType}>
              <span className={styles.formTypeLabel}>Hình thức</span>
              <div className={styles.formTypeValue}>
                {isOnline ? <IconGoogleMeet /> : <IconMarkerPin02 />}
                <span>{isOnline ? 'Online qua Google Meet' : 'Tại phòng khám'}</span>
              </div>
            </div>
            <div className={styles.condition}>
              <span className={styles.conditionLabel}>Chi phí</span>
              <span className={styles.conditionValue}>{priceFormatted}</span>
            </div>
            <div className={styles.fee}>
              <span className={styles.feeLabel}>Bệnh lý</span>
              <span className={styles.feeValue}>{pathology}</span>
            </div>
            <div className={styles.message}>
              <span className={styles.messageLabel}>Lời nhắn cho bác sĩ</span>
              <p className={styles.messageValue}>{message}</p>
            </div>
            {isRejected && (
              <div className={styles.rejectionReason}>
                <span className={styles.rejectionReasonLabel}>Lý do hủy</span>
                <span className={styles.rejectionReasonValue}>{rejectionMessage}</span>
              </div>
            )}
          </div>
        </div>

        <div
          className={styles.appointmentDetails}
          data-status={isRejected ? 'rejected' : undefined}
          data-online={isOnline ? 'online' : undefined}
        >
          <div className={styles.appointmentInfoContainer}>
            <div className={styles.appointmentInfoGroup}>
              <div className={`${styles.topSection} ${styles.desktopTopSection}`}>
                <div className={styles.timeSection}>
                  <div className={styles.time}>{timeStr}</div>
                  <div className={styles.date}>{dateStr}</div>
                </div>
                {statusBadgeText && (
                  <div className={styles.statusBadge} data-status={appointmentStatus}>
                    {statusBadgeText}
                  </div>
                )}
              </div>

              {!isRejected && !isOnline && clinicAddress && (
                <div className={styles.addressSection}>
                  <div className={styles.addressLabel}>Địa chỉ phòng khám:</div>
                  <div className={styles.addressValue}>{clinicAddress}</div>
                </div>
              )}

              {isRejected && (
                <div className={styles.rejectionContainer}>
                  <div className={styles.rejectionMessage}>{rejectionMessage}</div>
                </div>
              )}
            </div>

            {!isRejected && <div className={styles.actions}>{renderButton()}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
