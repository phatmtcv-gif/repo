import { Avatar, Form, Upload } from 'antd';
import type { FormInstance } from 'antd';
import { useCallback, useEffect, useState } from 'react';

import { IconCamera01 } from '@/assets/Icons';
import { useMeAtom } from '@/atoms';
import { Button } from '@/components/ui';
import { messageError, messageSuccess } from '@/hooks/utils/message';
import { useParallelFileUpload } from '@/hooks/utils/useParallelFileUpload';
import type { UploadFileWithId } from '@/types/upload';
import { ROLES } from '@/utils';

import styles from './ProfileSidebar.module.scss';

interface ProfileSidebarProps {
  form: FormInstance;
  avatarInitial?: string;
  name?: string;
  onAvatarChange?: () => void;
}

export default function ProfileSidebar({ form, avatarInitial, name, onAvatarChange }: ProfileSidebarProps) {
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(avatarInitial);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const { meInfo } = useMeAtom();

  // Initialize avatar field in form if it exists
  useEffect(() => {
    if (avatarInitial) {
      form.setFieldsValue({ avatar: avatarInitial });
    }
  }, [avatarInitial, form]);

  const { uploadFiles } = useParallelFileUpload({
    onComplete: (results) => {
      const successResult = results.find((r) => r.status === 'completed' && r.uploadedUrl);
      if (successResult?.uploadedUrl) {
        setAvatarUrl(successResult.uploadedUrl);
        form.setFieldsValue({ avatar: successResult.uploadedUrl });
        onAvatarChange?.();
        messageSuccess('Cập nhật thành công', 'Ảnh đại diện đã được cập nhật');
      }
      setIsUploadingAvatar(false);
    },
    onError: (error) => {
      messageError('Lỗi tải lên', error);
      setIsUploadingAvatar(false);
    }
  });

  const handleAvatarUpload = useCallback(
    async (file: File) => {
      setIsUploadingAvatar(true);
      try {
        const filesToUpload: UploadFileWithId[] = [
          {
            id: `avatar-${Date.now()}`,
            file,
            category: 'others'
          }
        ];
        await uploadFiles(filesToUpload);
      } catch {
        setIsUploadingAvatar(false);
      }
      return false;
    },
    [uploadFiles]
  );
  console.log(meInfo);

  return (
    <div className={styles.sidebar}>
      <div className={styles.avatarContainer}>
        {meInfo?.role === ROLES.DOCTOR ? (
          // Custom avatar style using img to match design
          <img src={avatarUrl} alt={name || 'Avatar'} className={styles.avatarImage} />
        ) : (
          <Avatar size={129.12} shape='circle' src={avatarUrl}>
            {name?.charAt(0)?.toUpperCase()}
          </Avatar>
        )}
      </div>

      <div className={styles.infoContainer}>
        <Form.Item name='avatar' hidden noStyle>
          <input type='hidden' />
        </Form.Item>
        <Upload accept='image/*' beforeUpload={handleAvatarUpload} showUploadList={false} disabled={isUploadingAvatar}>
          <Button variant='outlined' className={styles.uploadButton} loading={isUploadingAvatar}>
            <IconCamera01 />
            <span>Cập nhật ảnh</span>
          </Button>
        </Upload>

        <h2 className={styles.name}>{name}</h2>
      </div>
    </div>
  );
}
