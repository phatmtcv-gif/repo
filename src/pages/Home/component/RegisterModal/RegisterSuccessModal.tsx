import React from 'react';
import { useIntl } from 'react-intl';

import { BgUploadFile } from '@/assets/images';
import { MODAL_TYPES } from '@/utils/constants';

import CommonSuccessModal from '../CommonSuccessModal';

export default function RegisterSuccessModal(): React.ReactElement {
  const { formatMessage } = useIntl();

  return (
    <CommonSuccessModal
      modalType={MODAL_TYPES.REGISTER_SUCCESS_MODAL}
      illustration={BgUploadFile}
      illustrationAlt={formatMessage({ id: 'congratulations_alt' })}
      title={formatMessage({ id: 'register_success_title' })}
      buttonText={formatMessage({ id: 'close_button' })}
      buttonVariant='outlined'
      width={463}
      maskClosable={false}
      type='register'
    />
  );
}
