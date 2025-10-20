import dayjs, { Dayjs } from 'dayjs';

import { Form, Radio } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import { useNavigate } from 'react-router-dom';

import { Button, Calendar, Modal } from '@/components/ui';
import { ROUTES } from '@/utils';

import styles from './MakeAppointmentModal.module.scss';

type MakeAppointmentModalProps = {
  open: boolean;
  onClose: () => void;
};

type AppointmentFormValues = {
  appointmentType: 'online' | 'in-person';
  selectedDate: Dayjs;
  selectedTimeSlot: string;
  doctorNote: string;
};

const MakeAppointmentModal = (props: MakeAppointmentModalProps) => {
  const { open, onClose } = props;
  const navigate = useNavigate();
  const [form] = Form.useForm<AppointmentFormValues>();
  const timeSlots = ['12:00 - 13:00', '15:00 - 16:00', '17:00 - 18:00'];

  const initialValues = {
    appointmentType: 'online',
    selectedDate: dayjs().add(2, 'day'),
    selectedTimeSlot: '',
    doctorNote: ''
  };

  const handleConfirmBooking = () => {
    form
      .validateFields()
      .then((values) => {
        console.log('[v0] Booking confirmed:', {
          ...values,
          selectedDate: values.selectedDate?.format('YYYY-MM-DD')
        });
        navigate(ROUTES.SUCCESS_BOOKING);
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
      });
  };

  // const appointmentType = Form.useWatch('appointmentType', form);
  // const selectedDate = Form.useWatch('selectedDate', form);
  const selectedTimeSlot = Form.useWatch('selectedTimeSlot', form);

  return (
    <Modal
      open={open}
      okText='Xác nhận đặt lịch'
      onOk={handleConfirmBooking}
      cancelText='Hủy'
      onCancel={onClose}
      width={700}
      className={styles.appointmentModal}
      title='Đặt lịch khám'
    >
      <Form form={form} className={styles.modalContent} initialValues={initialValues}>
        <Form.Item
          name='appointmentType'
          className={styles.appointmentTypeSection}
          rules={[{ required: true, message: 'Vui lòng chọn loại khám bệnh!' }]}
        >
          <Radio.Group className={styles.radioGroup}>
            <Radio value='online' className={styles.radioButton}>
              <div className={styles.radioContent}>
                <div className={styles.radioTitle}>Khám Online</div>
                <div className={styles.radioSubtitle}>(qua điện thoại / video)</div>
              </div>
            </Radio>
            <Radio value='in-person' className={styles.radioButton}>
              <div className={styles.radioContent}>
                <div className={styles.radioTitle}>Khám Tại Phòng Khám</div>
                <div className={styles.radioSubtitle}>(trực tiếp)</div>
              </div>
            </Radio>
          </Radio.Group>
        </Form.Item>

        <div className={styles.priceSection}>
          <span className={styles.priceLabel}>Giá khám</span>
          <span className={styles.priceValue}>500.000 đ/giờ</span>
        </div>

        <div className={styles.dateTimeSection}>
          <Form.Item
            name='selectedDate'
            className={styles.datePickerWrapper}
            rules={[{ required: true, message: 'Vui lòng chọn ngày khám!' }]}
          >
            <Calendar />
          </Form.Item>

          <Form.Item
            name='selectedTimeSlot'
            className={styles.timeSlotsWrapper}
            rules={[{ required: true, message: 'Vui lòng chọn khung giờ khám!' }]}
          >
            <div>
              <div className={styles.timeSlotsLabel}>Khung giờ khám bệnh</div>
              <div className={styles.timeSlots}>
                {timeSlots.map((slot) => (
                  <Button
                    variant='outlined'
                    block
                    key={slot}
                    className={`${styles.timeSlotButton} ${selectedTimeSlot === slot ? styles.selected : ''}`}
                    onClick={() => form.setFieldValue('selectedTimeSlot', slot)}
                  >
                    {slot}
                  </Button>
                ))}
              </div>
            </div>
          </Form.Item>
        </div>

        <Form.Item name='doctorNote' className={styles.noteSection}>
          <div>
            <label className={styles.label}>Lời nhắn cho bác sĩ</label>
            <TextArea
              placeholder='Ví dụ: Đau từ khi nào, có dùng thuốc gì chưa, có triệu chứng phát sinh gì không ...'
              autoSize={{ minRows: 3, maxRows: 5 }}
              className={styles.Textarea}
            />
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default MakeAppointmentModal;
