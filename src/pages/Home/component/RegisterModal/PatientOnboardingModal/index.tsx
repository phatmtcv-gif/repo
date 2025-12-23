import dayjs from 'dayjs';

import { Form, Modal } from 'antd';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import { Button } from '@/components/ui';
import { useUpdatePatientMedicalRecord, useUpdatePatientProfile } from '@/hooks/services';
import { messageSuccess } from '@/hooks/utils/message';
import { MODAL_TYPES } from '@/utils/constants';
import { DATE_FORMATS } from '@/utils/datetime';

import styles from './PatientOnboardingModal.module.scss';
import ProgressBar from './ProgressBar';
import PatientAddressContactStep from './steps/PatientAddressContactStep';
import PatientConditionsStep from './steps/PatientConditionsStep';
import PatientDetailedMedicalStep from './steps/PatientDetailedMedicalStep';
import PatientPersonalInfoStep from './steps/PatientPersonalInfoStep';
import PatientPhysicalInfoStep from './steps/PatientPhysicalInfoStep';
import type { PatientOnboardingFormData } from './types';
import { transformToVietnameseApiPayload } from './types';

const TOTAL_STEPS = 5;

export function PatientOnboardingModal(): React.ReactElement {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.PATIENT_ONBOARDING_MODAL;

  const [form] = Form.useForm<PatientOnboardingFormData>();
  const [currentStep, setCurrentStep] = useState(1);
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);
  const [isFileUploading, setIsFileUploading] = useState(false);
  const { updateMedicalRecord, isLoading: isUpdatingMedicalRecord } = useUpdatePatientMedicalRecord();
  const { updateProfile, isLoading: isUpdatingProfile } = useUpdatePatientProfile();

  const isLoading = isUpdatingMedicalRecord || isUpdatingProfile;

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

  const handleNext = async (e?: React.MouseEvent<HTMLElement>) => {
    e?.preventDefault();
    e?.stopPropagation();

    try {
      // Validate current step fields before moving to next step
      await form.validateFields();

      if (currentStep < TOTAL_STEPS) {
        setCurrentStep(currentStep + 1);
      }
    } catch (error) {
      // Validation failed, don't move to next step
      console.log('Validation failed:', error);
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

      // Check if there's any medical data (steps 3-5)
      const hasMedicalData =
        formattedValues.physicalInfo?.weight !== undefined ||
        formattedValues.physicalInfo?.height !== undefined ||
        formattedValues.physicalInfo?.bloodType !== undefined ||
        formattedValues.physicalInfo?.bloodPressureSystolic !== undefined ||
        formattedValues.physicalInfo?.bloodPressureDiastolic !== undefined ||
        formattedValues.medicalConditions?.respiratoryCondition !== undefined ||
        formattedValues.medicalConditions?.foodDrugAllergy !== undefined ||
        formattedValues.medicalConditions?.digestiveCondition !== undefined ||
        formattedValues.medicalConditions?.headacheFrequency !== undefined ||
        (formattedValues.detailedMedical?.diseaseRecords && formattedValues.detailedMedical.diseaseRecords.length > 0);

      // Update profile with basic info (steps 1-2)
      if (
        formattedValues.personalInfo?.gender ||
        formattedValues.personalInfo?.dateOfBirth ||
        formattedValues.personalInfo?.email ||
        formattedValues.personalInfo?.occupation ||
        formattedValues.addressContact?.currentAddress ||
        formattedValues.addressContact?.maritalStatus ||
        formattedValues.addressContact?.emergencyContactName ||
        formattedValues.addressContact?.emergencyContactPhone
      ) {
        // Convert marital status from Vietnamese to English
        const getEnglishMaritalStatus = (status?: string): 'single' | 'married' | undefined => {
          if (!status) return undefined;
          // Match common Vietnamese marital status values
          if (status.toLowerCase().includes('độc thân') || status.toLowerCase().includes('chưa kết hôn')) {
            return 'single';
          }
          if (status.toLowerCase().includes('kết hôn') || status.toLowerCase().includes('đã kết hôn')) {
            return 'married';
          }
          return undefined;
        };

        // Build address_code object if any address field exists
        const addressCode =
          formattedValues.addressContact?.province !== undefined ||
          formattedValues.addressContact?.district !== undefined ||
          formattedValues.addressContact?.ward !== undefined ||
          formattedValues.addressContact?.currentAddress !== undefined
            ? {
                ...(formattedValues.addressContact?.province !== undefined && {
                  province_code: Number(formattedValues.addressContact.province)
                }),
                ...(formattedValues.addressContact?.district !== undefined && {
                  district_code: Number(formattedValues.addressContact.district)
                }),
                ...(formattedValues.addressContact?.ward !== undefined && {
                  ward_code: Number(formattedValues.addressContact.ward)
                }),
                ...(formattedValues.addressContact?.currentAddress !== undefined && {
                  street_info: formattedValues.addressContact.currentAddress
                })
              }
            : undefined;

        await updateProfile({
          ...(formattedValues.personalInfo?.gender && { gender: formattedValues.personalInfo.gender }),
          ...(formattedValues.personalInfo?.dateOfBirth && {
            birthday: dayjs(formattedValues.personalInfo.dateOfBirth).format(DATE_FORMATS.DATE_ONLY)
          }),
          ...(formattedValues.personalInfo?.email && { email: formattedValues.personalInfo.email }),
          ...(formattedValues.personalInfo?.occupation && { occupation: formattedValues.personalInfo.occupation }),
          ...(formattedValues.addressContact?.currentAddress && {
            address: formattedValues.addressContact.currentAddress
          }),
          ...(addressCode && { address_code: addressCode }),
          ...(formattedValues.addressContact?.maritalStatus && {
            marital_status: getEnglishMaritalStatus(formattedValues.addressContact.maritalStatus) || null
          }),
          ...(formattedValues.addressContact?.emergencyContactName && {
            emergency_contact_name: formattedValues.addressContact.emergencyContactName
          }),
          ...(formattedValues.addressContact?.emergencyContactPhone && {
            emergency_contact_phone: formattedValues.addressContact.emergencyContactPhone
          })
        });
      }

      // Submit medical data (steps 3-5) if exists
      if (hasMedicalData) {
        const payload = transformToVietnameseApiPayload(formattedValues);
        await updateMedicalRecord(payload);
      }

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
            {currentStep > 1 && currentStep < TOTAL_STEPS && (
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
