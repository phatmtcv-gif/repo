import dayjs, { Dayjs } from 'dayjs';

import { Form } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useLocation, useNavigate } from 'react-router-dom';

import { HeartImg } from '@/assets/images';
import { useGetModalAtom } from '@/atoms';
import { Button, Calendar, Modal, Radio } from '@/components/ui';
import { useBookAppointment, useGetDoctorAvailableSlots } from '@/hooks';
import { ScheduleType, Slot } from '@/types/user';
import { AppointmentTypes, ROUTES, SuccessPageTypes } from '@/utils';

import styles from './MakeAppointmentModal.module.scss';

type MakeAppointmentModalProps = {
  open: boolean;
  onClose: () => void;
  doctorId: number;
  doctorName?: string;
  fee?: number;
  clinic_id?: number;
};

type AppointmentFormValues = {
  appointmentType: ScheduleType;
  selectedDate: Dayjs;
  selectedTimeSlot: string;
  patient_message: string;
};

const MakeAppointmentModal = (props: MakeAppointmentModalProps) => {
  const { formatNumber } = useIntl();
  const { open, onClose, doctorId, doctorName, fee, clinic_id } = props;
  const navigate = useNavigate();
  const location = useLocation();
  const [form] = Form.useForm<AppointmentFormValues>();
  const [timeSlots, setTimeSlots] = useState<Slot[]>([]);

  const { closeModal } = useGetModalAtom();

  // Get specialty info from URL query params if available
  const queryParams = new URLSearchParams(location.search);
  const specialtyIdParam = queryParams.get('dept');
  const specialtySubIdParam = queryParams.get('symptom');
  const specialtyId = specialtyIdParam ? Number(specialtyIdParam) : undefined;
  const specialtySubId = specialtySubIdParam ? Number(specialtySubIdParam) : undefined;

  const selectedDate = Form.useWatch('selectedDate', form);
  const selectedTimeSlot = Form.useWatch('selectedTimeSlot', form);
  const appointmentType = Form.useWatch('appointmentType', form);

  const initialValues = {
    appointmentType: AppointmentTypes.ONLINE,
    selectedDate: dayjs(),
    selectedTimeSlot: '',
    doctorNote: ''
  };

  const { data } = useGetDoctorAvailableSlots({
    doctorId: doctorId,
    date: selectedDate?.format('DD-MM-YYYY') || null //03-11-2025
  });

  const { bookAppointment, isLoading } = useBookAppointment();

  useEffect(() => {
    if (data?.data?.length) {
      setTimeSlots(data.data);
    } else {
      setTimeSlots([]);
    }
  }, [data?.data]);

  const handleConfirmBooking = () => {
    form
      .validateFields()
      .then(async (values) => {
        const res = await bookAppointment({
          doctor_id: doctorId,
          booking_day: values.selectedDate?.format('DD-MM-YYYY') || '',
          start_time: Number(selectedTimeSlot.split('-')[0]),
          end_time: Number(selectedTimeSlot.split('-')[1]),
          clinic_id: clinic_id || 0,
          notes: values.patient_message,
          appointment_type: values.appointmentType,
          fee: fee || 0,
          specialty_id: specialtyId,
          specialty_sub_id: specialtySubId
        });

        if (res.data?.id) {
          closeModal();
          navigate(ROUTES.SUCCESS_BOOKING, {
            state: {
              type: SuccessPageTypes.BOOKING,
              data: {
                time_range: `${handleRenderTime(res.data.start_time)} - ${handleRenderTime(res.data.end_time)}`,
                appointment_date: res.data.booking_day,
                doctorName
              }
            }
          });
        }
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
      });
  };

  const handleSelectedTimeSlot = (slot: string) => {
    form.setFieldValue('selectedTimeSlot', slot);
  };

  const handleRenderTime = (min: number) => {
    const hours = Math.floor(min / 60);
    const minutes = min % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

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
      confirmLoading={isLoading}
    >
      <Form form={form} className={styles.modalContent} initialValues={initialValues}>
        <Form.Item
          name='appointmentType'
          className={styles.appointmentTypeSection}
          rules={[{ required: true, message: 'Vui lòng chọn loại khám bệnh!' }]}
        >
          <Radio.Group className={styles.radioGroup}>
            <Radio
              value={AppointmentTypes.ONLINE}
              className={styles.radioButton}
              style={{ borderColor: appointmentType === AppointmentTypes.ONLINE ? '#007BFF' : '' }}
            >
              <div className={styles.radioContent}>
                <div className={styles.radioTitle}>Khám Online</div>
                <div className={styles.radioSubtitle}>(qua điện thoại / video)</div>
              </div>
            </Radio>
            <Radio
              value={AppointmentTypes.ONSITE}
              className={styles.radioButton}
              style={{ borderColor: appointmentType === AppointmentTypes.ONSITE ? '#007BFF' : '' }}
            >
              <div className={styles.radioContent}>
                <div className={styles.radioTitle}>Khám Tại Phòng Khám</div>
                <div className={styles.radioSubtitle}>(trực tiếp)</div>
              </div>
            </Radio>
          </Radio.Group>
        </Form.Item>

        <div className={styles.priceSection}>
          <span className={styles.priceLabel}>Phí khám bệnh(tham khảo)</span>
          <span className={styles.priceValue}>{formatNumber(fee || 0)} đ/lần</span>
        </div>

        <div className={styles.dateTimeSection}>
          <Form.Item
            name='selectedDate'
            className={styles.datePickerWrapper}
            rules={[{ required: true, message: 'Vui lòng chọn ngày khám!' }]}
          >
            <Calendar
              disabledDate={(current) => {
                return current && current < dayjs().startOf('day');
              }}
            />
          </Form.Item>

          <Form.Item
            name='selectedTimeSlot'
            className={styles.timeSlotsWrapper}
            rules={[{ required: true, message: 'Vui lòng chọn khung giờ khám!' }]}
          >
            <div>
              <div className={styles.timeSlotsLabel}>Khung giờ khám bệnh</div>
              <div className={styles.timeSlots}>
                {timeSlots.length > 0 ? (
                  timeSlots.map((slot) => (
                    <Button
                      disabled={!slot.is_available}
                      variant='outlined'
                      block
                      key={slot.start_min}
                      className={`${styles.timeSlotButton} ${selectedTimeSlot === `${slot.start_min}-${slot.end_min}` && slot.is_available ? styles.selected : ''} ${!slot.is_available ? styles.disabled : ''}`}
                      onClick={() => handleSelectedTimeSlot(`${slot.start_min}-${slot.end_min}`)}
                    >
                      {handleRenderTime(slot.start_min)} - {handleRenderTime(slot.end_min)}
                      {/* {!slot.is_available && <div className={styles.disabledText}>Có người đặt</div>} */}
                    </Button>
                  ))
                ) : (
                  <div className={styles.noTimeSlots}>
                    <div className={styles.noTimeSlotsIcon}>
                      <img src={HeartImg} alt='Heart' />
                    </div>
                    Hôm nay bác sĩ không có lịch khám.
                  </div>
                )}
              </div>
            </div>
          </Form.Item>
        </div>

        <Form.Item name='patient_message' className={styles.noteSection}>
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
