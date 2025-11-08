import { Form, Input, Popconfirm, Table } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { IconPlus, IconTrash02 } from '@/assets/Icons';
import { Button, Modal, Select } from '@/components/ui';
import { useDoctorCreatePrescription } from '@/hooks';
import { AppointmentResponse, PrescriptionParams } from '@/types/book-appointment';
import { ROUTES } from '@/utils';

import { SearchOutlined } from '@ant-design/icons';

import styles from './ModalCreatePrescription.module.scss';

interface Medicine {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  usage: string;
}

interface PrescriptionModalProps {
  open: boolean;
  onClose: () => void;
}

const mockPatients: AppointmentResponse[] = [
  {
    id: 201,
    doctor_id: 2013,
    clinic_id: 2,
    patient_name: 'Dang Ngoc Quang',
    phone: '0377509254',
    patient_id: 1003,
    patient_avatar: 'https://cdn2.fptshop.com.vn/unsafe/800x0/avatar_anime_nam_cute_1_921cee29b0.jpg',
    appointment_type: 'online',
    booking_day: '12-11-2025',
    start_time: 540,
    end_time: 600,
    notes: '',
    price: 400000,
    status: 'new',
    reason_reject: '',
    link_online: 'https://meet.google.com/dqi-ezen-kqe',
    specialty_id: 1,
    specialty_name: 'Nội Tim mạch - Tổng quát',
    specialty_sub_id: 1,
    specialty_sub_name: 'Đau thắt ngực',
    initial_description:
      'Cảm giác bó chặt, đè nặng hoặc bỏng rát ở giữa ngực; có thể lan ra tay, vai, cổ hoặc hàm và thường nặng hơn khi gắng sức.',
    created_at: '2025-11-07T10:22:04Z',
    updated_at: '2025-11-07T10:22:04Z'
  },
  {
    id: 200,
    doctor_id: 2013,
    clinic_id: 2,
    patient_name: 'Dang Ngoc Quang',
    phone: '0377509254',
    patient_id: 1003,
    patient_avatar: 'https://cdn2.fptshop.com.vn/unsafe/800x0/avatar_anime_nam_cute_1_921cee29b0.jpg',
    appointment_type: 'online',
    booking_day: '11-11-2025',
    start_time: 540,
    end_time: 600,
    notes: '',
    price: 400000,
    status: 'new',
    reason_reject: '',
    link_online: 'https://meet.google.com/hio-eaeu-tyx',
    specialty_id: 1,
    specialty_name: 'Nội Tim mạch - Tổng quát',
    specialty_sub_id: 1,
    specialty_sub_name: 'Đau thắt ngực',
    initial_description:
      'Cảm giác bó chặt, đè nặng hoặc bỏng rát ở giữa ngực; có thể lan ra tay, vai, cổ hoặc hàm và thường nặng hơn khi gắng sức.',
    created_at: '2025-11-07T10:21:15Z',
    updated_at: '2025-11-07T10:21:16Z'
  },
  {
    id: 199,
    doctor_id: 2013,
    clinic_id: 2,
    patient_name: 'Dang Ngoc Quang',
    phone: '0377509254',
    patient_id: 1003,
    patient_avatar: 'https://cdn2.fptshop.com.vn/unsafe/800x0/avatar_anime_nam_cute_1_921cee29b0.jpg',
    appointment_type: 'online',
    booking_day: '08-11-2025',
    start_time: 540,
    end_time: 600,
    notes: '',
    price: 400000,
    status: 'new',
    reason_reject: '',
    link_online: 'https://meet.google.com/yrd-cjzz-qya',
    specialty_id: 1,
    specialty_name: 'Nội Tim mạch - Tổng quát',
    specialty_sub_id: 1,
    specialty_sub_name: 'Đau thắt ngực',
    initial_description:
      'Cảm giác bó chặt, đè nặng hoặc bỏng rát ở giữa ngực; có thể lan ra tay, vai, cổ hoặc hàm và thường nặng hơn khi gắng sức.',
    created_at: '2025-11-07T10:20:48Z',
    updated_at: '2025-11-07T10:20:48Z'
  },
  {
    id: 198,
    doctor_id: 2013,
    clinic_id: 2,
    patient_name: 'Dang Ngoc Quang',
    phone: '0377509254',
    patient_id: 1003,
    patient_avatar: 'https://cdn2.fptshop.com.vn/unsafe/800x0/avatar_anime_nam_cute_1_921cee29b0.jpg',
    appointment_type: 'online',
    booking_day: '09-11-2025',
    start_time: 540,
    end_time: 600,
    notes: '',
    price: 400000,
    status: 'new',
    reason_reject: '',
    link_online: 'https://meet.google.com/ysp-hcjq-fkh',
    specialty_id: 1,
    specialty_name: 'Nội Tim mạch - Tổng quát',
    specialty_sub_id: 2,
    specialty_sub_name: 'Tim đập nhanh kèm khó thở',
    initial_description: 'Cảm giác tim đập dồn dập hoặc bỏ lỡ nhịp đi kèm thở hụt hơi, như không lấy đủ không khí.',
    created_at: '2025-11-07T10:18:11Z',
    updated_at: '2025-11-07T10:18:12Z'
  }
];

interface PatientOption {
  value: string;
  label: string;
  patient: AppointmentResponse;
}

export default function ModalCreatePrescription({ open, onClose }: PrescriptionModalProps) {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [selectedPatient, setSelectedPatient] = useState<AppointmentResponse | null>(null);
  const [patientSearch, setPatientSearch] = useState('');
  const [medicines, setMedicines] = useState<Medicine[]>([
    {
      id: '1',
      name: 'Paracetamol 500mg',
      quantity: 20,
      unit: 'Viên',
      usage: 'Uống 1 viên 1 lần, 2 lần 1 ngày'
    }
  ]);

  console.log('setSelectedPatient', selectedPatient);

  const handleAddMedicine = () => {
    const newMedicine: Medicine = {
      id: Date.now().toString(),
      name: '',
      quantity: 0,
      unit: '',
      usage: ''
    };
    setMedicines([...medicines, newMedicine]);
  };

  const handleDeleteMedicine = (id: string) => {
    setMedicines(medicines.filter((med) => med.id !== id));
  };

  const handleMedicineChange = (id: string, field: keyof Medicine, value: string | number) => {
    setMedicines(medicines.map((med) => (med.id === id ? { ...med, [field]: value } : med)));
  };

  const columns = [
    {
      title: 'Tên thuốc',
      dataIndex: 'name',
      key: 'name',
      render: (_, record: Medicine) => (
        <Input
          className={styles.medicineInput}
          value={record.name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleMedicineChange(record.id, 'name', e.target.value)}
          placeholder='Nhập tên thuốc'
        />
      )
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      width: '100px',
      render: (_, record: Medicine) => (
        <Input
          className={styles.medicineInput}
          type='number'
          value={record.quantity}
          onChange={(e) => handleMedicineChange(record.id, 'quantity', Number(e.target.value))}
          placeholder='VD: 4'
        />
      )
    },
    {
      title: 'Đơn vị',
      dataIndex: 'unit',
      key: 'unit',
      width: '100px',
      render: (_, record: Medicine) => (
        <Select
          className={styles.medicineSelect}
          value={record.unit}
          onChange={(value) => handleMedicineChange(record.id, 'unit', value)}
          placeholder='VD: Viên'
          options={[
            { label: 'Viên', value: 'Viên' },
            { label: 'Chai', value: 'Chai' },
            { label: 'Hộp', value: 'Hộp' },
            { label: 'Gói', value: 'Gói' }
          ]}
        />
      )
    },
    {
      title: 'Cách dùng',
      dataIndex: 'usage',
      key: 'usage',
      render: (_, record: Medicine) => (
        <Input
          className={styles.medicineInput}
          value={record.usage}
          onChange={(e) => handleMedicineChange(record.id, 'usage', e.target.value)}
          placeholder='Nhập cách dùng'
        />
      )
    },
    {
      title: '',
      key: 'action',
      width: '50px',
      render: (_, record: Medicine) => (
        <Popconfirm
          title='Xóa thuốc'
          description='Bạn có chắc chắn muốn xóa thuốc này?'
          onConfirm={() => handleDeleteMedicine(record.id)}
          okText='Có'
          cancelText='Không'
        >
          <Button variant='outlined' icon={<IconTrash02 />} className={styles.deleteButton} />
        </Popconfirm>
      )
    }
  ];

  const { createPrescription, isLoading } = useDoctorCreatePrescription();

  const handleCreatePrescription = async () => {
    console.log(medicines);
    const formData = form.getFieldsValue();
    console.log(formData);
    console.log('selectedPatient', selectedPatient);
    const prescriptionParams: PrescriptionParams = {
      appointment_id: selectedPatient?.id || 0,
      diagnosis: formData.diagnosis || '',
      items: medicines.map((medicine) => ({
        drug_name: medicine.name,
        quantity: medicine.quantity,
        unit: medicine.unit,
        dosage: medicine.usage
      })),
      notes: formData.notes || ''
    };
    const response = await createPrescription(prescriptionParams);
    if (response.data?.id) {
      navigate(ROUTES.PHARMACY_SELECT);
      onClose();
    }
  };

  const filteredPatients = mockPatients.filter(
    (patient) =>
      patient.patient_name.toLowerCase().includes(patientSearch.toLowerCase()) ||
      patient?.phone?.includes(patientSearch)
  );

  const patientOptions: PatientOption[] = filteredPatients.map((patient) => ({
    value: patient.patient_id?.toString() || '',
    label: patient.patient_name,
    patient: patient
  }));

  const renderPatientOption = (option: PatientOption) => {
    const value = option?.value;
    if (!value) return <span>{option?.label}</span>;
    const patientOption = patientOptions.find((p) => p.value === value);
    const patient = patientOption?.patient;
    if (!patient) return <span>{option?.label}</span>;
    return (
      <div className={styles.patientOption}>
        <div className={styles.patientOptionName}>{patient.patient_name}</div>
        <div className={styles.patientOptionMeta}>
          <span className={styles.patientPhoneBadge}>{patient.phone}</span>
          <span className={styles.patientAppointment}>{patient.booking_day}</span>
        </div>
      </div>
    );
  };

  const tagRender = (props: { label?: React.ReactNode; value: string | number; onClose?: () => void }) => {
    const { label, value, onClose } = props;
    const patient = mockPatients.find((p) => p.id === value);
    if (!patient) return <span>{label}</span>;
    return (
      <div className={styles.selectedPatient} onClick={(e) => e.stopPropagation()}>
        <span className={styles.selectedPatientName}>{patient.patient_name}</span>
        <span className={styles.selectedPatientPhoneBadge}>{patient.phone}</span>
        <span className={styles.selectedPatientAppointment}>{patient.booking_day}</span>
        {onClose && (
          <span className={styles.tagClose} onClick={onClose}>
            ×
          </span>
        )}
      </div>
    );
  };

  return (
    <Modal
      title='Tạo đơn thuốc'
      open={open}
      onCancel={onClose}
      width={800}
      footer={true}
      className={styles.ModalCreatePrescription}
      okText='Tạo đơn thuốc'
      onOk={handleCreatePrescription}
      cancelText='Huỷ'
      confirmLoading={isLoading}
    >
      <Form form={form} className={styles.form}>
        <div className={styles.headerSection}>
          <Form.Item label='Tên bệnh nhân' name='patientId' layout='horizontal' className={styles.formItem}>
            <Select
              mode='tags'
              className={styles.select}
              placeholder='Chọn bệnh nhân'
              showSearch
              searchValue={patientSearch}
              onSearch={setPatientSearch}
              value={selectedPatient ? [selectedPatient.id] : []}
              onChange={(values) => {
                const validValues = Array.isArray(values)
                  ? values.filter((v) => mockPatients.some((p) => p.patient_id?.toString() === v))
                  : [];
                const lastValue = validValues.length > 0 ? validValues[validValues.length - 1] : null;

                if (lastValue) {
                  const patient = mockPatients.find((p) => p.patient_id?.toString() === lastValue);
                  setSelectedPatient(patient || null);
                  form.setFieldsValue({ patientId: patient?.patient_id?.toString() || '' });
                } else {
                  setSelectedPatient(null);
                  form.setFieldsValue({ patientId: '' });
                }
              }}
              maxTagCount={1}
              options={patientOptions.map((p) => ({ value: p.value, label: p.label }))}
              optionRender={(option: unknown) => renderPatientOption(option as PatientOption)}
              tagRender={tagRender}
              popupRender={(menu) => (
                <>
                  <div className={styles.searchWrapper}>
                    <SearchOutlined className={styles.searchIcon} />
                    <Input
                      placeholder='Tìm kiếm bệnh nhân'
                      value={patientSearch}
                      onChange={(e) => setPatientSearch(e.target.value)}
                      className={styles.searchInput}
                      onClick={(e) => e.stopPropagation()}
                      onMouseDown={(e) => e.stopPropagation()}
                    />
                  </div>
                  {menu}
                </>
              )}
              notFoundContent={
                patientSearch ? (
                  <div className={styles.noResults}>Không tìm thấy bệnh nhân</div>
                ) : (
                  <div className={styles.noResults}>Chưa có bệnh nhân</div>
                )
              }
              filterOption={false}
            />
          </Form.Item>
        </div>

        <Form.Item name='diagnosis' label='Chẩn đoán bệnh án' layout='vertical' className={styles.diagnosisItem}>
          <Input.TextArea
            placeholder='Nhập chẩn đoán bệnh án'
            autoSize={{ minRows: 3, maxRows: 6 }}
            className={styles.textarea}
          />
        </Form.Item>

        <div className={styles.medicinesButtonGroup}>
          <Button
            variant='outlined'
            icon={<IconPlus type='primary' />}
            onClick={handleAddMedicine}
            className={styles.addButton}
          >
            Thêm thuốc
          </Button>
          <Button variant='outlined' icon={<IconPlus type='primary' />} className={styles.addButton}>
            Thêm ghi chú
          </Button>
        </div>

        <div className={styles.tableContainer}>
          <Table
            dataSource={medicines}
            columns={columns}
            rowKey='id'
            pagination={false}
            bordered
            className={styles.medicinesTable}
          />
        </div>
      </Form>
    </Modal>
  );
}
