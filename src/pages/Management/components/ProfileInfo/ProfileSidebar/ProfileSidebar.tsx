import { Avatar } from 'antd';

import { CameraOutlined } from '@ant-design/icons';

import styles from './ProfileSidebar.module.scss';

interface ProfileSidebarProps {
  avatarInitial?: string;
  name?: string;
  onUploadPhoto?: () => void;
}

export default function ProfileSidebar({
  avatarInitial = 'A',
  name = 'Nhà Thuốc Ngọc Minh II',
  onUploadPhoto
}: ProfileSidebarProps) {
  return (
    <div className={styles.sidebar}>
      <div className={styles.avatarContainer}>
        <Avatar size={120} style={{ backgroundColor: '#C5D0E8', fontSize: '48px', fontWeight: 'bold' }}>
          {avatarInitial}
        </Avatar>
      </div>

      <button className={styles.uploadButton} onClick={onUploadPhoto}>
        <CameraOutlined />
        <span>Cập nhật ảnh</span>
      </button>

      <h2 className={styles.name}>{name}</h2>
    </div>
  );
}
