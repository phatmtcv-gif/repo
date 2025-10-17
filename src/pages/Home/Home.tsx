import { Form } from 'antd';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { Ellipse, IconBacSiOiTextLarge, IconDoctor } from '@/assets/Icons';
import { doctorHoldingStethoscopeImg } from '@/assets/images';
import { Button, Select } from '@/components/ui';
import { ROUTES } from '@/utils';

import styles from './Home.module.scss';

interface FindDoctorValuesForm {
  painLocation: string;
  painDescription: string;
}

export default function Home() {
  const { formatMessage } = useIntl();
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (values: FindDoctorValuesForm) => {
    console.log('Form values:', values);
    navigate(ROUTES.SEARCH_RESULTS);
  };

  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `url(${doctorHoldingStethoscopeImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <div className={styles.heroTitle}>
            <IconBacSiOiTextLarge />
          </div>
          <h2 className={styles.heroSubtitle}>
            {formatMessage({ id: 'home_page_subtitle', defaultMessage: 'Đúng thầy, đúng bệnh' })}
          </h2>
        </div>
        <div className={styles.Ellipse}>
          <Ellipse />
        </div>

        <div className={styles.searchCard}>
          <div className={styles.searchHeader}>
            <IconDoctor />
            <span className={styles.searchText}>
              {formatMessage({
                id: 'home_page_search_placeholder',
                defaultMessage: 'Hãy cho chúng tôi biết bạn đang gặp vấn đề gì về sức khỏe?'
              })}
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
                placeholder={formatMessage({ id: 'select_pain_location', defaultMessage: 'Tôi đau ở vùng này' })}
                suffixIcon={<span className={styles.arrow}>▼</span>}
                size='large'
                options={[
                  { value: 'head', label: 'Đầu' },
                  { value: 'chest', label: 'Ngực' },
                  { value: 'stomach', label: 'Bung' },
                  { value: 'back', label: 'Lưng' }
                ]}
              />
            </Form.Item>
            <Form.Item name='painDescription' rules={[{ required: true }]}>
              <Select
                className={styles.select}
                placeholder={formatMessage({ id: 'select_pain_description', defaultMessage: 'Mô tả chi tiết' })}
                size='large'
                options={[
                  { value: 'mild', label: 'Đau nhẹ' },
                  { value: 'moderate', label: 'Đau vừa' },
                  { value: 'severe', label: 'Đau nhiều' }
                ]}
              />
            </Form.Item>
            <Form.Item>
              <Button htmlType='submit' variant='filled' size='large' className={styles.searchButton}>
                {formatMessage({ id: 'search_doctor_button', defaultMessage: 'Tìm Bác sĩ' })}
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </section>
  );
}
