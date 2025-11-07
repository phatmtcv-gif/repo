import { useMeAtom } from '@/atoms';
import { Button } from '@/components/ui';
import { ROLES } from '@/utils';

import AccountInfoSection from './AccountInfoSection/AccountInfoSection';
import CredentialsSection from './CredentialsSection/CredentialsSection';
import DocumentsSection from './DocumentSection/DocumentsSection';
import styles from './ProfileInfo.module.scss';
import ProfileSidebar from './ProfileSidebar/ProfileSidebar';
import { Form } from 'antd';

export default function ProfileInfo() {
  const { meInfo } = useMeAtom();
  const [form] = Form.useForm();

  const handleSaveInfo = () => {
    console.log('Opening notifications...');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.headerTitle}>Thông tin tài khoản</h1>
        <Button variant='filled' disabled size='large' onClick={handleSaveInfo} className={styles.btnSaveInfo}>
          Lưu thông tin
        </Button>
      </header>

      <div className={styles.content}>
        <aside className={styles.sidebar}>
          <ProfileSidebar name={meInfo?.role === ROLES.PHARMACY ? meInfo.pharmacy_name : meInfo?.full_name} />
        </aside>

        <main className={styles.main}>
          <AccountInfoSection />
          {meInfo?.role === ROLES.DOCTOR && <CredentialsSection />}
          {(meInfo?.role === ROLES.DOCTOR || meInfo?.role === ROLES.PHARMACY) && <DocumentsSection />}
        </main>
      </div>
    </div>
  );
}
