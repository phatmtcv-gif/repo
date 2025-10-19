import { Checkbox, UploadFile } from 'antd';
import React from 'react';

import { UploadGroup } from '@/components/ui';

import styles from './StepDocuments.module.scss';

export interface StepDocumentsProps {
  onCanSubmitChange?: (can: boolean) => void;
}

export function StepDocuments({ onCanSubmitChange }: StepDocumentsProps): React.ReactElement {
  const [license, setLicense] = React.useState<UploadFile[]>([]);
  const [others, setOthers] = React.useState<UploadFile[]>([]);
  const [agree, setAgree] = React.useState(false);

  React.useEffect(() => {
    const can = license.length > 0 && agree;
    onCanSubmitChange?.(can);
  }, [license, agree, onCanSubmitChange]);

  return (
    <div>
      <div className={styles.uploadContainer}>
        <div className={styles.tile}>
          <UploadGroup
            fileList={license}
            onChange={setLicense}
            multiple
            label='Chứng chỉ hành nghề'
            hint='Upload file'
            required
          />
        </div>

        <div className={styles.tile}>
          <UploadGroup
            fileList={others}
            multiple
            onChange={setOthers}
            label='Hồ sơ chuyên môn khác'
            hint='Upload file'
            required
          />
        </div>
      </div>

      <div className={styles.footer}>
        <Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)}>
          Tôi cam kết mọi giấy tờ và thông tin đã tải lên là chính xác, hợp pháp và tôi chịu trách nhiệm trước pháp luật
        </Checkbox>
      </div>
    </div>
  );
}

export default StepDocuments;
