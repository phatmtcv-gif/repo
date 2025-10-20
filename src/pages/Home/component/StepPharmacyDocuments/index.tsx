import { Checkbox, UploadFile } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { UploadGroup } from '@/components/ui';

import styles from './StepPharmacyDocuments.module.scss';

export interface StepPharmacyDocumentsProps {
  onCanSubmitChange?: (can: boolean) => void;
}

export function StepPharmacyDocuments({ onCanSubmitChange }: StepPharmacyDocumentsProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [businessLicense, setBusinessLicense] = React.useState<UploadFile[]>([]);
  const [pharmacyPracticeCert, setPharmacyPracticeCert] = React.useState<UploadFile[]>([]);
  const [drugDistributionCert, setDrugDistributionCert] = React.useState<UploadFile[]>([]);
  const [goodDrugCert, setGoodDrugCert] = React.useState<UploadFile[]>([]);
  const [agree, setAgree] = React.useState(false);

  React.useEffect(() => {
    const can =
      businessLicense.length > 0 &&
      pharmacyPracticeCert.length > 0 &&
      drugDistributionCert.length > 0 &&
      goodDrugCert.length > 0 &&
      agree;
    onCanSubmitChange?.(can);
  }, [businessLicense, pharmacyPracticeCert, drugDistributionCert, goodDrugCert, agree, onCanSubmitChange]);

  return (
    <div>
      <div className={styles.uploadContainer}>
        <div className={styles.tile}>
          <UploadGroup
            fileList={businessLicense}
            onChange={setBusinessLicense}
            multiple
            label={formatMessage({ id: 'business_license_label' })}
            hint={formatMessage({ id: 'upload_file_hint' })}
            required
            customStyles={{ label: { height: '32px' } }}
          />
        </div>

        <div className={styles.tile}>
          <UploadGroup
            fileList={pharmacyPracticeCert}
            multiple
            onChange={setPharmacyPracticeCert}
            label={formatMessage({ id: 'pharmacy_practice_certificate_label' })}
            hint={formatMessage({ id: 'upload_file_hint' })}
            required
            customStyles={{ label: { height: '32px' } }}
          />
        </div>

        <div className={styles.tile}>
          <UploadGroup
            fileList={drugDistributionCert}
            multiple
            onChange={setDrugDistributionCert}
            label={formatMessage({ id: 'drug_distribution_certificate_label' })}
            hint={formatMessage({ id: 'upload_file_hint' })}
            required
            customStyles={{ label: { height: '32px' } }}
          />
        </div>

        <div className={styles.tile}>
          <UploadGroup
            fileList={goodDrugCert}
            multiple
            onChange={setGoodDrugCert}
            label={formatMessage({ id: 'good_drug_certificate_label' })}
            hint={formatMessage({ id: 'upload_file_hint' })}
            required
            customStyles={{ label: { height: '32px' } }}
          />
        </div>
      </div>

      <div className={styles.footer}>
        <Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)}>
          {formatMessage({ id: 'legal_commitment_text' })}
        </Checkbox>
      </div>
    </div>
  );
}

export default StepPharmacyDocuments;
