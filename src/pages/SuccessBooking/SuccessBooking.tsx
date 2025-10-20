import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/utils';

import styles from './SuccessBooking.module.scss';
import SuccessModal from './components/SuccessModal';

const modals = [
  {
    title: 'Hoàn tất hồ sơ',
    titleHighlight: 'Bác ST',
    subtitle: 'Bạn đã hoàn tất hồ sơ',
    subtitleBold: 'Cảm ơn bạn đã đăng ký cùng Bacsioi',
    infoBox:
      'Hệ thống sẽ kiểm tra và xác minh hồ sơ của bạn trong vòng 48 giờ làm việc. Bạn sẽ nhận được thông báo khi quá trình duyệt hoàn tất.'
  },
  {
    title: 'Hoàn tất hồ sơ',
    titleHighlight: 'Nhà Thuốc',
    subtitle: 'Bạn đã hoàn tất hồ sơ',
    subtitleBold: 'Cảm ơn bạn đã đăng ký cùng Bacsioi',
    infoBox:
      'Hệ thống sẽ kiểm tra và xác minh hồ sơ của bạn trong vòng 48 giờ làm việc. Bạn sẽ nhận được thông báo khi quá trình duyệt hoàn tất.'
  },
  {
    title: 'Đã chuyển đơn thuốc đến nhà thuốc',
    subtitle: 'Đơn thuốc đã chuyển tới',
    subtitleBold: 'Nhà thuốc Ngọc Minh II'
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
    infoBox: 'Hệ thống đã gửi lịch hẹn của bạn tới Bác sĩ. Hãy chờ Bác sĩ xác nhận lịch hẹn.'
  }
];

const SuccessBooking = () => {
  const [activeModal, setActiveModal] = useState<number | null>(null);
  const navigate = useNavigate();

  console.log('activeModal', activeModal);

  return (
    <div className={styles.successBooking}>
      <SuccessModal
        {...modals[3]}
        onExit={() => setActiveModal(null)}
        onReturnHome={() => {
          setActiveModal(null);
          navigate(ROUTES.HOME);
          console.log('Return to home');
        }}
      />
    </div>
  );
};

export default SuccessBooking;
