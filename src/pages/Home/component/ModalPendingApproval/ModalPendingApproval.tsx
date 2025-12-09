import React from 'react';
import { useNavigate } from 'react-router-dom';

import { PendingApprovalImg, SuccessApprovalImg } from '@/assets/images';
import { useMeAtom } from '@/atoms';
import { useGetModalAtom } from '@/atoms/ModalAtom';
import Modal from '@/components/ui/Modal/Modal';
import Button from '@/components/ui/button/button';
import { ListMenuKeys, MODAL_TYPES, ROLES } from '@/utils/constants';
import { ROUTES } from '@/utils/pathRoutes';

import styles from './ModalPendingApproval.module.scss';

const ModalPendingApproval = () => {
  const { isVisibleModal, closeModal } = useGetModalAtom();
  const { meInfo } = useMeAtom();
  const navigate = useNavigate();
  const isPendingApproval = isVisibleModal === MODAL_TYPES.PENDING_APPROVAL_MODAL;
  const isApproved = isVisibleModal === MODAL_TYPES.APPROVED_APPROVAL_MODAL;
  const isVisible = isPendingApproval || isApproved;

  const handleHomeClick = () => {
    closeModal();
    if (!isApproved) {
      navigate(ROUTES.HOME);
    } else {
      if (meInfo?.role === ROLES.DOCTOR) {
        navigate(`${ROUTES.MANAGEMENT}?selected_key=${ListMenuKeys.SCHEDULE_MANAGEMENT}&is_approved=true`);
      } else {
        navigate(ROUTES.HOME);
      }
    }
  };

  const renderTitle = () => {
    if (isPendingApproval) {
      return `Cảm ơn bạn đã đăng ký trở thành ${meInfo?.role === ROLES.DOCTOR ? 'bác sĩ' : 'nhà thuốc'} trên BácsĩƠi.`;
    }
    return 'Tài khoản của bạn đã được xác minh thành công!';
  };

  const renderDescription = () => {
    if (isPendingApproval) {
      return 'Trong lúc chờ duyệt, bạn vẫn có thể sử dụng tiếp Bác Sĩ Ơi.';
    }
    return `${meInfo?.role === ROLES.DOCTOR ? 'Chào mừng bạn đến với Bác Sĩ Ơi.Hãy bắt đầu hành nghề và kích hoạt tài khoản bằng cách tạo lịch hẹn đầu tiên.' : 'Chào mừng bạn đến với Bác Sĩ Ơi.'}`;
  };

  const renderButtonText = () => {
    if (isPendingApproval || meInfo?.role === ROLES.PHARMACY) {
      return 'Trang chủ';
    }
    return 'Tạo lịch hẹn đầu tiên';
  };

  return (
    <Modal
      className={styles.modal}
      open={isVisible}
      onCancel={closeModal}
      footer={null}
      centered
      width={466}
      height={409}
      destroyOnClose
      maskClosable={false}
    >
      <div className={styles.imageContainer}>
        <img
          src={isPendingApproval ? PendingApprovalImg : SuccessApprovalImg}
          alt='Pending Approval or Success Approval'
          className={styles.headerImage}
        />
      </div>
      <div className={styles.modalContent}>
        <div className={styles.content}>
          <h2 className={styles.title}>{renderTitle()}</h2>
          <p className={styles.description}>{renderDescription()}</p>
          <div className={styles.actions}>
            <Button
              className={styles.button}
              variant={isPendingApproval ? 'outlined' : 'filled'}
              buttonSize='large'
              block
              onClick={handleHomeClick}
              style={isApproved ? { color: 'white' } : {}}
            >
              {renderButtonText()}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ModalPendingApproval;
