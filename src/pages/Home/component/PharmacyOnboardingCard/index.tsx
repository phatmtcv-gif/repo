import React from 'react';
import { useIntl } from 'react-intl';

import { Button } from '@/components/ui';
import StepPharmacyDocuments from '@/pages/Home/component/StepPharmacyDocuments/index';

import styles from './PharmacyOnboardingCard.module.scss';

export interface PharmacyOnboardingCardProps {
  onComplete?: () => void;
}

export function PharmacyOnboardingCard({ onComplete }: PharmacyOnboardingCardProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [canFinish, setCanFinish] = React.useState(false);

  const handleFinish = async () => {
    await new Promise((r) => setTimeout(r, 800));
    onComplete?.();
  };

  return (
    <div className={styles.card}>
      <StepPharmacyDocuments onCanSubmitChange={setCanFinish} />
      <div className={styles.cta}>
        <Button variant='filled' block disabled={!canFinish} onClick={handleFinish}>
          {formatMessage({ id: 'complete_button' })}
        </Button>
      </div>
    </div>
  );
}

export default PharmacyOnboardingCard;
