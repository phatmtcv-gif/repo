import dayjs from 'dayjs';

import { Form, Input, Radio, Switch, TimePicker } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect } from 'react';

import { IconPlus, IconTrash02 } from '@/assets/Icons';
import { useMeAtom } from '@/atoms';
import { Modal } from '@/components/ui';
import { messageSuccess, useGetDoctorSchedule, useUpdateDoctorSchedule } from '@/hooks';
import { ScheduleSetting } from '@/types/book-appointment';
import { AppointmentTypes } from '@/utils';

import styles from './appointment-modal.module.scss';

interface AppointmentModalProps {
  open: boolean;
  onClose: () => void;
}

const DAYS = [
  { day: 0, key: 'sunday', label: 'Chủ nhật' },
  { day: 1, key: 'monday', label: 'Thứ hai' },
  { day: 2, key: 'tuesday', label: 'Thứ ba' },
  { day: 3, key: 'wednesday', label: 'Thứ tư' },
  { day: 4, key: 'thursday', label: 'Thứ năm' },
  { day: 5, key: 'friday', label: 'Thứ sáu' },
  { day: 6, key: 'saturday', label: 'Thứ bảy' }
];

const transformApiToForm = (apiData: ScheduleSetting) => {
  return {
    appointmentType: apiData.appointment_type,
    consultationFee: apiData.price?.toLocaleString('vi-VN') || '',
    clinicAddress: apiData.address || '',
    schedules: DAYS.map((d) => {
      const enabled = apiData.days_of_week.includes(d.day);
      const slots = apiData.slots_by_day?.[d.key] || [];

      const timeSlots = slots.map((s) => ({
        startTime: dayjs(
          `${Math.floor(s.start_min / 60)
            .toString()
            .padStart(2, '0')}:${(s.start_min % 60).toString().padStart(2, '0')}`,
          'HH:mm'
        ),
        endTime: dayjs(
          `${Math.floor(s.end_min / 60)
            .toString()
            .padStart(2, '0')}:${(s.end_min % 60).toString().padStart(2, '0')}`,
          'HH:mm'
        )
      }));

      return {
        day: d.day,
        label: d.label,
        enabled,
        timeSlots
      };
    })
  };
};

const transformFormToApi = (values) => {
  const days_of_week: number[] = [];
  const slots_by_day: Record<string, []> = {};

  values.schedules.forEach((schedule) => {
    if (schedule.enabled) {
      days_of_week.push(schedule.day);

      const dayKey = DAYS.find((d) => d.day === schedule.day)?.key;
      if (!dayKey) return;

      slots_by_day[dayKey] = schedule.timeSlots.map((slot) => {
        const start = dayjs(slot.startTime);
        const end = dayjs(slot.endTime);

        const start_min = start.hour() * 60 + start.minute();
        const end_min = end.hour() * 60 + end.minute();

        return { start_min, end_min };
      });
    }
  });

  return {
    clinic_id: values.clinicId,
    doctor_id: values.doctorId,
    address: values.clinicAddress,
    appointment_type: values.appointmentType,
    price: Number(values.consultationFee.replace(/\./g, '')),
    days_of_week,
    slots_by_day
  };
};

export default function AppointmentModal({ open, onClose }: AppointmentModalProps) {
  const [form] = useForm();
  const { meInfo } = useMeAtom();

  const { data } = useGetDoctorSchedule({ doctorId: meInfo?.id || 0 });
  const { updateSchedule } = useUpdateDoctorSchedule();

  useEffect(() => {
    if (data?.data) {
      const formatted = transformApiToForm(data.data);
      form.setFieldsValue(formatted);
    }
  }, [data, form]);

  const handleCreate = () => {
    form.validateFields().then(async (values) => {
      const apiData = transformFormToApi(values);
      const res = await updateSchedule(apiData as unknown as ScheduleSetting);

      if (res.data) {
        messageSuccess(res.message);
        onClose();
      }
    });
  };

  return (
    <Modal
      title='Tạo lịch làm việc'
      open={open}
      onCancel={onClose}
      width={700}
      className={styles.appointmentModal}
      okText='Tạo lịch làm việc'
      cancelText='Huỷ'
      onOk={handleCreate}
    >
      <Form form={form} layout='vertical' className={styles.appointmentModalContent}>
        <Form.Item name='appointmentType' className={styles.section}>
          <Radio.Group className={styles.radioGroup}>
            <Radio value={AppointmentTypes.BOTH} className={styles.radioOption}>
              Cả hai
            </Radio>
            <Radio value={AppointmentTypes.ONLINE} className={styles.radioOption}>
              Khám Online
            </Radio>
            <Radio value={AppointmentTypes.ONSITE} className={styles.radioOption}>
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

        <Form.Item
          name='clinicAddress'
          className={styles.section}
          label='Địa chỉ phòng khám'
          rules={[{ required: true, message: 'Vui lòng nhập địa chỉ phòng khám' }]}
        >
          <Input placeholder='VD: 22 Lý Thái Tổ, P.16, Q.10, TP.HCM' className={styles.inputField} />
        </Form.Item>

        <Form.List name='schedules'>
          {(fields) => (
            <div className={styles.scheduleSection}>
              {fields.map((field, scheduleIndex) => (
                <div key={field.key} className={styles.daySchedule}>
                  <div className={styles.dayHeader}>
                    <Form.Item name={[field.name, 'enabled']} valuePropName='checked'>
                      <Switch
                        className={styles.dayToggle}
                        onChange={(checked) => {
                          if (checked) {
                            form.setFieldValue(
                              ['schedules', field.name, 'timeSlots'],
                              [
                                {
                                  startTime: dayjs('09:00', 'HH:mm'),
                                  endTime: dayjs('10:00', 'HH:mm')
                                }
                              ]
                            );
                          } else {
                            form.setFieldValue(['schedules', field.name, 'timeSlots'], []);
                          }
                        }}
                      />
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
                                      disabled={!form.getFieldValue(['schedules', scheduleIndex, 'enabled'])}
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
                                      disabled={!form.getFieldValue(['schedules', scheduleIndex, 'enabled'])}
                                    />
                                  </Form.Item>

                                  {slotFields.length > 1 && (
                                    <button
                                      type='button'
                                      className={styles.removeSlotBtn}
                                      onClick={() => remove(slot.name)}
                                      disabled={!form.getFieldValue(['schedules', scheduleIndex, 'enabled'])}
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
                              disabled={!form.getFieldValue(['schedules', scheduleIndex, 'enabled'])}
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
