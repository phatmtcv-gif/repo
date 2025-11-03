import { Avatar } from 'antd';

import { IconCamera01 } from '@/assets/Icons';
import { Button } from '@/components/ui';

import styles from './ProfileSidebar.module.scss';

interface ProfileSidebarProps {
  avatarInitial?: string;
  name?: string;
  onUploadPhoto?: () => void;
}

export default function ProfileSidebar({ avatarInitial, name, onUploadPhoto }: ProfileSidebarProps) {
  return (
    <div className={styles.sidebar}>
      <div className={styles.avatarContainer}>
        <Avatar size={128} src={avatarInitial} />
      </div>

      <div className={styles.infoContainer}>
        <Button variant='outlined' className={styles.uploadButton} onClick={onUploadPhoto}>
          <IconCamera01 />
          <span>Cập nhật ảnh</span>
        </Button>

        <h2 className={styles.name}>{name}</h2>
      </div>
    </div>
  );
}
