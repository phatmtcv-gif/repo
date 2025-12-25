import dayjs from 'dayjs';

import { Form } from 'antd';
import { useEffect, useState } from 'react';

import { useMeAtom } from '@/atoms';
import PageTitle from '@/components/PageTitle/PageTitle';
import { Button } from '@/components/ui';
import { useSpecialties, useUpdateDoctorProfile, useUpdatePharmacyProfile } from '@/hooks';
import { useUpdatePatientProfile } from '@/hooks/services/patient/usePatient';
import { messageError, messageSuccess } from '@/hooks/utils/message';
import type {
  DoctorProfile,
  UpdateDoctorProfileParams,
  UpdatePatientProfileParams,
  UpdatePharmacyProfileParams
} from '@/types/user';
import { DATE_FORMATS, ROLES } from '@/utils';

import AccountInfoSection from './AccountInfoSection/AccountInfoSection';
import CredentialsSection from './CredentialsSection/CredentialsSection';
import DocumentsSection from './DocumentSection/DocumentsSection';
import EducationSection from './EducationSection/EducationSection';
import PatientAdditionalInfoSection from './PatientAdditionalInfoSection/PatientAdditionalInfoSection';
import styles from './ProfileInfo.module.scss';
import ProfileSidebar from './ProfileSidebar/ProfileSidebar';

export default function ProfileInfo() {
  const { meInfo } = useMeAtom();
  const [form] = Form.useForm();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const { specialties } = useSpecialties();

  const { updateProfile: updateDoctorProfile, isLoading: isUpdatingDoctor } = useUpdateDoctorProfile();
  const { updateProfile: updatePharmacyProfile, isLoading: isUpdatingPharmacy } = useUpdatePharmacyProfile();
  const { updateProfile: updatePatientProfile, isLoading: isUpdatingPatient } = useUpdatePatientProfile();
  const isLoading = isUpdatingDoctor || isUpdatingPharmacy || isUpdatingPatient;

  const handleValuesChange = () => {
    setIsFormDirty(true);
  };

  useEffect(() => {
    if (meInfo) {
      setIsFormDirty(false);
    }
  }, [meInfo]);

  const handleSaveInfo = async () => {
    try {
      const values = await form.validateFields();

      if (meInfo?.role === ROLES.DOCTOR) {
        // Map specialty array with specialty_name from specialties list
        // Filter out empty items where specialty_id or years_of_exp is undefined
        const specialtyArray = (values.specialty || meInfo.specialty || [])
          .filter(
            (item: { specialty_id?: number; years_of_exp?: number }) =>
              item.specialty_id !== undefined && item.years_of_exp !== undefined
          )
          .map((item: { specialty_id: number; years_of_exp: number; specialty_name?: string }) => {
            const specialtyInfo = specialties.find((s) => s.id === item.specialty_id);
            return {
              specialty_id: item.specialty_id,
              specialty_name: item.specialty_name || specialtyInfo?.name || '',
              years_of_exp: item.years_of_exp
            };
          });

        const updateParams: UpdateDoctorProfileParams = {
          specialty: specialtyArray,
          certificate: values.certificate || meInfo.certificate || [],
          other_certificate: values.other_certificate || meInfo.other_certificate || [],
          address: values.address || meInfo.address || '',
          address_hospital: values.address_hospital || meInfo.address_hospital || '',
          avatar: values.avatar || meInfo.avatar || '',
          birthday: dayjs(values.birthday).format(DATE_FORMATS.DATE_ONLY) || meInfo.birthday || '',
          email: values.email || meInfo.email || '',
          full_name: values.full_name || meInfo.full_name || '',
          gender: values.gender || meInfo.gender || 'male',
          hospital: values.hospital || meInfo.hospital || '',
          education:
            (values.education || []).map(
              (item: { title: string; description: string; time?: string; from_year?: string; to_year?: string }) => ({
                title: item.title,
                description: item.description,
                time: item.time || (item.from_year && item.to_year ? `${item.from_year} - ${item.to_year}` : '')
              })
            ) || []
        };

        await updateDoctorProfile(updateParams);
        messageSuccess('Cập nhật thành công', 'Thông tin bác sĩ đã được cập nhật');
      } else if (meInfo?.role === ROLES.PHARMACY) {
        const updateParams: UpdatePharmacyProfileParams = {
          business_license: values.business_license || meInfo.business_license || [],
          cert_of_eligibility_pharmacy:
            values.cert_of_eligibility_pharmacy || meInfo.cert_of_eligibility_pharmacy || [],
          cert_drug_distribution: values.cert_drug_distribution || meInfo.cert_drug_distribution || [],
          cert_good_medicine: values.cert_good_medicine || meInfo.cert_good_medicine || [],
          address: values.address || meInfo.address || '',
          address_hospital: values.address_hospital || '',
          avatar: values.avatar || '',
          birthday: dayjs(values.birthday).format(DATE_FORMATS.DATE_ONLY) || '',
          email: values.email || '',
          full_name: values.full_name || '',
          gender: values.gender || 'male',
          pharmacy_name: values.pharmacy_name || '',
          pharmacy_representative: values.pharmacy_representative || ''
        };

        await updatePharmacyProfile(updateParams);
        messageSuccess('Cập nhật thành công', 'Thông tin nhà thuốc đã được cập nhật');
      } else if (meInfo?.role === ROLES.PATIENT) {
        const updateParams: UpdatePatientProfileParams = {
          address: values.address || '',
          birthday: dayjs(values.birthday).format(DATE_FORMATS.DATE_ONLY) || '',
          email: values.email || '',
          full_name: values.full_name || '',
          gender: values.gender || 'male',
          avatar: values.avatar || meInfo.avatar || '',
          address_code: values.address_code
            ? {
                province_code: values.address_code.province_code,
                district_code: values.address_code.district_code,
                ward_code: values.address_code.ward_code,
                street_info: values.address_code.street_info
              }
            : undefined,
          occupation: values.occupation,
          marital_status: values.marital_status,
          emergency_contact_name: values.emergency_contact_name,
          emergency_contact_phone: values.emergency_contact_phone
        };
        await updatePatientProfile(updateParams);
        messageSuccess('Cập nhật thành công', 'Thông tin bệnh nhân đã được cập nhật');
      }

      setIsFormDirty(false);
    } catch (error) {
      console.error('Validation failed:', error);
      messageError('Cập nhật thất bại', 'Vui lòng kiểm tra lại thông tin đã nhập');
    }
  };

  return (
    <div className={styles.container}>
      <Form form={form} layout='vertical' onValuesChange={handleValuesChange}>
        <header className={styles.header}>
          <PageTitle title='Thông tin tài khoản' />
          <Button
            variant='filled'
            disabled={!isFormDirty || isLoading}
            size='large'
            onClick={handleSaveInfo}
            className={styles.btnSaveInfo}
            loading={isLoading}
          >
            Lưu thông tin
          </Button>
        </header>

        <div className={styles.content}>
          <aside className={styles.sidebar}>
            <ProfileSidebar
              form={form}
              name={meInfo?.role === ROLES.PHARMACY ? meInfo.pharmacy_name : (meInfo as DoctorProfile).full_name || ''}
              avatarInitial={meInfo?.avatar || 'https://cdn-icons-png.flaticon.com/512/1430/1430453.png'}
              onAvatarChange={() => setIsFormDirty(true)}
            />
          </aside>

          <main className={styles.main}>
            <AccountInfoSection form={form} />
            {meInfo?.role === ROLES.DOCTOR && <EducationSection form={form} />}
            {meInfo?.role === ROLES.DOCTOR && <CredentialsSection form={form} />}
            {(meInfo?.role === ROLES.DOCTOR || meInfo?.role === ROLES.PHARMACY) && (
              <DocumentsSection form={form} onDocumentChange={() => setIsFormDirty(true)} />
            )}
            {meInfo?.role === ROLES.PATIENT && <PatientAdditionalInfoSection form={form} />}
          </main>
        </div>
      </Form>
    </div>
  );
}
