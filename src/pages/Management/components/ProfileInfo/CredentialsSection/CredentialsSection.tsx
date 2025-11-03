import { Form, Input, InputNumber } from 'antd';
import { useEffect } from 'react';

import { useMeAtom } from '@/atoms';
import { useSpecialties } from '@/hooks';
import { ROLES } from '@/utils';

import styles from './CredentialsSection.module.scss';

export default function CredentialsSection() {
  const [form] = Form.useForm();

  const { meInfo } = useMeAtom();

  const { specialties } = useSpecialties();

  useEffect(() => {
    if (meInfo && meInfo.role === ROLES.DOCTOR) {
      form.setFieldsValue({
        specialization: specialties.find((s) => s.id === meInfo.specialty_id)?.name || '',
        yearsExperience: meInfo.years_of_exp,
        workplace: '',
        workplaceAddress: ''
      });
    }
  }, [meInfo, form]);

  return (
    <div className={styles.section}>
      <Form form={form} layout='vertical' className={styles.formContainer}>
        <h3 className={styles.title}>Kinh nghiệm & Chuyên khoa</h3>
        <div className={styles.row}>
          <Form.Item
            name='specialization'
            label='Chuyên khoa *'
            className={styles.formItem}
            rules={[{ required: true, message: 'Vui lòng chọn chuyên khoa' }]}
          >
            <Input placeholder='Ngoài tổng quát' size='large' />
          </Form.Item>

          <Form.Item
            name='yearsExperience'
            label='Năm kinh nghiệm *'
            className={styles.formItem}
            rules={[{ required: true, message: 'Vui lòng nhập năm kinh nghiệm' }]}
          >
            <InputNumber placeholder='10' size='large' min={0} style={{ width: '100%' }} />
          </Form.Item>
        </div>

        <Form.Item
          name='workplace'
          label='Nơi công tác *'
          rules={[{ required: true, message: 'Vui lòng nhập nơi công tác' }]}
        >
          <Input.TextArea placeholder='VD: Bệnh Viện Đại Học Y Dược TP.HCM' rows={3} />
        </Form.Item>

        <Form.Item name='workplaceAddress' label='Địa chỉ công tác *' rules={[{ required: true }]}>
          <Input.TextArea placeholder='Nhập địa chỉ nơi bạn công tác' rows={3} />
        </Form.Item>
      </Form>
    </div>
  );
}
