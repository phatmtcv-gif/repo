import { Input, Radio, Switch, TimePicker } from 'antd';
import { useState } from 'react';

import { Modal } from '@/components/ui';

import { MinusOutlined, PlusOutlined } from '@ant-design/icons';

import styles from './appointment-modal.module.scss';

interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
}

interface DaySchedule {
  day: string;
  label: string;
  enabled: boolean;
  timeSlots: TimeSlot[];
}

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
  const [appointmentType, setAppointmentType] = useState('both');
  const [consultationFee, setConsultationFee] = useState('500.000');
  const [clinicAddress, setClinicAddress] = useState('22 Lý Thái Tổ, P.16, Q.10, TP.HCM');
  const [schedules, setSchedules] = useState<DaySchedule[]>(
    DAYS.map((d) => ({
      day: d.day,
      label: d.label,
      enabled: true,
      timeSlots: [{ id: '1', startTime: '09:00', endTime: '10:00' }]
    }))
  );

  const handleScheduleToggle = (index: number) => {
    const newSchedules = [...schedules];
    newSchedules[index].enabled = !newSchedules[index].enabled;
    setSchedules(newSchedules);
  };

  const handleAddTimeSlot = (scheduleIndex: number) => {
    const newSchedules = [...schedules];
    const newId = String(Math.max(...newSchedules[scheduleIndex].timeSlots.map((s) => Number.parseInt(s.id))) + 1);
    newSchedules[scheduleIndex].timeSlots.push({
      id: newId,
      startTime: '09:00',
      endTime: '10:00'
    });
    setSchedules(newSchedules);
  };

  const handleRemoveTimeSlot = (scheduleIndex: number, slotIndex: number) => {
    const newSchedules = [...schedules];
    newSchedules[scheduleIndex].timeSlots.splice(slotIndex, 1);
    setSchedules(newSchedules);
  };

  const handleCreate = () => {
    console.log({
      appointmentType,
      consultationFee,
      clinicAddress,
      schedules
    });
    onClose();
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
      <div className={styles.appointmentModalContent}>
        <div className={styles.section}>
          <Radio.Group
            value={appointmentType}
            onChange={(e) => setAppointmentType(e.target.value)}
            className={styles.radioGroup}
          >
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
        </div>

        <div className={styles.section}>
          <div className={styles.sectionLabelWrapper}>
            <div className={styles.sectionLabel}>Phí Khám tham Khảo</div>
            <div>(VNĐ)</div>
          </div>
          <Input
            placeholder='VD: 500.000'
            value={consultationFee}
            onChange={(e) => setConsultationFee(e.target.value)}
            className={styles.inputField}
          />
        </div>

        <div className={styles.section}>
          <label className={styles.sectionLabel}>Địa chỉ phòng khám</label>
          <Input
            placeholder='VD: 22 Lý Thái Tổ, P.16, Q.10, TP.HCM'
            value={clinicAddress}
            onChange={(e) => setClinicAddress(e.target.value)}
            className={styles.inputField}
          />
        </div>

        <div className={styles.scheduleSection}>
          {schedules.map((schedule, scheduleIndex) => (
            <div key={schedule.day} className={styles.daySchedule}>
              <div className={styles.dayHeader}>
                <Switch
                  checked={schedule.enabled}
                  onChange={() => handleScheduleToggle(scheduleIndex)}
                  className={styles.dayToggle}
                />
                <span className={styles.dayLabel}>{schedule.label}</span>
              </div>

              <div className={styles.timeSlots}>
                <div className={styles.timeSlotsContainer}>
                  {schedule.timeSlots.map((slot, slotIndex) => (
                    <div key={slot.id} className={styles.timeSlotRow}>
                      <TimePicker suffixIcon={null} format={'HH:mm'} />
                      <span className={styles.timeSeparator}>—</span>
                      <TimePicker suffixIcon={null} format={'HH:mm'} />
                      {schedule.timeSlots.length > 1 && (
                        <button
                          className={styles.removeSlotBtn}
                          onClick={() => handleRemoveTimeSlot(scheduleIndex, slotIndex)}
                        >
                          <MinusOutlined />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button className={styles.addSlotBtn} onClick={() => handleAddTimeSlot(scheduleIndex)}>
                  <PlusOutlined />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}
