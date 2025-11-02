import { DatePicker, Form, Input, Radio } from 'antd';

import styles from './AccountInfoSection.module.scss';

export default function AccountInfoSection() {
  const [form] = Form.useForm();

  return (
    <div className={styles.section}>
      <h3 className={styles.title}>Thông tin cá nhân</h3>

      <Form form={form} layout='vertical' className={styles.formContainer}>
        <div className={styles.row}>
          <Form.Item
            name='fullName'
            label='Họ và tên *'
            className={styles.formItem}
            rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}
          >
            <Input placeholder='Nguyễn Thị Cẩm Tú' size='large' />
          </Form.Item>

          <Form.Item
            name='phone'
            label='Số điện thoại *'
            className={styles.formItem}
            rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
          >
            <Input placeholder='0389077288' size='large' />
          </Form.Item>
        </div>

        <div className={styles.row}>
          <Form.Item name='dateOfBirth' label='Năm sinh' className={styles.formItem}>
            <DatePicker placeholder='Nhập ngày sinh của bạn' size='large' style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name='email'
            label='Email'
            className={styles.formItem}
            rules={[{ type: 'email', message: 'Email không hợp lệ' }]}
          >
            <Input placeholder='Nhập email của bạn' size='large' />
          </Form.Item>
        </div>

        <Form.Item name='address' label='Địa chỉ' rules={[{ required: false }]}>
          <Input.TextArea placeholder='Nhập địa chỉ của bạn' rows={3} />
        </Form.Item>

        <Form.Item name='gender' label='Giới tính' className={styles.genderGroup}>
          <Radio.Group>
            <Radio value='male'>Nam</Radio>
            <Radio value='female'>Nữ</Radio>
          </Radio.Group>
        </Form.Item>
      </Form>
    </div>
  );
}
