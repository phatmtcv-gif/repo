import React from 'react';
import { useIntl } from 'react-intl';

import { Button } from '@/components/ui';
import { messageError, messageSuccess, useUpdatePharmacyProfile } from '@/hooks';
import StepPharmacyDocuments from '@/pages/Home/component/StepPharmacyDocuments/index';

import styles from './PharmacyOnboardingCard.module.scss';

export interface PharmacyOnboardingCardProps {
  onComplete?: () => void;
  reset?: boolean; // Add reset prop
}

export function PharmacyOnboardingCard({ onComplete, reset }: PharmacyOnboardingCardProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [canFinish, setCanFinish] = React.useState(false);

  // Track uploaded URLs
  const [uploadedUrls, setUploadedUrls] = React.useState<{
    businessLicense: string[];
    pharmacyPracticeCert: string[];
    drugDistributionCert: string[];
    goodDrugCert: string[];
  }>({
    businessLicense: [],
    pharmacyPracticeCert: [],
    drugDistributionCert: [],
    goodDrugCert: []
  });

  const { updateProfile, isLoading: isUpdating } = useUpdatePharmacyProfile();

  const handleFinish = async () => {
    // Validate that we have at least one document
    if (
      uploadedUrls.businessLicense.length === 0 &&
      uploadedUrls.pharmacyPracticeCert.length === 0 &&
      uploadedUrls.drugDistributionCert.length === 0 &&
      uploadedUrls.goodDrugCert.length === 0
    ) {
      messageError('Please upload at least one document');
      return;
    }

    try {
      await updateProfile({
        business_license: uploadedUrls.businessLicense,
        cert_of_eligibility_pharmacy: uploadedUrls.pharmacyPracticeCert,
        cert_drug_distribution: uploadedUrls.drugDistributionCert,
        cert_good_medicine: uploadedUrls.goodDrugCert
      });

      messageSuccess(formatMessage({ id: 'submit_profile_success' }));
      await new Promise((r) => setTimeout(r, 800));
      onComplete?.();
    } catch {
      messageError('Thành bại!', 'Cập nhật thông tin không thành công');
    }
  };

  return (
    <div className={styles.card}>
      <StepPharmacyDocuments
        reset={reset}
        onCanSubmitChange={setCanFinish}
        onUploadedUrlsChange={(urls) => setUploadedUrls(urls)}
      />
      <div className={styles.cta}>
        <Button variant='filled' block disabled={!canFinish || isUpdating} loading={isUpdating} onClick={handleFinish}>
          {formatMessage({ id: 'complete_button' })}
        </Button>
      </div>
    </div>
  );
}

export default PharmacyOnboardingCard;
