import { Layout } from 'antd';
import { useState } from 'react';

import Sidebar from '@/pages/Management/components/Sidebar/Sidebar';
import { ListMenuKeys } from '@/utils';

import PrescriptionDetailContent from './PrescriptionDetail';
import styles from './PrescriptionDetailPage.module.scss';

export default function PrescriptionDetailPage() {
  const [menuKey] = useState<(typeof ListMenuKeys)[keyof typeof ListMenuKeys]>(ListMenuKeys.DRUG_MANAGEMENT);

  return (
    <Layout className={styles.container}>
      <Sidebar className={styles.sidebar} menuKey={menuKey} setMenuKey={() => {}} />
      <Layout className={styles.mainLayout}>
        <PrescriptionDetailContent />
      </Layout>
    </Layout>
  );
}
