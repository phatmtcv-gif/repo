import { Form } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { Ellipse, IconBacSiOiTextLarge, IconDoctor } from '@/assets/Icons';
import { bannerImg } from '@/assets/images';
import Footer from '@/components/Layout/Footer/Footer';
import { Button, Select } from '@/components/ui';
import { useSpecialties } from '@/hooks/services';
import useWindowResize from '@/hooks/utils/useWindowResize';
import { ROUTES, STORAGE_PATIENT_LAT, STORAGE_PATIENT_LNG, getCurrentPosition, setLocalStorage } from '@/utils';

import styles from './Home.module.scss';
import About from './component/About/About';
import CustomerFeedback from './component/CustomerFeedback/CustomerFeedback';
import DoctorSection from './component/DoctorsSection/DoctorSection';
import PromoSection from './component/PromoSection/PromoSection';

interface FindDoctorValuesForm {
  painLocation: number;
  painDescription: number;
}

export default function Home() {
  const { formatMessage } = useIntl();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { specialties, isLoading: isLoadingSpecialties } = useSpecialties();
  const { width: windowWidth } = useWindowResize();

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
    navigate(`${ROUTES.LIST_DOCTORS}?dept=${values.painLocation}&symptom=${values.painDescription}`);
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

      setLocalStorage(STORAGE_PATIENT_LAT, lat.toString());
      setLocalStorage(STORAGE_PATIENT_LNG, lng.toString());
    } catch {
      console.log('Failed to get location');
    }
  };

  useEffect(() => {
    getLocationWithReverseGeocode();
  }, []);

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        {/* <div className={styles.bgroundImg}>
          <img src={bgroundImg} alt='bgroundImg' fetchPriority='high' width={1144} height={480} />
        </div>
        <div className={styles.hundredDoctorImg}>
          <img src={hundredDoctorImg} alt='hundredDoctorImg' fetchPriority='high' width={191} height={87} />
        </div>
        <div className={styles.onethousandDoctorImg}>
          <img src={OnethousandDoctorImg} alt='OnethousandDoctorImg' fetchPriority='high' width={207} height={79} />
        </div>
        <div className={styles.heroOverlay}>
          <img src={Doctor1} alt='Doctor1' fetchPriority='high' width={376} height={423} />
        </div>
        <div className={styles.rectangleImg}>
          <img src={RectangleImg} alt='RectangleImg' fetchPriority='high' width={100} height={100} />
        </div>
        <div className={styles.safetyImg}>
          <img src={safetyImg} alt='safetyImg' fetchPriority='high' width={100} height={100} />
        </div> */}
        <div className={styles.bannerImg}>
          <img src={bannerImg} alt='bannerImg' fetchPriority='high' width={1152} height={435} />
          <div className={styles.Ellipse}>
            <Ellipse />
          </div>
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <div className={styles.heroTitle}>
              <IconBacSiOiTextLarge />
            </div>
            <h2 className={styles.heroSubtitle}>{formatMessage({ id: 'home_page_subtitle' })}</h2>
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
      {windowWidth && windowWidth > 767 && (
        <>
          <PromoSection />
          <DoctorSection />
          <CustomerFeedback />
          <About />
        </>
      )}
      <Footer />
    </div>
  );
}
