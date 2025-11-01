import dayjs from 'dayjs';

import { Form, Input, Radio, Switch, TimePicker } from 'antd';
import { useForm } from 'antd/es/form/Form';

import { IconPlus, IconTrash02 } from '@/assets/Icons';
import { useMeAtom } from '@/atoms';
import { Modal } from '@/components/ui';
import { useGetDoctorSchedule } from '@/hooks';

import styles from './appointment-modal.module.scss';

interface AppointmentModalProps {
  open: boolean;
  onClose: () => void;
}

const DAYS = [
  { day: 'monday', label: 'Thứ 2' },
  { day: 'tuesday', label: 'Thứ 3' },
  { day: 'wednesday', label: 'Thứ 4' },
  { day: 'thursday', label: 'Thứ 5' },
  { day: 'friday', label: 'Thứ 6' },
  { day: 'saturday', label: 'Thứ 7' },
  { day: 'sunday', label: 'Chủ nhật' }
];

export default function AppointmentModal({ open, onClose }: AppointmentModalProps) {
  const [form] = useForm();
  const { meInfo } = useMeAtom();

  const initialValues = {
    appointmentType: 'both',
    consultationFee: '500.000',
    clinicAddress: '22 Lý Thái Tổ, P.16, Q.10, TP.HCM',
    schedules: DAYS.map((d) => ({
      day: d.day,
      label: d.label,
      enabled: true,
      timeSlots: [{ startTime: dayjs('09:00', 'HH:mm'), endTime: dayjs('10:00', 'HH:mm') }]
    }))
  };

  const { data } = useGetDoctorSchedule({ doctorId: meInfo?.id || 0 });

  console.log('data', data);

  const handleCreate = () => {
    form.validateFields().then((values) => {
      const formatted = {
        ...values,
        schedules: values.schedules.map((s) => ({
          ...s,
          timeSlots: s.timeSlots.map((t) => ({
            startTime: t.startTime?.format('HH:mm'),
            endTime: t.endTime?.format('HH:mm')
          }))
        }))
      };
      console.log('Form Values:', formatted);
      onClose();
    });
    form.resetFields();
  };

  return (
    <Modal
      title='Tạo lịch hẹn'
      open={open}
      onCancel={onClose}
      width={700}
      className={styles.appointmentModal}
      okText='Tạo lịch hẹn'
      cancelText='Huỷ'
      onOk={handleCreate}
    >
      <Form form={form} layout='vertical' initialValues={initialValues} className={styles.appointmentModalContent}>
        <Form.Item name='appointmentType' className={styles.section}>
          <Radio.Group className={styles.radioGroup}>
            <Radio value='both' className={styles.radioOption}>
              Cả hai
            </Radio>
            <Radio value='online' className={styles.radioOption}>
              Khám Online
            </Radio>
            <Radio value='clinic' className={styles.radioOption}>
              Khám tại phòng khám
            </Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item
          name='consultationFee'
          className={styles.section}
          label={
            <div className={styles.sectionLabelWrapper}>
              <span className={styles.sectionLabel}>Phí khám tham khảo</span> (VNĐ)
            </div>
          }
        >
          <Input placeholder='VD: 500.000' className={styles.inputField} />
        </Form.Item>

        <Form.Item name='clinicAddress' className={styles.section} label='Địa chỉ phòng khám'>
          <Input placeholder='VD: 22 Lý Thái Tổ, P.16, Q.10, TP.HCM' className={styles.inputField} />
        </Form.Item>

        <Form.List name='schedules'>
          {(fields) => (
            <div className={styles.scheduleSection}>
              {fields.map((field, scheduleIndex) => (
                <div key={field.key} className={styles.daySchedule}>
                  <div className={styles.dayHeader}>
                    <Form.Item name={[field.name, 'enabled']} valuePropName='checked'>
                      <Switch className={styles.dayToggle} />
                    </Form.Item>
                    <div className={styles.dayLabel}>{DAYS[scheduleIndex].label}</div>
                  </div>

                  <Form.Item shouldUpdate={(prev, cur) => prev !== cur}>
                    {() => (
                      <Form.List name={[field.name, 'timeSlots']}>
                        {(slotFields, { add, remove }) => (
                          <div className={styles.timeSlots}>
                            <div className={styles.timeSlotsContainer}>
                              {slotFields.map((slot) => (
                                <div key={slot.key} className={styles.timeSlotRow}>
                                  <Form.Item
                                    name={[slot.name, 'startTime']}
                                    rules={[{ required: true, message: 'Chọn giờ bắt đầu' }]}
                                  >
                                    <TimePicker
                                      suffixIcon={null}
                                      format='HH:mm'
                                      minuteStep={15}
                                      className={styles.timePicker}
                                    />
                                  </Form.Item>
                                  <span className={styles.timeSeparator}>—</span>
                                  <Form.Item
                                    name={[slot.name, 'endTime']}
                                    rules={[{ required: true, message: 'Chọn giờ kết thúc' }]}
                                  >
                                    <TimePicker
                                      suffixIcon={null}
                                      format='HH:mm'
                                      minuteStep={15}
                                      className={styles.timePicker}
                                    />
                                  </Form.Item>

                                  {slotFields.length > 1 && (
                                    <button
                                      type='button'
                                      className={styles.removeSlotBtn}
                                      onClick={() => remove(slot.name)}
                                    >
                                      <IconTrash02 />
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>

                            <button
                              type='button'
                              className={styles.addSlotBtn}
                              onClick={() => {
                                if (slotFields.length >= 6) return;
                                add({
                                  startTime: dayjs('09:00', 'HH:mm'),
                                  endTime: dayjs('10:00', 'HH:mm')
                                });
                              }}
                            >
                              <IconPlus type='secondary' />
                            </button>
                          </div>
                        )}
                      </Form.List>
                    )}
                  </Form.Item>
                </div>
              ))}
            </div>
          )}
        </Form.List>
      </Form>
    </Modal>
  );
}
