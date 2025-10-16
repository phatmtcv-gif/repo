import dayjs, { Dayjs } from 'dayjs';

import { Button, DatePicker, Modal, Radio } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React, { useState } from 'react';

import styles from './MakeAppointmentModal.module.scss';

const MakeAppointmentModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointmentType, setAppointmentType] = useState<'online' | 'in-person'>('online');
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(dayjs().add(2, 'day'));
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [doctorNote, setDoctorNote] = useState<string>('');
  const timeSlots = ['12:00 - 13:00', '15:00 - 16:00', '17:00 - 18:00'];

  // const handleOpenModal = () => {
  //   setIsModalOpen(true);
  // };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleConfirmBooking = () => {
    console.log('[v0] Booking confirmed:', {
      appointmentType,
      selectedDate: selectedDate?.format('YYYY-MM-DD'),
      selectedTimeSlot,
      doctorNote
    });
    setIsModalOpen(false);
  };

  return (
    <Modal
      open={isModalOpen}
      onCancel={handleCloseModal}
      footer={null}
      width={700}
      className={styles.appointmentModal}
      title='Đặt lịch khám'
    >
      <div className={styles.modalContent}>
        {/* Appointment Type Selection */}
        <div className={styles.appointmentTypeSection}>
          <Radio.Group
            value={appointmentType}
            onChange={(e) => setAppointmentType(e.target.value)}
            className={styles.radioGroup}
          >
            <Radio.Button value='online' className={styles.radioButton}>
              <div className={styles.radioContent}>
                <div className={styles.radioTitle}>Khám Online</div>
                <div className={styles.radioSubtitle}>(qua điện thoại / video)</div>
              </div>
            </Radio.Button>
            <Radio.Button value='in-person' className={styles.radioButton}>
              <div className={styles.radioContent}>
                <div className={styles.radioTitle}>Khám Tại Phòng Khám</div>
                <div className={styles.radioSubtitle}>(trực tiếp)</div>
              </div>
            </Radio.Button>
          </Radio.Group>
        </div>

        {/* Price Display */}
        <div className={styles.priceSection}>
          <span className={styles.priceLabel}>Giá khám</span>
          <span className={styles.priceValue}>500.000 đ/giờ</span>
        </div>

        {/* Date and Time Selection */}
        <div className={styles.dateTimeSection}>
          <div className={styles.datePickerWrapper}>
            <DatePicker
              value={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              format='MMMM YYYY'
              picker='month'
              className={styles.monthPicker}
              suffixIcon={null}
              allowClear={false}
            />
            <DatePicker
              value={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              className={styles.datePicker}
              format='DD/MM/YYYY'
              allowClear={false}
            />
          </div>

          <div className={styles.timeSlotsWrapper}>
            <div className={styles.timeSlotsLabel}>Khung giờ khám bệnh</div>
            <div className={styles.timeSlots}>
              {timeSlots.map((slot) => (
                <Button
                  key={slot}
                  className={`${styles.timeSlotButton} ${selectedTimeSlot === slot ? styles.selected : ''}`}
                  onClick={() => setSelectedTimeSlot(slot)}
                >
                  {slot}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Doctor Note */}
        <div className={styles.noteSection}>
          <div className={styles.noteLabel}>Lời nhắn cho bác sĩ</div>
          <TextArea
            value={doctorNote}
            onChange={(e) => setDoctorNote(e.target.value)}
            placeholder='Ví dụ: Đau tư khi nào, có dùng thuốc gì chưa, có triệu chứng phát sinh gì không ...'
            rows={4}
            className={styles.noteTextarea}
          />
        </div>

        {/* Action Buttons */}
        <div className={styles.modalActions}>
          <Button size='large' onClick={handleCloseModal} className={styles.cancelButton}>
            Huỷ
          </Button>
          <Button type='primary' size='large' onClick={handleConfirmBooking} className={styles.confirmButton}>
            Xác nhận đặt lịch
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default MakeAppointmentModal;
