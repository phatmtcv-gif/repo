import { Layout } from 'antd';
import { useState } from 'react';

import { ListMenuKeys } from '@/utils';

import styles from './Management.module.scss';
import AppointmentSchedule from './components/AppointmentSchedule/AppointmentSchedule';
import BlogManagement from './components/BlogManagement/BlogManagement';
import MedicationManagement from './components/MedicationManagement/MedicationManagement';
import PatientPrescriptions from './components/PatientPrescriptions/PatientPrescriptions';
import PrescriptionTreatment from './components/PrescriptionTreatment/PrescriptionTreatment';
import ProfileInfo from './components/ProfileInfo/ProfileInfo';
import ScheduleManagement from './components/ScheduleManagement/ScheduleManagement';
import Sidebar from './components/Sidebar/Sidebar';

export default function Management() {
  const [menuKey, setMenuKey] = useState<(typeof ListMenuKeys)[keyof typeof ListMenuKeys]>(ListMenuKeys.ACCOUNT_INFO);

  const renderContent = () => {
    switch (menuKey) {
      case ListMenuKeys.SCHEDULE_MANAGEMENT:
        return <ScheduleManagement />;

      case ListMenuKeys.TREATMENT:
        return <PrescriptionTreatment />;

      case ListMenuKeys.DRUG_MANAGEMENT:
        return <MedicationManagement />;

      case ListMenuKeys.BOOKING_INFO:
        return <AppointmentSchedule />;

      case ListMenuKeys.PRESCRIPTIONS:
        return <PatientPrescriptions />;

      case ListMenuKeys.ACCOUNT_INFO:
        return <ProfileInfo />;

      case ListMenuKeys.BLOG_MANAGEMENT:
        return <BlogManagement />;
    }
  };

  return (
    <Layout className={styles.container}>
      <Sidebar className={styles.sidebar} menuKey={menuKey} setMenuKey={setMenuKey} />
      <Layout className={styles.mainLayout}>{renderContent()}</Layout>
    </Layout>
  );
}
