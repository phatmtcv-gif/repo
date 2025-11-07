import { Form } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { Ellipse, IconBacSiOiTextLarge, IconDoctor } from '@/assets/Icons';
import { doctorHoldingStethoscopeImg } from '@/assets/images';
import { Button, Select } from '@/components/ui';
import { useSpecialties } from '@/hooks/services';
import { ROUTES, getCurrentPosition } from '@/utils';

import styles from './Home.module.scss';

interface FindDoctorValuesForm {
  painLocation: number;
  painDescription: number;
}

export default function Home() {
  const { formatMessage } = useIntl();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { specialties, isLoading: isLoadingSpecialties } = useSpecialties();
  const [address, setAddress] = useState<string>('');

  const [selectedDept, setSelectedDept] = useState<number>();

  const handleDeptChange = (value: number) => {
    setSelectedDept(value);
    form.setFieldValue('painDescription', undefined);
  };

  const departmentsDataJson = useMemo(() => {
    return specialties.map((specialty) => ({
      label: specialty.name,
      value: specialty.id,
      symptoms: specialty.subs.map((sub) => ({
        id: sub.id,
        name: sub.name,
        description: sub.description
      }))
    }));
  }, [specialties]);

  const currentDept = departmentsDataJson.find((d) => d.value === selectedDept);

  const symptomOptions =
    currentDept?.symptoms?.map((symptom) => ({
      label: symptom.name,
      value: symptom.id
    })) || [];

  const onFinish = async (values: FindDoctorValuesForm) => {
    navigate(
      `${ROUTES.SEARCH_RESULTS}?dept=${values.painLocation}&symptom=${values.painDescription}&address=${address}`
    );
  };

  const getLocationWithReverseGeocode = async () => {
    try {
      const position = await getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      });

      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);

      const data = await response.json();

      console.log({
        latitude: lat,
        longitude: lng,
        accuracy: position.coords.accuracy,
        address: data.display_name || 'Address not found',
        timestamp: new Date(position.timestamp).toLocaleString()
      });
      setAddress(data.display_name || 'Address not found');
    } catch {
      console.log('Failed to get location');
    }
  };

  useEffect(() => {
    getLocationWithReverseGeocode();
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.heroOverlay}>
        <img
          src={doctorHoldingStethoscopeImg}
          alt='doctorHoldingStethoscopeImg'
          fetchPriority='high'
          width={1152}
          height={435}
        />
      </div>

      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <div className={styles.heroTitle}>
            <IconBacSiOiTextLarge />
          </div>
          <h2 className={styles.heroSubtitle}>{formatMessage({ id: 'home_page_subtitle' })}</h2>
        </div>
        <div className={styles.Ellipse}>
          <Ellipse />
        </div>

        <div className={styles.searchCard}>
          <div className={styles.searchHeader}>
            <IconDoctor />
            <span className={styles.searchText}>{formatMessage({ id: 'home_page_search_placeholder_mobile' })}</span>
          </div>

          <Form
            form={form}
            name='find_doctor_form'
            onFinish={onFinish}
            className={styles.searchForm}
            layout='vertical'
            scrollToFirstError
          >
            <Form.Item
              name='painLocation'
              rules={[{ required: true, message: formatMessage({ id: 'specialty_required' }) }]}
            >
              <Select
                className={styles.select}
                placeholder={formatMessage({ id: 'select_pain_location' })}
                size='large'
                onChange={handleDeptChange}
                options={departmentsDataJson}
                loading={isLoadingSpecialties}
              />
            </Form.Item>
            <Form.Item
              name='painDescription'
              rules={[{ required: true, message: formatMessage({ id: 'symptom_required' }) }]}
            >
              <Select
                className={styles.select}
                placeholder={formatMessage({ id: 'select_pain_description' })}
                size='large'
                disabled={!selectedDept}
                options={symptomOptions}
              />
            </Form.Item>
            <Form.Item>
              <Button htmlType='submit' variant='filled' size='large' className={styles.searchButton}>
                {formatMessage({ id: 'search_doctor_button' })}
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </section>
  );
}
