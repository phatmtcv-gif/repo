import React from 'react';
import { useIntl } from 'react-intl';

import { Button } from '@/components/ui';
import StepDocuments from '@/pages/Home/component/StepDocuments/index';
import StepSpecialty from '@/pages/Home/component/StepSpecialty/index';

import styles from './DoctorOnboardingCard.module.scss';

export interface DoctorOnboardingCardProps {
  onComplete?: () => void;
  onNextStep?: () => void;
}

export function DoctorOnboardingCard({ onComplete, onNextStep }: DoctorOnboardingCardProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [step, setStep] = React.useState<1 | 2>(1);
  const [canNext, setCanNext] = React.useState(false);
  const [canFinish, setCanFinish] = React.useState(false);

  const handleFinish = async () => {
    await new Promise((r) => setTimeout(r, 800));
    onComplete?.();
  };

  return (
    <div className={styles.card}>
      {step === 1 ? (
        <>
          <StepSpecialty onValidChange={setCanNext} />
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
              onClick={() => {
                if (!canNext) return;
                setStep(2);
                onNextStep?.();
                console.log('next');
              }}
            >
              {formatMessage({ id: 'continue_button' })}
            </Button>
          </div>
        </>
      ) : (
        <>
          <StepDocuments onCanSubmitChange={setCanFinish} />
          <div className={styles.cta}>
            <Button variant='filled' block disabled={!canFinish} onClick={handleFinish}>
              {formatMessage({ id: 'complete_button' })}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default DoctorOnboardingCard;
