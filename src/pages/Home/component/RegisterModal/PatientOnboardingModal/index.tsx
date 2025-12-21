import dayjs from 'dayjs';

import { Form, Modal } from 'antd';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import { Button } from '@/components/ui';
import { useSubmitPatientOnboarding } from '@/hooks/services';
import { messageSuccess } from '@/hooks/utils/message';
import { MODAL_TYPES } from '@/utils/constants';

import styles from './PatientOnboardingModal.module.scss';
import ProgressBar from './ProgressBar';
import PatientAddressContactStep from './steps/PatientAddressContactStep';
import PatientConditionsStep from './steps/PatientConditionsStep';
import PatientDetailedMedicalStep from './steps/PatientDetailedMedicalStep';
import PatientPersonalInfoStep from './steps/PatientPersonalInfoStep';
import PatientPhysicalInfoStep from './steps/PatientPhysicalInfoStep';
import type { PatientOnboardingFormData } from './types';
import { transformToApiPayload } from './types';

const TOTAL_STEPS = 5;

export function PatientOnboardingModal(): React.ReactElement {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.PATIENT_ONBOARDING_MODAL;

  const [form] = Form.useForm<PatientOnboardingFormData>();
  const [currentStep, setCurrentStep] = useState(1);
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);
  const [isFileUploading, setIsFileUploading] = useState(false);
  const { submitOnboarding, isLoading } = useSubmitPatientOnboarding();

  // Reset checkbox when step changes
  useEffect(() => {
    if (currentStep !== TOTAL_STEPS) {
      setIsCheckboxChecked(false);
    } else {
      // Check current checkbox value when reaching last step
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const checkboxValue = form.getFieldValue('confirmation' as any);
      setIsCheckboxChecked(!!checkboxValue);
    }
  }, [currentStep, form]);

  const handleNext = (e?: React.MouseEvent<HTMLElement>) => {
    e?.preventDefault();
    e?.stopPropagation();
    // All fields are optional, no validation needed
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = (e?: React.MouseEvent<HTMLElement>) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = async (values: PatientOnboardingFormData) => {
    try {
      // Convert date to ISO format if it's a dayjs object
      const formattedValues: PatientOnboardingFormData = {
        personalInfo: {
          gender: values.personalInfo?.gender,
          dateOfBirth: values.personalInfo?.dateOfBirth
            ? dayjs(values.personalInfo.dateOfBirth).format('YYYY-MM-DD')
            : undefined,
          email: values.personalInfo?.email,
          occupation: values.personalInfo?.occupation
        },
        addressContact: {
          province: values.addressContact?.province,
          district: values.addressContact?.district,
          ward: values.addressContact?.ward,
          currentAddress: values.addressContact?.currentAddress,
          maritalStatus: values.addressContact?.maritalStatus,
          emergencyContactName: values.addressContact?.emergencyContactName,
          emergencyContactPhone: values.addressContact?.emergencyContactPhone
        },
        physicalInfo: {
          weight: values.physicalInfo?.weight,
          height: values.physicalInfo?.height,
          bloodType: values.physicalInfo?.bloodType,
          bloodPressureSystolic: values.physicalInfo?.bloodPressureSystolic,
          bloodPressureDiastolic: values.physicalInfo?.bloodPressureDiastolic
        },
        medicalConditions: {
          respiratoryCondition: values.medicalConditions?.respiratoryCondition,
          foodDrugAllergy: values.medicalConditions?.foodDrugAllergy,
          digestiveCondition: values.medicalConditions?.digestiveCondition,
          headacheFrequency: values.medicalConditions?.headacheFrequency
        },
        detailedMedical: {
          diseaseRecords: values.detailedMedical?.diseaseRecords || []
        }
      };

      // Transform form data to API payload
      const payload = transformToApiPayload(formattedValues);

      // Submit to API
      await submitOnboarding(payload);

      // Show success message
      messageSuccess(
        formatMessage({ id: 'register_success_title' }),
        formatMessage({ id: 'account_created_successfully' })
      );

      // Close modal and reset
      closeModal();
      setCurrentStep(1);
      form.resetFields();
    } catch (error) {
      console.error('Error submitting onboarding:', error);
    }
  };

  const handleCancel = () => {
    closeModal();
    setCurrentStep(1);
    form.resetFields();
  };

  const renderStepContent = () => {
    return (
      <>
        {/* Render all steps but hide the ones not active - this preserves form values */}
        <div style={{ display: currentStep === 1 ? 'block' : 'none' }}>
          <PatientPersonalInfoStep />
        </div>
        <div style={{ display: currentStep === 2 ? 'block' : 'none' }}>
          <PatientAddressContactStep />
        </div>
        <div style={{ display: currentStep === 3 ? 'block' : 'none' }}>
          <PatientPhysicalInfoStep />
        </div>
        <div style={{ display: currentStep === 4 ? 'block' : 'none' }}>
          <PatientConditionsStep />
        </div>
        <div style={{ display: currentStep === 5 ? 'block' : 'none' }}>
          <Form.Item name={['detailedMedical', 'diseaseRecords']} noStyle>
            <PatientDetailedMedicalStep onUploadingChange={setIsFileUploading} />
          </Form.Item>
        </div>
      </>
    );
  };

  const getStepTitle = () => {
    if (currentStep <= 2) {
      return formatMessage({ id: 'onboarding_patient_title' });
    }
    return formatMessage({ id: 'onboarding_medical_record_title' });
  };

  return (
    <Modal
      className={styles.modal}
      open={isVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      width={500}
      destroyOnClose
      maskClosable={false}
      closeIcon={<span className={styles.closeIcon}>✕</span>}
    >
      <div className={styles.header}>
        <div className={styles.logoTitleContainer}>
          <div className={styles.logo}>
            <AppLogo width={48} height={48} />
          </div>
          <div className={styles.title}>{getStepTitle()}</div>
        </div>
      </div>

      <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />

      <div className={styles.content}>
        <Form
          form={form}
          layout='vertical'
          scrollToFirstError
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onValuesChange={(changedValues: any) => {
            if ('confirmation' in changedValues) {
              setIsCheckboxChecked(!!changedValues.confirmation);
            }
          }}
        >
          {renderStepContent()}

          <div className={styles.actions}>
            {currentStep > 1 && (
              <Button
                variant='outlined'
                buttonSize='large'
                htmlType='button'
                onClick={handleBack}
                style={{ width: '100%' }}
              >
                {formatMessage({ id: 'onboarding_back_button' })}
              </Button>
            )}

            {currentStep < TOTAL_STEPS ? (
              <Button
                variant='filled'
                buttonSize='large'
                htmlType='button'
                onClick={handleNext}
                style={{ width: '100%' }}
              >
                {formatMessage({ id: 'onboarding_next_button' })}
              </Button>
            ) : (
              <Button
                variant='filled'
                buttonSize='large'
                htmlType='button'
                loading={isLoading || isFileUploading}
                disabled={!isCheckboxChecked || isFileUploading}
                onClick={async () => {
                  const values = form.getFieldsValue();
                  await handleFinish(values);
                }}
                style={{ width: '100%' }}
              >
                {isFileUploading ? 'Đang tải file...' : formatMessage({ id: 'onboarding_submit_button' })}
              </Button>
            )}
          </div>
        </Form>
      </div>
    </Modal>
  );
}

export default PatientOnboardingModal;
