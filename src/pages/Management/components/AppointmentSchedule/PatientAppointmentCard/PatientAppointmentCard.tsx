import dayjs from 'dayjs';

import { Dropdown } from 'antd';
import type { MenuProps } from 'antd';
import { useCallback, useMemo } from 'react';

import { IconGoogleMeet, IconMarkerPin02 } from '@/assets/Icons';
import { Button } from '@/components/ui';
import { useGetDoctorById } from '@/hooks';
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
  if (!date.isValid()) return bookingDay;
  return date.format('DD [tháng] MM, YYYY');
};

/**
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

  // Fetch doctor info if needed
  const { data: doctorData } = useGetDoctorById(appointment?.doctor_id || null);

  // Get doctor info - try from appointment first, then from fetched data
  const doctorName = useMemo(() => {
    // Check if appointment has doctor info directly
    if (appointment?.doctor_name) {
      return appointment.doctor_name;
    }
    // Otherwise use fetched doctor data
    return doctorData?.data?.full_name || 'Bác sĩ';
  }, [appointment, doctorData]);

  const doctorAvatar = useMemo(() => {
    if (appointment?.doctor_avatar) {
      return appointment.doctor_avatar;
    }
    return doctorData?.data?.avatar || doctorData?.data?.image || '';
  }, [appointment, doctorData]);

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

  const pathology = useMemo(
    () => appointment?.specialty_sub_name || appointment?.initial_description || 'Không có',
    [appointment?.specialty_sub_name, appointment?.initial_description]
  );

  const message = useMemo(
    () => appointment?.notes || appointment?.initial_description || 'Không có mô tả',
    [appointment?.notes, appointment?.initial_description]
  );

  const priceFormatted = useMemo(() => `${formatPrice(appointment?.price || 0)} đ/lần`, [appointment?.price]);

  const rejectionReason = useMemo(() => {
    if (isRejected) {
      return appointment?.reason_reject || '';
    }
    return '';
  }, [isRejected, appointment?.reason_reject]);

  const rejectionTitle = useMemo(() => {
    if (!isRejected) return '';
    const rejectBy = appointment?.reject_by;
    if (rejectBy === 'doctor') {
      return 'Bác sĩ từ chối lịch khám';
    }
    // Default to patient rejection
    return 'Bệnh nhân từ chối lịch khám';
  }, [isRejected, appointment?.reject_by]);

  // Format doctor name with title
  const doctorDisplayName = useMemo(() => {
    if (doctorTitle) {
      return `${doctorTitle} - ${doctorName}`;
    }
    return doctorName;
  }, [doctorName, doctorTitle]);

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
            Đang chờ bác sĩ duyệt lịch khám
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
              Đã duyệt - vào khám với Bác Sĩ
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
      return (
        <div className={styles.approvedButtonContainer}>
          <Button variant='outlined' block disabled className={styles.doneBtn}>
            Đã khám
          </Button>
          <Dropdown menu={{ items: menuItems }} trigger={['click']} placement='bottomRight' disabled>
            <button className={styles.ellipsisBtn} type='button' disabled>
              <MoreOutlined />
            </button>
          </Dropdown>
        </div>
      );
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
          <img src={doctorAvatar} alt={doctorName} className={styles.avatar} />
          <h3 className={styles.doctorName}>{doctorDisplayName}</h3>
          <div className={styles.doctorDetails}>
            <h3 className={styles.doctorNameDesktop}>{doctorDisplayName}</h3>
            <div className={styles.condition}>
              <span className={styles.conditionLabel}>Bệnh lý</span>
              <span className={styles.conditionValue}>{pathology}</span>
            </div>
            <div className={styles.fee}>
              <span className={styles.feeLabel}>Chi phí thăm khám</span>
              <span className={styles.feeValue}>{priceFormatted}</span>
            </div>
            <div className={styles.message}>
              <span className={styles.messageLabel}>Lời nhắn cho bác sĩ</span>
              <p className={styles.messageValue}>{message}</p>
            </div>
          </div>
        </div>

        <div className={styles.appointmentDetails} data-status={isRejected ? 'rejected' : undefined}>
          {!isRejected && (
            <>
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
                    <span>{isOnline ? 'Online - Google Meet' : 'Tại phòng khám'}</span>
                  </div>
                </div>
              </div>

              {!isOnline && clinicAddress && (
                <div className={styles.addressSection}>
                  <div className={styles.addressLabel}>Địa chỉ phòng khám:</div>
                  <div className={styles.addressValue}>{clinicAddress}</div>
                </div>
              )}

              <div className={styles.statusText}>Trạng thái</div>
            </>
          )}

          {isRejected && (
            <div className={styles.rejectionContainer}>
              <div className={styles.rejectionTitle}>{rejectionTitle}</div>
              {rejectionReason && (
                <div className={styles.rejectionReasonWrapper}>
                  <div className={styles.rejectionReasonLabel}>Lý do:</div>
                  <div className={styles.rejectionReason}>{rejectionReason}</div>
                </div>
              )}
            </div>
          )}

          {!isRejected && <div className={styles.actions}>{renderButton()}</div>}
        </div>
      </div>
    </div>
  );
}
