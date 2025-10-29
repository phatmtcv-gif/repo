import dayjs from 'dayjs';

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { ROUTES, SuccessPageTypes } from '@/utils';

import styles from './SuccessBooking.module.scss';
import SuccessModal from './components/SuccessModal';

const modals = [
  {
    title: 'Hoàn tất hồ sơ',
    titleHighlight: 'Bác Sĩ',
    subtitle: 'Bạn đã hoàn tất hồ sơ',
    subtitleBold: 'Cảm ơn bạn đã đăng ký cùng Bacsioi',
    infoBox:
      'Hệ thống sẽ kiểm tra và xác minh hồ sơ của bạn trong vòng 48 giờ làm việc. Bạn sẽ nhận được thông báo khi quá trình duyệt hoàn tất.',
    type: SuccessPageTypes.DOCTOR_PROFILE
  },
  {
    title: 'Hoàn tất hồ sơ',
    titleHighlight: 'Nhà Thuốc',
    subtitle: 'Bạn đã hoàn tất hồ sơ',
    subtitleBold: 'Cảm ơn bạn đã đăng ký cùng Bacsioi',
    infoBox:
      'Hệ thống sẽ kiểm tra và xác minh hồ sơ của bạn trong vòng 48 giờ làm việc. Bạn sẽ nhận được thông báo khi quá trình duyệt hoàn tất.',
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
    infoBox: 'Hệ thống đã gửi lịch hẹn của bạn tới Bác sĩ. Hãy chờ Bác sĩ xác nhận lịch hẹn.',
    type: SuccessPageTypes.BOOKING
  }
];

const SuccessBooking = () => {
  const [activeModal, setActiveModal] = useState<number | null>(3);
  const navigate = useNavigate();
  const { state } = useLocation();

  const renderMoreInfo = () => {
    if (state?.data && state.type === SuccessPageTypes.BOOKING) {
      return {
        subtitleBold: state.data.doctorName || 'PGS.TS - Nguyễn Thanh Tuyên',
        timeSlot: {
          label: 'Thời gian',
          time: state.data.time_range || '12:00 - 13:00',
          date: dayjs(state.data.appointment_date).format('DD/MM/YYYY') || '09 Tháng 10, 2025'
        }
      };
    }
  };

  useEffect(() => {
    setActiveModal(modals.findIndex((modal) => modal.type === state?.type));
  }, [state]);

  return (
    <div className={styles.successBooking}>
      <SuccessModal
        {...modals[activeModal || 3]}
        {...renderMoreInfo()}
        onExit={() => {
          setActiveModal(null);
          navigate(ROUTES.HOME);
        }}
        onReturnHome={() => {
          setActiveModal(null);
          navigate(ROUTES.HOME);
        }}
      />
    </div>
  );
};

export default SuccessBooking;
