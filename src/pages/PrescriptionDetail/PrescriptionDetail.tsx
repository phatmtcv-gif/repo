import { Button, Card, Form, InputNumber, Layout, Modal, Steps, Table, Tooltip, message } from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import AppLogo from '@/components/AppLogo/AppLogo';

import { ArrowLeftOutlined } from '@ant-design/icons';

import styles from './PrescriptionDetail.module.scss';
import mockData from './prescription.mock.json';
import type { DrugItem, Prescription } from './types';

const { Content } = Layout;

// Subcomponent: HeaderBar
interface HeaderBarProps {
  code: string;
  status: 'pending' | 'completed' | 'processing' | 'cancelled';
}
const items = [
  {
    title: 'Tiếp nhận'
  },
  {
    title: 'Chuẩn bị đơn thuốc'
  },
  {
    title: 'Hoàn thành đơn thuốc'
  }
];

function HeaderBar({ code, status }: HeaderBarProps) {
  const navigate = useNavigate();

  return (
    <div className={styles.headerCard}>
      <div className={styles.headerLeft}>
        <Button
          type='text'
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/management?selected_key=drug_management')}
          className={styles.backBtn}
          aria-label='Quay lại'
        />
        <h1 className={styles.title}>Đơn thuốc {code}</h1>
        <Button type='primary' size='small' className={styles.receiveBtn}>
          {status === 'pending'
            ? 'Tiếp nhận'
            : status === 'completed'
              ? 'Hoàn thành'
              : status === 'processing'
                ? 'Đang xử lý'
                : 'Hủy bỏ'}
        </Button>
      </div>
    </div>
  );
}

// Subcomponent: PriceModal
interface PriceModalProps {
  open: boolean;
  itemName: string;
  qty: number;
  unit: string;
  onOk: (price: number) => void;
  onCancel: () => void;
}

function PriceModal({ open, itemName, qty, unit, onOk, onCancel }: PriceModalProps) {
  const [form] = Form.useForm<{ price: number }>();

  const handleOk = () => {
    form.validateFields().then((values) => {
      if (values.price >= 0) {
        onOk(values.price);
        form.resetFields();
      }
    });
  };

  return (
    <Modal
      title={`Nhập giá tiền - ${itemName}`}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText='Xác nhận'
      cancelText='Hủy'
      className={styles.priceModal}
    >
      <Form form={form} layout='vertical'>
        <Form.Item label={`Số lượng: ${qty} ${unit}`} className={styles.formLabel}>
          <span className={styles.infoText}>
            {qty} {unit}
          </span>
        </Form.Item>
        <Form.Item
          label='Đơn giá (VNĐ)'
          name='price'
          rules={[
            { required: true, message: 'Vui lòng nhập đơn giá' },
            { type: 'number', min: 0, message: 'Đơn giá phải >= 0' }
          ]}
        >
          <InputNumber
            className={styles.inputNumber}
            placeholder='Nhập đơn giá'
            min={0}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => Number(value?.replace(/\$\s?|(,*)/g, '') || '0') as any}
          />
        </Form.Item>
        <Form.Item shouldUpdate={(prev, curr) => prev.price !== curr.price}>
          {({ getFieldValue }) => {
            const price = getFieldValue('price');
            const total = price ? price * qty : 0;
            return (
              <div className={styles.previewTotal}>
                <span className={styles.previewLabel}>Thành tiền:</span>
                <span className={styles.previewValue}>{total.toLocaleString('vi-VN')} VNĐ</span>
              </div>
            );
          }}
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default function PrescriptionDetailContent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<Prescription>(mockData as Prescription);
  const [priceModalOpen, setPriceModalOpen] = useState(false);
  const [currentPriceItem, setCurrentPriceItem] = useState<DrugItem | null>(null);

  const total = useMemo(
    () => data.items.reduce((sum, item) => sum + (item.price ? item.price * item.qty : 0), 0),
    [data]
  );

  const hasIncompletePrices = useMemo(() => data.items.some((item) => item.price === null), [data]);

  const handlePriceClick = (item: DrugItem) => {
    setCurrentPriceItem(item);
    setPriceModalOpen(true);
  };

  const handlePriceOk = (price: number) => {
    if (currentPriceItem) {
      setData((prev) => ({
        ...prev,
        items: prev.items.map((item) => (item.id === currentPriceItem.id ? { ...item, price } : item))
      }));
      setPriceModalOpen(false);
      setCurrentPriceItem(null);
      message.success('Đã cập nhật giá tiền');
    }
  };

  const handlePriceCancel = () => {
    setPriceModalOpen(false);
    setCurrentPriceItem(null);
  };

  const handleCancelPrescription = () => {
    Modal.confirm({
      title: 'Xác nhận hủy đơn thuốc',
      content: 'Bạn có chắc chắn muốn hủy đơn thuốc này không?',
      okText: 'Xác nhận',
      cancelText: 'Hủy',
      okType: 'danger',
      onOk: () => {
        message.info('Đã hủy đơn');
        navigate('/management?selected_key=drug_management');
      }
    });
  };

  const handleReceivePrescription = () => {
    if (hasIncompletePrices) {
      Modal.confirm({
        title: 'Chưa nhập đủ giá',
        content: 'Vẫn còn một số thuốc chưa được nhập giá. Bạn có muốn tiếp tục không?',
        okText: 'Tiếp tục',
        cancelText: 'Quay lại',
        onOk: () => {
          message.success('Đã nhận đơn thuốc');
        }
      });
    } else {
      message.success('Đã nhận đơn thuốc');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year}, ${hours}:${minutes}`;
  };

  const columns = [
    {
      title: 'Tên thuốc',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (text: string, record: DrugItem) => (
        <div>
          <div>{text}</div>
          <div className={styles.mobileUnit}>{record.unit}</div>
        </div>
      )
    },
    {
      title: 'Số lượng',
      dataIndex: 'qty',
      key: 'qty',
      width: 100,
      align: 'center' as const,
      className: styles.desktopOnly
    },
    {
      title: 'Đơn vị',
      dataIndex: 'unit',
      key: 'unit',
      width: 100,
      align: 'center' as const,
      className: styles.desktopOnly
    },
    {
      title: 'Cách dùng',
      dataIndex: 'usage',
      key: 'usage',
      width: 300,
      render: (text: string) => {
        const shouldTruncate = text.length > 40;
        const content = <div className={styles.lineClamp1}>{text}</div>;
        return shouldTruncate ? (
          <Tooltip title={text} placement='topLeft'>
            {content}
          </Tooltip>
        ) : (
          content
        );
      }
    },
    {
      title: 'Thành tiền (VNĐ)',
      key: 'price',
      width: 200,
      align: 'right' as const,
      render: (_: unknown, record: DrugItem) => {
        if (record.price === null) {
          return (
            <Button type='default' size='small' onClick={() => handlePriceClick(record)}>
              Nhập giá tiền
            </Button>
          );
        }
        const amount = record.price * record.qty;
        return <span className={styles.priceValue}>{amount.toLocaleString('vi-VN')}</span>;
      }
    }
  ];

  return (
    <Content className={styles.page}>
      <HeaderBar code={data.code} status={data.status} />

      <div className={styles.stepsWrap}>
        <Steps size='small' current={0} labelPlacement='vertical' items={items} />
      </div>

      <Card className={styles.mainCard}>
        {/* Header: Logo và Buttons ngang nhau */}
        <div className={styles.cardHeader}>
          <div className={styles.logoWrapper}>
            <AppLogo />
          </div>
          <div className={styles.headerActions}>
            <Button
              type='default'
              danger
              ghost
              onClick={handleCancelPrescription}
              className={styles.cancelButton}
              aria-label='Hủy đơn thuốc'
            >
              Hủy đơn
            </Button>
            <Button
              type='primary'
              onClick={handleReceivePrescription}
              className={styles.receiveButton}
              aria-label='Nhận đơn thuốc'
            >
              Nhận đơn thuốc
            </Button>
          </div>
        </div>

        {/* Thông tin bệnh nhân và Bác sĩ - 2 cột, không có gap */}
        <div className={styles.infoGrid}>
          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Thông tin bệnh nhân</h3>
            <div className={styles.infoContent}>
              <div className={styles.infoRow}>
                <span className={styles.label}>Tên:</span>
                <span className={styles.value}>{data.patient.name}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Giới tính:</span>
                <span className={styles.value}>{data.patient.gender}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Số điện thoại:</span>
                <span className={styles.value}>{data.patient.phone}</span>
              </div>
            </div>
          </div>

          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Bác sĩ kê đơn</h3>
            <div className={styles.infoContent}>
              <div className={styles.infoRow}>
                <span className={styles.label}>Tên:</span>
                <span className={styles.value}>{data.doctor.name}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Chuyên khoa:</span>
                <span className={styles.value}>{data.doctor.department}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Ngày kê đơn:</span>
                <span className={styles.value}>{formatDate(data.doctor.date)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chẩn đoán bệnh án */}
        <div className={styles.diagnosisSection}>
          <h3 className={styles.sectionTitle}>Chẩn đoán bệnh án</h3>
          <div className={styles.diagnosisText}>{data.diagnosis}</div>
        </div>
      </Card>

      <Card className={styles.tableCard}>
        <h3 className={styles.cardTitle}>Danh sách thuốc</h3>
        <Table
          columns={columns}
          dataSource={data.items}
          rowKey='id'
          pagination={false}
          scroll={{ x: 960 }}
          className={styles.table}
        />
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Tổng:</span>
          <span className={styles.sum}>{total > 0 ? `${total.toLocaleString('vi-VN')} VNĐ` : '--'}</span>
        </div>
      </Card>

      <PriceModal
        open={priceModalOpen}
        itemName={currentPriceItem?.name || ''}
        qty={currentPriceItem?.qty || 0}
        unit={currentPriceItem?.unit || ''}
        onOk={handlePriceOk}
        onCancel={handlePriceCancel}
      />
    </Content>
  );
}
