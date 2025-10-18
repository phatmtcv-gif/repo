import { Form } from 'antd';

import { Ellipse, IconBacSiOiTextLarge, IconDoctor } from '@/assets/Icons';
import { doctorHoldingStethoscopeImg } from '@/assets/images';
import { useGetRegisterModalAtom } from '@/atoms/registerModalAtom';
import { Button, Select } from '@/components/ui';

import styles from './Home.module.scss';
import RegisterModal from './component/RegisterModal';

interface FindDoctorValuesForm {
  painLocation: string;
  painDescription: string;
}

export default function Home() {
  const [form] = Form.useForm();

  const onFinish = async (values: FindDoctorValuesForm) => {
    console.log('Form values:', values);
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
          <h2 className={styles.heroSubtitle}>đúng thầy đúng bệnh</h2>
        </div>
        <div className={styles.Ellipse}>
          <Ellipse />
        </div>

        <div className={styles.searchCard}>
          <div className={styles.searchHeader}>
            <IconDoctor />
            <span className={styles.searchText}>Hãy cho chúng tôi biết bạn đang gặp vấn đề gì về sức khỏe?</span>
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
                placeholder='Tôi đau ở vùng này'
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
                placeholder='Mô tả chi tiết'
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
                Tìm Bác sĩ
              </Button>
            </Form.Item>
          </Form>
        </div>
        <RegisterModal open={isVisibleRegisterModal} onClose={closeRegisterModal} />
      </div>
    </section>
  );
}
