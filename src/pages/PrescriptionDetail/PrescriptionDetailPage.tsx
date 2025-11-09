import { Layout } from 'antd';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import Sidebar from '@/pages/Management/components/Sidebar/Sidebar';
import { ListMenuKeys } from '@/utils';

import PrescriptionDetailContent from './PrescriptionDetail';
import styles from './PrescriptionDetailPage.module.scss';

export default function PrescriptionDetailPage() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedKey = queryParams.get('selected_key') || ListMenuKeys.DRUG_MANAGEMENT;
  const [menuKey, setMenuKey] = useState<(typeof ListMenuKeys)[keyof typeof ListMenuKeys]>(
    (selectedKey as (typeof ListMenuKeys)[keyof typeof ListMenuKeys]) || ListMenuKeys.DRUG_MANAGEMENT
  );

  useEffect(() => {
    if (selectedKey) {
      setMenuKey(selectedKey as (typeof ListMenuKeys)[keyof typeof ListMenuKeys]);
    }
  }, [selectedKey]);

  return (
    <Layout className={styles.container}>
      <Sidebar className={styles.sidebar} menuKey={menuKey} setMenuKey={setMenuKey} />
      <Layout className={styles.mainLayout}>
        <PrescriptionDetailContent />
      </Layout>
    </Layout>
  );
}
