import { Button, Spin, Table } from 'antd';
import { useMemo } from 'react';

import { IconBookmarkCheck, IconMedicalCross, IconPackage } from '@/assets/Icons';
import { Tag } from '@/components/ui';
import { usePrescription } from '@/hooks/services';
import { PrescriptionItem, PrescriptionStatus } from '@/types/prescription';
import { formatDateTime } from '@/utils/datetime';
import { getGenderVietnamese } from '@/utils/utils';

import styles from './PrescriptionDetailView.module.scss';

interface PrescriptionDetailViewProps {
  prescriptionId: number;
  onBack: () => void;
}

const getStatusTag = (status: PrescriptionStatus) => {
  switch (status) {
    case PrescriptionStatus.ASSIGNED:
      return { text: 'Tiếp nhận', color: 'blue' };
    case PrescriptionStatus.CONFIRMED:
      return { text: 'Đang chuẩn bị', color: 'orange' };
    case PrescriptionStatus.COMPLETED:
      return { text: 'Hoàn thành', color: 'green' };
    case PrescriptionStatus.CANCELLED:
      return { text: 'Đã hủy', color: 'red' };
    default:
      return { text: 'Tiếp nhận', color: 'blue' };
  }
};

const getStatus = (status?: string): PrescriptionStatus => {
  const normalized = (status || 'assigned').toLowerCase();
  switch (normalized) {
    case 'assigned':
      return PrescriptionStatus.ASSIGNED;
    case 'confirmed':
      return PrescriptionStatus.CONFIRMED;
    case 'cancelled':
      return PrescriptionStatus.CANCELLED;
    case 'completed':
      return PrescriptionStatus.COMPLETED;
    default:
      return PrescriptionStatus.ASSIGNED;
  }
};

const formatNumber = (num: number | null | undefined) => {
  if (num === null || num === undefined) return '0';
  return num.toLocaleString('vi-VN');
};

const PrescriptionDetailView = ({ prescriptionId, onBack }: PrescriptionDetailViewProps) => {
  const { prescription: data, isLoading } = usePrescription(prescriptionId);

  const status = getStatus(data?.status);
  const statusTag = getStatusTag(status);

  const currentStep = useMemo(() => {
    switch (status) {
      case PrescriptionStatus.ASSIGNED:
        return 0;
      case PrescriptionStatus.CONFIRMED:
        return 1;
      case PrescriptionStatus.COMPLETED:
        return 2;
      case PrescriptionStatus.CANCELLED:
        return 0;
      default:
        return 0;
    }
  }, [status]);

  const total = useMemo(
    () =>
      (data?.items || []).reduce(
        (sum, item) => sum + (item?.price && item?.quantity ? item.price * item.quantity : 0),
        0
      ),
    [data]
  );

  // Table columns
  const columns = [
    {
      title: 'Tên thuốc',
      dataIndex: 'drug_name',
      key: 'drug_name',
      width: '25%',
      render: (text: string) => <span>{text || '--'}</span>
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      width: '10%',
      align: 'center' as const,
      render: (quantity: number) => quantity || 0
    },
    {
      title: 'Đơn vị',
      dataIndex: 'unit',
      key: 'unit',
      width: '10%',
      align: 'center' as const,
      render: (unit: string) => unit || '--'
    },
    {
      title: 'Cách dùng',
      dataIndex: 'dosage',
      key: 'dosage',
      width: '35%',
      render: (dosage: string, record: PrescriptionItem) => (
        <div className={styles.dosageContainer}>
          <div>{dosage || '--'}</div>
          {record?.notes && record.notes.trim() !== '' && <div>{record.notes}</div>}
        </div>
      )
    },
    {
      title: 'Thành tiền',
      dataIndex: 'price',
      key: 'price',
      width: '20%',
      align: 'center' as const,
      render: (_: unknown, record: PrescriptionItem) => {
        const price = record?.price;
        const quantity = record?.quantity || 0;
        const subtotal = price && quantity ? price * quantity : 0;
        return <div className={styles.totalRowItem}>{formatNumber(subtotal)}</div>;
      }
    }
  ];

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingWrapper}>
          <Spin size='large' />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={styles.container}>
        <div className={styles.errorWrapper}>
          <p>Không tìm thấy thông tin đơn thuốc</p>
          <Button type='primary' onClick={onBack}>
            Quay lại
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Đơn thuốc của tôi</h1>
      </div>
      <div className={styles.stepsWrap}>
        <div className={styles.stepsCustom}>
          {[
            { key: 'assigned', label: 'Tiếp nhận', Icon: IconMedicalCross },
            { key: 'preparing', label: 'Chuẩn bị đơn thuốc', Icon: IconPackage },
            { key: 'completed', label: 'Hoàn thành', Icon: IconBookmarkCheck }
          ].map((step, index) => {
            const isActive = index === currentStep;
            const isNext = index === currentStep + 1;

            return (
              <div key={step.key} className={`${styles.stepItem} ${isActive ? styles.stepItemActive : ''}`}>
                <div className={`${styles.stepIconWrapper} ${isActive ? styles.stepIconWrapperActive : ''}`}>
                  <step.Icon />
                </div>
                <div
                  className={`${styles.stepLabel} ${isActive ? styles.stepLabelActive : ''} ${
                    isNext ? styles.stepLabelNext : ''
                  }`}
                >
                  {step.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.mainCard}>
        <div className={styles.codeRow}>
          <div className={styles.codeInfo}>
            <IconPackage color='#2331F2' />
            <span className={styles.codeText}>{data?.id ? `DT-${data.id}` : '--'}</span>
            <Tag style={{ color: '#004999', marginLeft: 8 }} color={'#007AFF1F'} className={styles.statusTag}>
              {statusTag.text}
            </Tag>
          </div>
        </div>

        <div className={styles.infoGrid}>
          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Thông tin bệnh nhân</h3>
            <div className={styles.infoContent}>
              <div className={styles.infoRow}>
                <span className={styles.label}>Tên</span>
                <p className={styles.value} style={{ fontWeight: 700, color: '#637381' }}>
                  {data?.patient?.full_name || '--'}
                </p>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Giới tính</span>
                <span className={styles.value}>{getGenderVietnamese(data?.patient?.gender)}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Số điện thoại</span>
                <span className={styles.value}>
                  {data?.patient?.phone ? data.patient.phone.replace(/(\d{4})(\d{3})$/, '****$2') : '--'}
                </span>
              </div>
            </div>
          </div>

          {/* Doctor Info */}
          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Bác sĩ kê đơn</h3>
            <div className={styles.infoContent}>
              <div className={styles.infoRow}>
                <span className={styles.label}>Tên</span>
                <span className={styles.value} style={{ fontWeight: 700, color: '#637381' }}>
                  {data?.doctor?.full_name || '--'}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Chuyên khoa</span>
                <span className={styles.value}>
                  {data?.doctor?.specialty && data?.doctor?.specialty.length > 0
                    ? Array.from(
                        new Set(data?.doctor?.specialty_list?.map((s) => s.specialty_name).filter(Boolean))
                      ).join(', ')
                    : data?.doctor?.specialty_name || 'Nội tổng hợp'}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Ngày tạo đơn</span>
                <span className={styles.value}>{formatDateTime(data?.created_at)}</span>
              </div>
            </div>
          </div>
        </div>

        <h3 className={styles.sectionTitle}>Chẩn đoán bệnh án</h3>
        <div className={styles.diagnosisSection}>
          <div className={styles.diagnosisText}>{data?.diagnosis || '--'}</div>
        </div>

        <Table
          columns={columns}
          dataSource={data?.items || []}
          rowKey={(record, index) => record?.drug_id || `item-${index}`}
          pagination={false}
          scroll={{ x: 960 }}
          className={styles.table}
        />

        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Tổng tiền:</span>
          <span className={styles.sum}>{formatNumber(total)} ₫</span>
        </div>

        <div className={styles.footer}>
          <Button type='primary' size='large' onClick={onBack} className={styles.backButton}>
            Quay lại
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PrescriptionDetailView;
