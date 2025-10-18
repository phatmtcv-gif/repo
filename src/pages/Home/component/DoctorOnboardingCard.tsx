import { Button } from 'antd';
import React, { useCallback } from 'react';

import styles from './DoctorOnboardingCard.module.scss';
import StepDocuments from './StepDocuments';
import StepSpecialty from './StepSpecialty';

export interface DoctorOnboardingCardProps {
  onComplete?: () => void;
  onNextStep?: () => void;
}

export function DoctorOnboardingCard({ onComplete, onNextStep }: DoctorOnboardingCardProps): React.ReactElement {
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
              type='primary'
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
              Tiếp tục
            </Button>
          </div>
        </>
      ) : (
        <>
          <StepDocuments onCanSubmitChange={setCanFinish} />
          <div className={styles.cta}>
            <Button type='primary' block disabled={!canFinish} onClick={handleFinish}>
              Hoàn tất
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default DoctorOnboardingCard;
