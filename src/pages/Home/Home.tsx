import { Form } from 'antd';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { Ellipse, IconBacSiOiTextLarge, IconDoctor } from '@/assets/Icons';
import { doctorHoldingStethoscopeImg } from '@/assets/images';
import { useGetRegisterModalAtom } from '@/atoms/registerModalAtom';
import { Button, Select } from '@/components/ui';
import useWindowResize from '@/hooks/utils/useWindowResize';
import { ROUTES } from '@/utils';

import styles from './Home.module.scss';
import RegisterModal from './component/RegisterModal';

interface FindDoctorValuesForm {
  painLocation: string;
  painDescription: string;
}

export default function Home() {
  const { width } = useWindowResize();
  const { formatMessage } = useIntl();
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (values: FindDoctorValuesForm) => {
    console.log('Form values:', values);
    navigate(ROUTES.SEARCH_RESULTS);
  };
  const { isVisibleRegisterModal, closeRegisterModal } = useGetRegisterModalAtom();
  console.log('isVisibleRegisterModal: ' + isVisibleRegisterModal);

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
                placeholder={formatMessage({ id: 'select_pain_description' })}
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
                {formatMessage({ id: 'search_doctor_button' })}
              </Button>
            </Form.Item>
          </Form>
        </div>
        <RegisterModal open={isVisibleRegisterModal} onClose={closeRegisterModal} />
      </div>
    </section>
  );
}
