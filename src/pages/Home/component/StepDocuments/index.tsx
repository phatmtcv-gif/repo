import { Checkbox, UploadFile } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { UploadGroup } from '@/components/ui';

import styles from './StepDocuments.module.scss';

export interface StepDocumentsProps {
  onCanSubmitChange?: (can: boolean) => void;
}

export function StepDocuments({ onCanSubmitChange }: StepDocumentsProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [license, setLicense] = React.useState<UploadFile[]>([]);
  const [others, setOthers] = React.useState<UploadFile[]>([]);
  const [agree, setAgree] = React.useState(false);

  React.useEffect(() => {
    const can = license.length > 0 && others.length > 0 && agree;
    onCanSubmitChange?.(can);
  }, [license, others, agree, onCanSubmitChange]);

  return (
    <div>
      <div className={styles.uploadContainer}>
        <div className={styles.tile}>
          <UploadGroup
            fileList={license}
            onChange={setLicense}
            multiple
            label={formatMessage({ id: 'professional_license_label' })}
            hint={formatMessage({ id: 'upload_file_hint' })}
            required
          />
        </div>

        <div className={styles.tile}>
          <UploadGroup
            fileList={others}
            multiple
            onChange={setOthers}
            label={formatMessage({ id: 'other_documents_label' })}
            hint={formatMessage({ id: 'upload_file_hint' })}
            required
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

export default StepDocuments;
