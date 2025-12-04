import dayjs from 'dayjs';

import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useMeAtom } from '@/atoms';
import { ListMenuKeys, ROLES, ROUTES, SuccessPageTypes } from '@/utils';

import styles from './SuccessBooking.module.scss';
import SuccessModal from './components/SuccessModal';

const modals = [
  {
    title: 'Hoàn tất hồ sơ',
    titleHighlight: 'Bác Sĩ',
    subtitle: 'Bạn đã hoàn tất hồ sơ',
    subtitleBold: 'Cảm ơn bạn đã đăng ký cùng Bacsioi',
    infoBox:
      '<p>Hệ thống sẽ kiểm tra và xác minh hồ sơ của bạn <b>trong vòng 48 giờ làm việc</b>. <p>Bạn sẽ nhận được thông báo khi quá trình duyệt hoàn tất.</p></p>',
    type: SuccessPageTypes.DOCTOR_PROFILE
  },
  {
    title: 'Hoàn tất hồ sơ',
    titleHighlight: 'Nhà Thuốc',
    subtitle: 'Bạn đã hoàn tất hồ sơ',
    subtitleBold: 'Cảm ơn bạn đã đăng ký cùng Bacsioi',
    infoBox:
      '<p>Hệ thống sẽ kiểm tra và xác minh hồ sơ của bạn <b>trong vòng 48 giờ làm việc</b>. <p>Bạn sẽ nhận được thông báo khi quá trình duyệt hoàn tất.</p></p>',
    type: SuccessPageTypes.PHARMACY_PROFILE
  },
  {
    title: 'Đã chuyển đơn thuốc đến nhà thuốc',
    subtitle: 'Đơn thuốc đã chuyển tới',
    subtitleBold: 'Nhà thuốc Ngọc Minh II',
    type: SuccessPageTypes.PHARMACY_PRESCRIPTION
  },
  {
    title: 'Đặt lịch thành công',
    subtitle: 'Bạn đã đặt lịch thành công với',
    subtitleBold: 'PGS.TS - Nguyễn Thanh Tuyên',
    timeSlot: {
      label: 'Thời gian',
      time: '12:00 - 13:00',
      date: '09 Tháng 10, 2025'
    },
    infoBox:
      '<p>Hệ thống đã gửi lịch hẹn của bạn tới Bác sĩ. Lịch hẹn sẽ được gửi qua <b>Zalo, SMS & Email</b>. của bạn khi Bác Sĩ xác nhận lịch hẹn</p>',
    type: SuccessPageTypes.BOOKING
  }
];

const SuccessBooking = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { meInfo } = useMeAtom();

  const isPatientBookingSuccess = state?.type === SuccessPageTypes.BOOKING && meInfo?.role === ROLES.PATIENT;

  const handleGoToPatientAppointments = () => {
    navigate(`${ROUTES.MANAGEMENT}?selected_key=${ListMenuKeys.BOOKING_INFO}`);
  };

  const formatAppointmentDate = (dateString: string | null | undefined): string => {
    if (!dateString || typeof dateString !== 'string') {
      return '09 Tháng 10, 2025';
    }
    // Parse date in DD-MM-YYYY format
    const date = dayjs(dateString, 'DD-MM-YYYY');
    if (!date.isValid()) {
      // Try parsing as ISO format or other formats
      const fallbackDate = dayjs(dateString);
      if (fallbackDate.isValid()) {
        return fallbackDate.format('DD [Tháng] MM, YYYY');
      }
      return '09 Tháng 10, 2025';
    }
    return date.format('DD [Tháng] MM, YYYY');
  };

  const renderMoreInfo = () => {
    if (state?.data && state.type === SuccessPageTypes.BOOKING) {
      return {
        subtitleBold: state.data.doctorName || 'PGS.TS - Nguyễn Thanh Tuyên',
        timeSlot: {
          label: 'Thời gian',
          time: state.data.time_range || '12:00 - 13:00',
          date: formatAppointmentDate(state?.data?.appointment_date ?? '')
        }
      };
    }
    if (state?.data && state.type === SuccessPageTypes.PHARMACY_PRESCRIPTION) {
      return {
        subtitleBold: `Nhà thuốc ${state.data.pharmacyName}`
      };
    }
  };

  return (
    <div className={styles.successBooking}>
      <SuccessModal
        {...modals[modals.findIndex((modal) => modal.type === state?.type)]}
        {...renderMoreInfo()}
        onViewAppointments={isPatientBookingSuccess ? handleGoToPatientAppointments : undefined}
        onExit={() => {
          navigate(ROUTES.HOME);
        }}
        onReturnHome={() => {
          navigate(ROUTES.HOME);
        }}
      />
    </div>
  );
};

export default SuccessBooking;
