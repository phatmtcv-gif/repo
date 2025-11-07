import { Modal as AntdModal, ModalProps as AntdModalProps } from 'antd';
import React from 'react';

import Button from '../button/button';
import styles from './Modal.module.scss';

const Modal: React.FC<AntdModalProps> = (props) => {
  const {
    className = '',
    okText = 'OK',
    cancelText = 'Cancel',
    onOk,
    onCancel,
    footer = true,
    confirmLoading,
    ...rest
  } = props;

  return (
    <AntdModal
      {...rest}
      className={`${styles.ModalCustom} ${className}`}
      footer={() =>
        footer ? (
          <div className={styles.ModalFooter}>
            <Button variant='outlined' onClick={onCancel} style={{ marginRight: '12px' }}>
              {cancelText}
            </Button>

            <Button loading={confirmLoading} variant='filled' onClick={onOk} style={{ width: 'auto' }}>
              {okText}
            </Button>
          </div>
        ) : null
      }
      onCancel={onCancel}
    />
  );
};

export default Modal;
