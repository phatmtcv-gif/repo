import React from 'react';

import { BgUploadFile } from '@/assets/images';
import { useGetModalAtom } from '@/atoms/ModalAtom';
import { MODAL_TYPES } from '@/utils/constants';

import CommonSuccessModal from '../CommonSuccessModal';

const PasswordUpdateSuccessModal = () => {
  const { closeModal, openModal } = useGetModalAtom();

  const handleLoginClick = () => {
    closeModal();
    // Open login modal after closing success modal
    openModal(MODAL_TYPES.LOGIN_MODAL);
  };

  return (
    <CommonSuccessModal
      modalType={MODAL_TYPES.UPDATED_PASSWORD_SUCCESS_MODAL}
      illustration={BgUploadFile}
      illustrationAlt='Password update successful'
      title='Cập nhật mật khẩu thành công'
      bodyText='Mật khẩu mới của bạn được cập nhật thành công. Vui lòng đăng nhập và tiếp tục sử dụng Bác sĩ Ơi.'
      buttonText='Đăng nhập lại'
      buttonVariant='filled'
      onButtonClick={handleLoginClick}
      width={463}
      maskClosable={false}
    />
  );
};

export default PasswordUpdateSuccessModal;

