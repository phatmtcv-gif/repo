import { Form, Input, Popconfirm, Table } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { IconPlus, IconTrash02 } from '@/assets/Icons';
import { Button, Modal, Select } from '@/components/ui';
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

interface Patient {
  id: string;
  name: string;
  phone: string;
  appointmentTime: string;
  appointmentDate: string;
}

interface PrescriptionModalProps {
  open: boolean;
  onClose: () => void;
}

const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Nguyễn Thanh Tâm',
    phone: '0389076122',
    appointmentTime: '09:00',
    appointmentDate: '22/12/2025'
  },
  {
    id: '2',
    name: 'Nguyễn Minh Tâm',
    phone: '0389076123',
    appointmentTime: '10:00',
    appointmentDate: '22/12/2025'
  },
  {
    id: '3',
    name: 'Cao Thanh Sang',
    phone: '0389076124',
    appointmentTime: '11:00',
    appointmentDate: '22/12/2025'
  },
  {
    id: '4',
    name: 'Trần Văn A',
    phone: '0389076125',
    appointmentTime: '14:00',
    appointmentDate: '22/12/2025'
  },
  {
    id: '5',
    name: 'Lê Thị B',
    phone: '0389076126',
    appointmentTime: '15:00',
    appointmentDate: '22/12/2025'
  },
  {
    id: '6',
    name: 'Phạm Văn C',
    phone: '0389076127',
    appointmentTime: '16:00',
    appointmentDate: '22/12/2025'
  },
  {
    id: '7',
    name: 'Hoàng Thị D',
    phone: '0389076128',
    appointmentTime: '17:00',
    appointmentDate: '22/12/2025'
  }
];

export default function ModalCreatePrescription({ open, onClose }: PrescriptionModalProps) {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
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

  const handleCreatePrescription = () => {
    console.log(medicines);
    const formData = form.getFieldsValue();
    console.log(formData);
    console.log('selectedPatient', selectedPatient);
    navigate(ROUTES.PHARMACY_SELECT);
    onClose();
  };

  const filteredPatients = mockPatients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(patientSearch.toLowerCase()) || patient.phone.includes(patientSearch)
  );

  interface PatientOption {
    value: string;
    label: string;
    patient: Patient;
  }

  const patientOptions: PatientOption[] = filteredPatients.map((patient) => ({
    value: patient.id,
    label: patient.name,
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
        <div className={styles.patientOptionName}>{patient.name}</div>
        <div className={styles.patientOptionMeta}>
          <span className={styles.patientPhoneBadge}>{patient.phone}</span>
          <span className={styles.patientAppointment}>
            {patient.appointmentTime} - {patient.appointmentDate}
          </span>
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
        <span className={styles.selectedPatientName}>{patient.name}</span>
        <span className={styles.selectedPatientPhoneBadge}>{patient.phone}</span>
        <span className={styles.selectedPatientAppointment}>
          {patient.appointmentTime} - {patient.appointmentDate}
        </span>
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
                  ? values.filter((v) => mockPatients.some((p) => p.id === v))
                  : [];
                const lastValue = validValues.length > 0 ? validValues[validValues.length - 1] : null;

                if (lastValue) {
                  const patient = mockPatients.find((p) => p.id === lastValue);
                  setSelectedPatient(patient || null);
                  form.setFieldsValue({ patientId: lastValue });
                } else {
                  setSelectedPatient(null);
                  form.setFieldsValue({ patientId: undefined });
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
