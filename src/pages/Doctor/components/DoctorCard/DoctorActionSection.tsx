import React from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { IconCalendarCheck01, IconSearch } from '@/assets/Icons';
import { useGetModalAtom } from '@/atoms';
import { Button } from '@/components/ui';
import { MODAL_TYPES, ROUTES } from '@/utils';

import styles from './DoctorActionSection.module.scss';

type DoctorActionSectionProps = {
  doctor: {
    id: number;
    distance: string;
  };
  isDisplayFindAddressBtn?: boolean;
};

const DoctorActionSection = (props: DoctorActionSectionProps) => {
  const { doctor, isDisplayFindAddressBtn } = props;
  const { formatMessage } = useIntl();
  const navigate = useNavigate();

  const { openModal } = useGetModalAtom();

  const handleChoseDoctor = (doctorId: number) => {
    const path = ROUTES.DOCTOR_PROFILE.replace(':id', doctorId.toString());
    navigate(path);
  };

  return (
    <div className={styles.actionSection}>
      <div className={styles.distance}>Cách bạn {doctor.distance}</div>
      {!isDisplayFindAddressBtn && (
        <Button variant='filled' className={styles.selectButton} onClick={() => handleChoseDoctor(doctor.id)}>
          {formatMessage({ id: 'select_doctor_button' })}
        </Button>
      )}
      {isDisplayFindAddressBtn && (
        <Button
          block
          className={styles.selectButton}
          variant='filled'
          onClick={() => openModal(MODAL_TYPES.MAKE_APPOINTMENT_MODAL)}
        >
          <IconCalendarCheck01 />
          {formatMessage({ id: 'find_available_appointment_button' })}
        </Button>
      )}
      {isDisplayFindAddressBtn && (
        <Button block className={styles.findAddressButton} variant='outlined'>
          <IconSearch color='secondary' />
          {formatMessage({ id: 'find_doctor_address_button' })}
        </Button>
      )}
    </div>
  );
};

export default DoctorActionSection;
