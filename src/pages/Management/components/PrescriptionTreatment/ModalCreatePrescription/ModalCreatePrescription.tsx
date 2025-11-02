import { Button, Empty, Form, Input, Modal, Popconfirm, Select, Table } from 'antd';
import type React from 'react';
import { useState } from 'react';

import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';

import styles from './ModalCreatePrescription.module.scss';

interface Medicine {
  key?: string;
  name: string;
  quantity: number;
  unit: string;
  usage: string;
}

interface Patient {
  id: string;
  name: string;
  phone: string;
  time: string;
}

interface PrescriptionModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit?: (data: unknown) => void;
}

const mockPatients: Patient[] = [
  { id: '1', name: 'Nguyễn Thanh Tâm', phone: '0389076122', time: '09:00 - 22/12/2025' },
  { id: '2', name: 'Nguyễn Minh Tâm', phone: '0389076122', time: '17:00 - 22/12/2025' },
  { id: '3', name: 'Cao Thanh Sang', phone: '0389076122', time: '18:00 - 22/12/2025' },
  { id: '4', name: 'Cao Minh Trí', phone: '0389076122', time: '08:00 - 22/12/2025' },
  { id: '5', name: 'Hoàng Thiên Mẫu', phone: '0389076122', time: '17:00 - 22/12/2025' }
];

export const ModalCreatePrescription: React.FC<PrescriptionModalProps> = ({ visible, onClose, onSubmit }) => {
  const [form] = Form.useForm();
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const columns = [
    {
      title: 'Tên thuốc',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <span className={styles.medicineName}>{text}</span>
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100
    },
    {
      title: 'Đơn vị',
      dataIndex: 'unit',
      key: 'unit',
      width: 100
    },
    {
      title: 'Cách dùng',
      dataIndex: 'usage',
      key: 'usage',
      render: (text: string) => <span className={styles.usageText}>{text}</span>
    },
    {
      title: '',
      key: 'action',
      width: 50,
      render: (_: unknown, record: Medicine) => (
        <Popconfirm
          title='Xóa thuốc'
          description='Bạn chắc chắn muốn xóa thuốc này?'
          onConfirm={() => handleDeleteMedicine(record.key!)}
          okText='Xóa'
          cancelText='Hủy'
        >
          <Button type='text' danger size='small' icon={<DeleteOutlined />} className={styles.deleteBtn} />
        </Popconfirm>
      )
    }
  ];

  const handleAddMedicine = () => {
    const newMedicine: Medicine = {
      key: `${Date.now()}`,
      name: '',
      quantity: 0,
      unit: '',
      usage: ''
    };
    setMedicines([...medicines, newMedicine]);
  };

  const handleDeleteMedicine = (key: string) => {
    setMedicines(medicines.filter((m) => m.key !== key));
  };

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const data = {
        ...values,
        patient: selectedPatient,
        medicines
      };
      onSubmit?.(data);
      handleClose();
    });
  };

  const handleClose = () => {
    form.resetFields();
    setMedicines([]);
    setSelectedPatient(null);
    onClose();
  };

  return (
    <Modal
      title='Tạo đơn thuốc'
      open={visible}
      onCancel={handleClose}
      width={1000}
      className={styles.prescriptionModal}
      footer={[
        <Button key='cancel' onClick={handleClose} className={styles.cancelBtn}>
          Hủy
        </Button>,
        <Button key='submit' type='primary' onClick={handleSubmit} className={styles.submitBtn}>
          Tạo đơn thuốc
        </Button>
      ]}
    >
      <Form form={form} layout='vertical' className={styles.form}>
        {/* Patient Selection Section */}
        <div className={styles.patientSection}>
          <div className={styles.patientRow}>
            <Form.Item label='Tên bệnh nhân' required className={styles.patientField}>
              <Select
                placeholder='Chọn bệnh nhân'
                optionLabelProp='label'
                showSearch
                onChange={(value) => {
                  const patient = mockPatients.find((p) => p.id === value);
                  setSelectedPatient(patient || null);
                }}
                options={mockPatients.map((patient) => ({
                  label: (
                    <div className={styles.patientOption}>
                      <span>{patient.name}</span>
                    </div>
                  ),
                  value: patient.id
                }))}
              />
            </Form.Item>
            {selectedPatient && (
              <div className={styles.patientInfo}>
                <span className={styles.phone}>{selectedPatient.phone}</span>
                <span className={styles.time}>{selectedPatient.time}</span>
              </div>
            )}
          </div>
        </div>

        <Form.Item
          label='Chẩn đoán bệnh án'
          name='diagnosis'
          rules={[{ required: true, message: 'Vui lòng nhập chẩn đoán' }]}
        >
          <Input.TextArea placeholder='Nhập chẩn đoán bệnh án' rows={4} className={styles.diagnosisInput} />
        </Form.Item>

        <div className={styles.addButtonsRow}>
          <Button type='dashed' icon={<PlusOutlined />} onClick={handleAddMedicine} className={styles.addButton}>
            Thêm thuốc
          </Button>
          <Button type='dashed' icon={<PlusOutlined />} className={styles.addButton}>
            Thêm ghi chú
          </Button>
        </div>

        <div className={styles.medicinesSection}>
          <Table
            columns={columns}
            dataSource={medicines}
            pagination={false}
            locale={{ emptyText: <Empty description='Chưa thêm thuốc' /> }}
            className={styles.medicinesTable}
          />
        </div>
      </Form>
    </Modal>
  );
};
