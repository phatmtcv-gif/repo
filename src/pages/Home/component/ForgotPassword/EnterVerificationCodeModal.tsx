import { Modal, Typography } from 'antd';
import React, { useEffect, useRef, useState } from 'react';

import { IconZalo } from '@/assets/images';
import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import Button from '@/components/ui/button/button';
import { MODAL_TYPES } from '@/utils/constants';

import styles from './EnterVerificationCodeModal.module.scss';

const { Title, Text } = Typography;

interface EnterVerificationCodeModalProps {
  phone?: string;
  onNext?: (code: string) => void;
  onResend?: () => void;
}

const EnterVerificationCodeModal = ({ phone = '0389 076 122', onNext, onResend }: EnterVerificationCodeModalProps) => {
  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.ENTER_VERIFICATION_CODE_MODAL;
  const [codes, setCodes] = useState<string[]>(Array(6).fill(''));
  const [seconds, setSeconds] = useState(60);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (isVisible) {
      setCodes(Array(6).fill(''));
      setSeconds(60);
      setIsResendDisabled(true);
      // Focus first input when modal opens
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }
  }, [isVisible]);

  useEffect(() => {
    if (isVisible && seconds > 0) {
      const timer = setTimeout(() => {
        setSeconds(seconds - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (seconds === 0) {
      setIsResendDisabled(false);
    }
  }, [isVisible, seconds]);

  const handleCodeChange = (index: number, value: string) => {
    // Only allow single digit
    if (value.length > 1) {
      value = value.slice(-1);
    }
    // Only allow numbers
    if (value && !/^\d$/.test(value)) {
      return;
    }

    const newCodes = [...codes];
    newCodes[index] = value;
    setCodes(newCodes);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !codes[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const newCodes = [...codes];
      for (let i = 0; i < 6; i++) {
        newCodes[i] = pastedData[i] || '';
      }
      setCodes(newCodes);
      // Focus the next empty input or the last one
      const nextEmptyIndex = newCodes.findIndex((code) => !code);
      const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
      inputRefs.current[focusIndex]?.focus();
    }
  };

  const handleNext = () => {
    const code = codes.join('');
    if (code.length === 6 && onNext) {
      onNext(code);
      openModal(MODAL_TYPES.SET_PASSWORD_MODAL);
    }
  };

  const handleResend = () => {
    if (!isResendDisabled && onResend) {
      onResend();
      setSeconds(60);
      setIsResendDisabled(true);
      setCodes(Array(6).fill(''));
      inputRefs.current[0]?.focus();
    }
  };

  const isCodeComplete = codes.every((code) => code !== '') && codes.join('').length === 6;

  return (
    <Modal
      className={styles.modal}
      open={isVisible}
      onCancel={closeModal}
      footer={null}
      centered
      width={474}
      destroyOnClose
      maskClosable={true}
      closable={true}
    >
      <div className={styles.container}>
        <div className={styles.logoContainer}>
          <AppLogo />
        </div>

        <Title level={2} className={styles.title}>
          Nhập mã xác thực
        </Title>

        <div className={styles.instruction}>
          <Text className={styles.instructionText}>Mã xác thực sẽ gửi qua Zalo đến SĐt</Text>
          <img src={IconZalo} alt='Zalo' className={styles.zaloIcon} />
          <Text className={styles.phoneNumber}>{phone}</Text>
        </div>

        <div className={styles.codeInputs} onPaste={handlePaste}>
          {codes.map((code, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type='text'
              inputMode='numeric'
              value={code}
              onChange={(e) => handleCodeChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              maxLength={1}
              className={styles.codeInput}
              autoComplete='off'
            />
          ))}
        </div>

        <div className={styles.resendContainer}>
          {isResendDisabled ? (
            <Text className={styles.resendText}>Vui lòng chờ sau {seconds} giây để gửi lại mã</Text>
          ) : (
            <Text className={styles.resendLink} onClick={handleResend}>
              Gửi lại mã
            </Text>
          )}
        </div>

        <Button
          variant='filled'
          buttonSize='large'
          block
          onClick={handleNext}
          disabled={!isCodeComplete}
          className={styles.nextButton}
        >
          Tiếp theo
        </Button>
      </div>
    </Modal>
  );
};

export default EnterVerificationCodeModal;
