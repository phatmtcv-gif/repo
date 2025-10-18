import { Checkbox, Upload, message } from 'antd';
import React from 'react';

import { InboxOutlined } from '@ant-design/icons';

import styles from './StepDocuments.module.scss';
import { isValidFile } from './validation';

export interface StepDocumentsProps {
  onCanSubmitChange?: (can: boolean) => void;
}

export function StepDocuments({ onCanSubmitChange }: StepDocumentsProps): React.ReactElement {
  const [license, setLicense] = React.useState<unknown[]>([]);
  const [others, setOthers] = React.useState<unknown[]>([]);
  const [agree, setAgree] = React.useState(false);

  React.useEffect(() => {
    const can = license.length > 0 && agree;
    onCanSubmitChange?.(can);
  }, [license, agree, onCanSubmitChange]);

  const before = (file: File) => {
    const { ok, error } = isValidFile(file);
    if (!ok) {
      message.error(error);
      return Upload.LIST_IGNORE;
    }
    return true;
  };

  return (
    <div>
      <div className={styles.tile}>
        <Upload.Dragger
          multiple={false}
          beforeUpload={before}
          fileList={license}
          onChange={({ fileList }) => setLicense(fileList)}
          accept='.pdf,.jpg,.jpeg,.png'
        >
          <p className='ant-upload-drag-icon'>
            <InboxOutlined />
          </p>
          <p className='ant-upload-text'>Chứng chỉ hành nghề *</p>
          <p className='ant-upload-hint'>Upload file</p>
        </Upload.Dragger>
      </div>

      <div className={styles.tile} style={{ marginTop: 12 }}>
        <Upload.Dragger
          multiple={false}
          beforeUpload={before}
          fileList={others}
          onChange={({ fileList }) => setOthers(fileList)}
          accept='.pdf,.jpg,.jpeg,.png'
        >
          <p className='ant-upload-drag-icon'>
            <InboxOutlined />
          </p>
          <p className='ant-upload-text'>Hồ sơ chuyên môn khác</p>
          <p className='ant-upload-hint'>Upload file</p>
        </Upload.Dragger>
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
