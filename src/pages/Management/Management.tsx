import { Layout } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { ListMenuKeys } from '@/utils';

import styles from './Management.module.scss';
import AppointmentSchedule from './components/AppointmentSchedule/AppointmentSchedule';
import BlogManagement from './components/BlogManagement/BlogManagement';
import MedicationManagement from './components/MedicationManagement/MedicationManagement';
import PatientMedicalProfile from './components/PatientMedicalProfile/PatientMedicalProfile';
import PatientPrescriptions from './components/PatientPrescriptions/PatientPrescriptions';
import PrescriptionTreatment from './components/PrescriptionTreatment/PrescriptionTreatment';
import ProfileInfo from './components/ProfileInfo/ProfileInfo';
import ScheduleManagement from './components/ScheduleManagement/ScheduleManagement';
import Sidebar from './components/Sidebar/Sidebar';

export default function Management() {
  const location = useLocation();
  const navigate = useNavigate();
  const isInternalUpdateRef = useRef(false);

  // Initialize menuKey from URL query parameter or default to ACCOUNT_INFO
  const [menuKey, setMenuKey] = useState<(typeof ListMenuKeys)[keyof typeof ListMenuKeys]>(() => {
    const queryParams = new URLSearchParams(location.search);
    const selectedKeyFromUrl = queryParams.get('selected_key');
    return (selectedKeyFromUrl as (typeof ListMenuKeys)[keyof typeof ListMenuKeys]) || ListMenuKeys.ACCOUNT_INFO;
  });

  // Sync menuKey from URL when URL changes (e.g., browser back/forward)
  useEffect(() => {
    // Skip if we're updating from our own setMenuKeyWithUrl call
    if (isInternalUpdateRef.current) {
      isInternalUpdateRef.current = false;
      return;
    }

    const queryParams = new URLSearchParams(location.search);
    const selectedKeyFromUrl = queryParams.get('selected_key');
    const newMenuKey =
      (selectedKeyFromUrl as (typeof ListMenuKeys)[keyof typeof ListMenuKeys]) || ListMenuKeys.ACCOUNT_INFO;

    setMenuKey(newMenuKey);
  }, [location.search]);

  // Wrapper function that updates both state and URL query parameter
  const setMenuKeyWithUrl = (key: (typeof ListMenuKeys)[keyof typeof ListMenuKeys]) => {
    // Mark that we're updating from our own action
    isInternalUpdateRef.current = true;
    setMenuKey(key);
    // Update URL query parameter while preserving other query parameters
    const newQueryParams = new URLSearchParams(location.search);
    newQueryParams.set('selected_key', key);
    navigate(`${location.pathname}?${newQueryParams.toString()}`, { replace: true });
  };

  const renderContent = () => {
    switch (menuKey) {
      case ListMenuKeys.SCHEDULE_MANAGEMENT:
        return <ScheduleManagement setMenuKey={setMenuKeyWithUrl} />;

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

      case ListMenuKeys.PROFILE_MEDICAL_INFO:
        return <PatientMedicalProfile />;

      case ListMenuKeys.BLOG_MANAGEMENT:
        return <BlogManagement />;
    }
  };

  return (
    <Layout className={styles.container}>
      <Sidebar className={styles.sidebar} menuKey={menuKey} setMenuKey={setMenuKeyWithUrl} />
      <Layout className={styles.mainLayout}>{renderContent()}</Layout>
    </Layout>
  );
}
