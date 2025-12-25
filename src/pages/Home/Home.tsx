import { Form } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { Ellipse, IconBacSiOiTextLarge, IconDoctor } from '@/assets/Icons';
import { DesktopBannerImg, MobileBannerImg, backgroundImg } from '@/assets/images';
import Footer from '@/components/Layout/Footer/Footer';
import { Button, Select } from '@/components/ui';
import { useSpecialties } from '@/hooks/services';
import useWindowResize from '@/hooks/utils/useWindowResize';
import { ROUTES, STORAGE_PATIENT_LAT, STORAGE_PATIENT_LNG, getCurrentPosition, setLocalStorage } from '@/utils';

import styles from './Home.module.scss';

// import About from './component/About/About';
// import CustomerFeedback from './component/CustomerFeedback/CustomerFeedback';
// import DoctorSection from './component/DoctorsSection/DoctorSection';
// import PromoSection from './component/PromoSection/PromoSection';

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
    <div
      className={styles.home}
      style={{
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: 'cover',
        // backgroundPosition: 'center',
        backgroundRepeat: 'repeat'
      }}
    >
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
          <img
            src={windowWidth && windowWidth > 767 ? DesktopBannerImg : MobileBannerImg}
            alt='bannerImg'
            fetchPriority='high'
            width={1152}
            height={435}
          />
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
            <div className={styles.heroDescription}>
              <div className={styles.heroDescriptionItem}>
                <svg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <path
                    d='M14 14L10.0001 10M11.3333 6.66667C11.3333 9.244 9.244 11.3333 6.66667 11.3333C4.08934 11.3333 2 9.244 2 6.66667C2 4.08934 4.08934 2 6.66667 2C9.244 2 11.3333 4.08934 11.3333 6.66667Z'
                    stroke='#2331F2'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                </svg>
                <span>Tìm và hẹn khám bác sĩ</span>
              </div>
              <div className={styles.heroDescriptionItem}>
                <svg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <g clip-path='url(#clip0_13970_5325)'>
                    <path
                      d='M12 6.66658L9.7105 8.95613C9.57849 9.08813 9.51249 9.15414 9.43638 9.17887C9.36943 9.20062 9.29732 9.20062 9.23037 9.17887C9.15426 9.15414 9.08826 9.08813 8.95625 8.95613L7.04383 7.04371C6.91183 6.9117 6.84582 6.8457 6.76971 6.82097C6.70276 6.79922 6.63065 6.79922 6.5637 6.82097C6.48759 6.8457 6.42159 6.9117 6.28958 7.04371L4.00004 9.33325M14.6667 7.99992C14.6667 11.6818 11.6819 14.6666 8.00004 14.6666C4.31814 14.6666 1.33337 11.6818 1.33337 7.99992C1.33337 4.31802 4.31814 1.33325 8.00004 1.33325C11.6819 1.33325 14.6667 4.31802 14.6667 7.99992Z'
                      stroke='#2331F2'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                  </g>
                  <defs>
                    <clipPath id='clip0_13970_5325'>
                      <rect width='16' height='16' fill='white' />
                    </clipPath>
                  </defs>
                </svg>

                <span>Kết nối với nhà thuốc phù hợp</span>
              </div>
              <div className={styles.heroDescriptionItem}>
                <svg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <path
                    d='M4.66667 2V4.26667C4.66667 4.64004 4.66667 4.82672 4.73933 4.96933C4.80324 5.09477 4.90523 5.19676 5.03067 5.26067C5.17328 5.33333 5.35997 5.33333 5.73333 5.33333H10.2667C10.64 5.33333 10.8267 5.33333 10.9693 5.26067C11.0948 5.19676 11.1968 5.09477 11.2607 4.96933C11.3333 4.82672 11.3333 4.64004 11.3333 4.26667V2.66667M11.3333 14V9.73333C11.3333 9.35997 11.3333 9.17328 11.2607 9.03067C11.1968 8.90523 11.0948 8.80324 10.9693 8.73933C10.8267 8.66667 10.64 8.66667 10.2667 8.66667H5.73333C5.35997 8.66667 5.17328 8.66667 5.03067 8.73933C4.90523 8.80324 4.80324 8.90523 4.73933 9.03067C4.66667 9.17328 4.66667 9.35997 4.66667 9.73333V14M14 6.21699V10.8C14 11.9201 14 12.4802 13.782 12.908C13.5903 13.2843 13.2843 13.5903 12.908 13.782C12.4802 14 11.9201 14 10.8 14H5.2C4.0799 14 3.51984 14 3.09202 13.782C2.71569 13.5903 2.40973 13.2843 2.21799 12.908C2 12.4802 2 11.9201 2 10.8V5.2C2 4.0799 2 3.51984 2.21799 3.09202C2.40973 2.71569 2.71569 2.40973 3.09202 2.21799C3.51984 2 4.0799 2 5.2 2H9.78301C10.1091 2 10.2722 2 10.4256 2.03684C10.5617 2.0695 10.6918 2.12337 10.811 2.19648C10.9456 2.27894 11.0609 2.39424 11.2915 2.62484L13.3752 4.7085C13.6058 4.9391 13.7211 5.0544 13.8035 5.18895C13.8766 5.30825 13.9305 5.43831 13.9632 5.57436C14 5.72781 14 5.89087 14 6.21699Z'
                    stroke='#2331F2'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                </svg>

                <span>Lưu trữ và tra cứu lịch sử khám bệnh</span>
              </div>
              <div className={styles.heroDescriptionItem}>
                <svg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <path
                    d='M4.66667 5.66667H8M4.66667 8H10M4.66667 12V13.557C4.66667 13.9122 4.66667 14.0898 4.73949 14.1811C4.80282 14.2604 4.89885 14.3066 5.00036 14.3065C5.11708 14.3063 5.25578 14.1954 5.53317 13.9735L7.12348 12.7012C7.44834 12.4413 7.61078 12.3114 7.79166 12.219C7.95213 12.137 8.12295 12.0771 8.29948 12.0408C8.49845 12 8.70646 12 9.1225 12H10.8C11.9201 12 12.4802 12 12.908 11.782C13.2843 11.5903 13.5903 11.2843 13.782 10.908C14 10.4802 14 9.9201 14 8.8V5.2C14 4.07989 14 3.51984 13.782 3.09202C13.5903 2.71569 13.2843 2.40973 12.908 2.21799C12.4802 2 11.9201 2 10.8 2H5.2C4.0799 2 3.51984 2 3.09202 2.21799C2.71569 2.40973 2.40973 2.71569 2.21799 3.09202C2 3.51984 2 4.07989 2 5.2V9.33333C2 9.95331 2 10.2633 2.06815 10.5176C2.25308 11.2078 2.79218 11.7469 3.48236 11.9319C3.7367 12 4.04669 12 4.66667 12Z'
                    stroke='#2331F2'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                </svg>
                <span>Thông tin và cảnh báo y tế cộng đồng</span>
              </div>
            </div>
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
      {/* {windowWidth && windowWidth > 767 && (
        <>
          <PromoSection />
          <DoctorSection />
          <CustomerFeedback />
          <About />
        </>
      )} */}
      <Footer />
    </div>
  );
}
