import { Form, Input, Popconfirm, Table } from 'antd';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button, Modal, Select } from '@/components/ui';
import { ROUTES } from '@/utils';

import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';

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

export default function ModalCreatePrescription({ open, onClose }: PrescriptionModalProps) {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [medicines, setMedicines] = useState<Medicine[]>([
    {
      id: '1',
      name: 'Paracetamol 500mg',
      quantity: 20,
      unit: 'Viên',
      usage: 'Uống 1 viên 1 lần, 2 lần 1 ngày'
    },
    {
      id: '2',
      name: 'Amoxicillin 500mg',
      quantity: 21,
      unit: 'Viên',
      usage: 'Uống 1 viên 1 lần, 2 lần 1 ngày'
    },
    {
      id: '3',
      name: 'Ibuprofen 400mg',
      quantity: 15,
      unit: 'Viên',
      usage: 'Uống 1 viên 1 lần, 2 lần 1 ngày'
    },
    {
      id: '4',
      name: 'Nước muối sinh lý 0.9%',
      quantity: 2,
      unit: 'Chai',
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
          <Button variant='outlined' icon={<DeleteOutlined />} className={styles.deleteButton} />
        </Popconfirm>
      )
    }
  ];

  const handleCreatePrescription = () => {
    navigate(ROUTES.PHARMACY_SELECT);
    onClose();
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
          <Form.Item label='Tên bệnh nhân' layout='horizontal' className={styles.formItem}>
            <Select
              className={styles.select}
              placeholder='Chọn bệnh nhân'
              options={[{ label: 'Nguyễn Thanh Tâm', value: 'nguyễn-thanh-tâm' }]}
            />
          </Form.Item>
        </div>

        <Form.Item label='Chuẩn đoán bệnh án' layout='vertical'>
          <Input.TextArea placeholder='Nhập chuẩn đoán bệnh án' rows={1} className={styles.textarea} />
        </Form.Item>

        <div className={styles.medicinesButtonGroup}>
          <Button variant='outlined' icon={<PlusOutlined />} onClick={handleAddMedicine} className={styles.addButton}>
            Thêm thuốc
          </Button>
          <Button variant='outlined' icon={<PlusOutlined />} className={styles.addButton}>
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
