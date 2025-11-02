import { Button } from 'antd';

import AccountInfoSection from './AccountInfoSection/AccountInfoSection';
import CredentialsSection from './CredentialsSection/CredentialsSection';
import DocumentsSection from './DocumentSection/DocumentsSection';
import styles from './ProfileInfo.module.scss';
import ProfileSidebar from './ProfileSidebar/ProfileSidebar';

export default function Home() {
  const handleNotifications = () => {
    console.log('Opening notifications...');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.headerTitle}>Thông tin tài khoản</h1>
        <Button type='default' size='large' onClick={handleNotifications} className={styles.notificationBtn}>
          Lưu thông tin
        </Button>
      </header>

      <div className={styles.content}>
        <aside className={styles.sidebar}>
          <ProfileSidebar avatarInitial='A' name='Nhà Thuốc Ngọc Minh II' />
        </aside>

        <main className={styles.main}>
          <AccountInfoSection />
          <CredentialsSection />
          <DocumentsSection />
        </main>
      </div>
    </div>
  );
}
