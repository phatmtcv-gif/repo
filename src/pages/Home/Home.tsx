import { Form } from 'antd';
import { useState } from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { Ellipse, IconBacSiOiTextLarge, IconDoctor } from '@/assets/Icons';
import { doctorHoldingStethoscopeImg } from '@/assets/images';
import { Button, Select } from '@/components/ui';
import useWindowResize from '@/hooks/utils/useWindowResize';
import { ROUTES, departmentsDataJson } from '@/utils';

import styles from './Home.module.scss';

interface FindDoctorValuesForm {
  painLocation: string;
  painDescription: string;
}

export default function Home() {
  const { width } = useWindowResize();
  const { formatMessage } = useIntl();
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const [selectedDept, setSelectedDept] = useState<string>();

  const handleDeptChange = (value: string) => {
    setSelectedDept(value);
  };

  const currentDept = departmentsDataJson.find((d) => d.value === selectedDept);

  const symptomOptions =
    currentDept?.symptoms?.split('/').map((symptom) => ({
      label: symptom.trim(),
      value: symptom.trim()
    })) || [];

  const onFinish = async (values: FindDoctorValuesForm) => {
    console.log('Form values:', values);
    navigate(ROUTES.SEARCH_RESULTS);
  };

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
            <span className={styles.searchText}>
              {width && width < 1024
                ? formatMessage({ id: 'home_page_search_placeholder_mobile' })
                : formatMessage({ id: 'home_page_search_placeholder' })}
            </span>
          </div>

          <Form
            form={form}
            name='find_doctor_form'
            onFinish={onFinish}
            className={styles.searchForm}
            layout='vertical'
            scrollToFirstError
          >
            <Form.Item name='painLocation' rules={[{ required: true }]}>
              <Select
                className={styles.select}
                placeholder={formatMessage({ id: 'select_pain_location' })}
                size='large'
                onChange={handleDeptChange}
                options={departmentsDataJson.map((dept) => ({
                  value: dept.value,
                  label: dept.label
                }))}
              />
            </Form.Item>
            <Form.Item name='painDescription' rules={[{ required: true }]}>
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
