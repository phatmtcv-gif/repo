import React from 'react';
import { useIntl } from 'react-intl';

import { Button } from '@/components/ui';
import { messageError, messageSuccess, useUpdateDoctorProfile } from '@/hooks';
import StepDocuments from '@/pages/Home/component/StepDocuments/index';
import StepSpecialty from '@/pages/Home/component/StepSpecialty/index';

import styles from './DoctorOnboardingCard.module.scss';

export interface DoctorOnboardingCardProps {
  onComplete?: () => void;
  onNextStep?: () => void;
  reset?: boolean; // Add reset prop
}

export function DoctorOnboardingCard({ onComplete, onNextStep, reset }: DoctorOnboardingCardProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [step, setStep] = React.useState<1 | 2>(1);
  const [canNext, setCanNext] = React.useState(false);
  const [canFinish, setCanFinish] = React.useState(false);

  // Store form data
  const [formData, setFormData] = React.useState<{
    specialty_id: number;
    years_of_exp: number;
  } | null>(null);
  const [uploadedUrls, setUploadedUrls] = React.useState<{ license: string[]; others: string[] }>({
    license: [],
    others: []
  });

  const { updateProfile, isLoading: isUpdating } = useUpdateDoctorProfile();

  const handleFinish = async () => {
    if (!formData) {
      messageError('Please complete all required fields');
      return;
    }

    if (uploadedUrls.license.length === 0 && uploadedUrls.others.length === 0) {
      messageError('Please upload at least one document');
      return;
    }
    try {
      await updateProfile({
        specialty_id: formData.specialty_id,
        years_of_exp: formData.years_of_exp,
        certificate: uploadedUrls.license,
        other_certificate: uploadedUrls.others,
        education: []
      });

      messageSuccess(formatMessage({ id: 'submit_profile_success' }));
      await new Promise((r) => setTimeout(r, 800));
      onComplete?.();
    } catch {
      messageError('Thành bại!', 'Cập nhật thông tin không thành công');
    }
  };

  // Handle step 1 next button
  const handleNext = () => {
    if (!canNext) return;
    setStep(2);
    onNextStep?.();
  };

  return (
    <div className={styles.card}>
      {step === 1 ? (
        <>
          <StepSpecialty onValidChange={setCanNext} onFormDataChange={(data) => setFormData(data)} />
          <div className={styles.cta}>
            <Button
              variant='filled'
              ghost
              size='large'
              block
              style={{
                height: '48px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 500
              }}
              onClick={handleNext}
            >
              {formatMessage({ id: 'continue_button' })}
            </Button>
          </div>
        </>
      ) : (
        <>
          <StepDocuments
            reset={reset}
            onCanSubmitChange={setCanFinish}
            onUploadedUrlsChange={(urls) => setUploadedUrls(urls)}
          />
          <div className={styles.cta}>
            <Button
              variant='filled'
              block
              disabled={!canFinish || isUpdating}
              loading={isUpdating}
              onClick={handleFinish}
            >
              {formatMessage({ id: 'complete_button' })}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default DoctorOnboardingCard;
