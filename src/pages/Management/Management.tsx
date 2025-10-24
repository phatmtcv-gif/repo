import { Layout } from 'antd';

import { useMeAtom } from '@/atoms';
import { ROLES } from '@/utils';

import styles from './Management.module.scss';
import MedicationManagement from './components/MedicationManagement/MedicationManagement';
// import PrescriptionTreatment from './components/PrescriptionTreatment/PrescriptionTreatment';
import ScheduleManagement from './components/ScheduleManagement/ScheduleManagement';
import Sidebar from './components/Sidebar/Sidebar';

export default function Management() {
  const { meInfo } = useMeAtom();
  const renderContent = () => {
    switch (meInfo?.role) {
      case ROLES.DOCTOR:
        return <ScheduleManagement />;

      case ROLES.PHARMACY:
        return <MedicationManagement />;

      // case ROLES.PATIENT:
      //   return <PrescriptionTreatment />;

      default:
        return <ScheduleManagement />;
    }
  };
  return (
    <Layout className={styles.container}>
      <Sidebar className={styles.sidebar} />
      <Layout className={styles.mainLayout}>{renderContent()}</Layout>
    </Layout>
  );
}
