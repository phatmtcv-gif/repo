import { Button, Card, Input, Layout, Spin, Steps, Table, Tag, Tooltip, message } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { mutate } from 'swr';

import { useMeAtom } from '@/atoms';
import AppLogo from '@/components/AppLogo/AppLogo';
import { usePrescription, useUpdateDrugPrices, useUpdatePrescriptionStatus } from '@/hooks/services';
import { API_ENDPOINTS } from '@/hooks/services/constants';
import { messageError, messageSuccess } from '@/hooks/utils';
import { PrescriptionResponse, PrescriptionStatus } from '@/types/prescription';
import { ROLES } from '@/utils/constants';
import { getGenderVietnamese } from '@/utils/utils';

import { ArrowLeftOutlined } from '@ant-design/icons';

import CancelPrescriptionModal from './CancelPrescriptionModal';
import ConfirmCompletePrescriptionModal from './ConfirmCompletePrescriptionModal';
import ConfirmReceivePrescriptionModal from './ConfirmReceivePrescriptionModal';
import styles from './PrescriptionDetail.module.scss';

const { Content } = Layout;

// Subcomponent: HeaderBar
interface HeaderBarProps {
  code: string;
  status: PrescriptionStatus;
  isPatient: boolean;
}

const getStatusTag = (status: PrescriptionStatus) => {
  const statusMap: Record<PrescriptionStatus, { color: string; label: string }> = {
    [PrescriptionStatus.NEW]: { color: 'blue', label: 'Tiếp nhận' },
    [PrescriptionStatus.ASSIGNED]: { color: 'blue', label: 'Tiếp nhận' },
    [PrescriptionStatus.CONFIRMED]: { color: 'orange', label: 'Đang xử lý' },
    [PrescriptionStatus.COMPLETED]: { color: 'green', label: 'Hoàn thành' },
    [PrescriptionStatus.CANCELLED]: { color: 'red', label: 'Huỷ Đơn' }
  };
  const config = statusMap[status] || statusMap[PrescriptionStatus.ASSIGNED];
  return <Tag color={config.color}>{config.label}</Tag>;
};

const items = [
  {
    title: 'Tiếp nhận'
    // status: 'process' as const
  },
  {
    title: 'Chuẩn bị\nđơn thuốc'
    // status: 'process' as const
  },
  {
    title: 'Hoàn thành\nđơn thuốc'
    // status: 'process' as const
  }
];

function HeaderBar({ code, status, isPatient }: HeaderBarProps) {
  const navigate = useNavigate();

  return (
    <div className={styles.headerCard}>
      <div className={styles.headerLeft}>
        <Button
          type='text'
          icon={<ArrowLeftOutlined />}
          onClick={() => {
            // Invalidate prescriptions list cache to refresh when navigating back
            mutate((key) => typeof key === 'string' && key.startsWith(API_ENDPOINTS.LIST_PRESCRIPTIONS));
            const selectedKey = isPatient ? 'prescriptions' : 'drug_management';
            navigate(`/management?selected_key=${selectedKey}`, { state: { fromDetail: true } });
          }}
          className={styles.backBtn}
          aria-label='Quay lại'
        />
        <h1 className={styles.title}>{code}</h1>
        {getStatusTag(status)}
      </div>
    </div>
  );
}

export default function PrescriptionDetailContent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { meInfo } = useMeAtom();
  const isPatient = meInfo?.role === ROLES.PATIENT;
  const prescriptionId = id ? parseInt(id, 10) : null;
  const { prescription: apiPrescription, isLoading, error, refetch } = usePrescription(prescriptionId);
  const { updatePrescriptionStatus } = useUpdatePrescriptionStatus();
  const { updateDrugPrices, isLoading: isUpdatingDrugPrices } = useUpdateDrugPrices();

  // Combined loading state for all update operations
  const isUpdating = isUpdatingDrugPrices;

  const [data, setData] = useState<PrescriptionResponse | null>(apiPrescription || null);
  const [confirmReceiveModalOpen, setConfirmReceiveModalOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [confirmCompleteModalOpen, setConfirmCompleteModalOpen] = useState(false);

  // Update local state when API data changes
  useEffect(() => {
    if (apiPrescription) {
      setData(() => apiPrescription);
    }
  }, [apiPrescription]);

  // Helper to get status as enum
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

  const total = useMemo(
    () =>
      (data?.items || []).reduce(
        (sum, item) => sum + (item?.price && item?.quantity ? item.price * item.quantity : 0),
        0
      ),
    [data]
  );

  // Use API data directly
  const displayData = data;

  // Calculate current step based on status
  const currentStep = useMemo(() => {
    const status = getStatus(displayData?.status);
    switch (status) {
      case PrescriptionStatus.ASSIGNED:
        return 0; // Tiếp nhận
      case PrescriptionStatus.CONFIRMED:
        return 1; // Chuẩn bị đơn thuốc / Đang xử lý
      case PrescriptionStatus.COMPLETED:
        return 3; // Hoàn thành đơn thuốc
      default:
        return 0;
    }
  }, [displayData?.status]);

  const handleCancelPrescription = () => {
    if (isPatient) return;
    setCancelModalOpen(true);
  };

  const handleConfirmCancel = async (reason: string) => {
    if (isPatient) {
      message.error('Bạn không có quyền hủy đơn thuốc');
      setCancelModalOpen(false);
      return;
    }
    if (!prescriptionId) {
      message.error('Không tìm thấy ID đơn thuốc');
      setCancelModalOpen(false);
      return;
    }

    try {
      const response = await updatePrescriptionStatus(prescriptionId, {
        action: 'cancel',
        reason: reason || 'Không có lý do'
      });

      // Refetch prescription detail to get updated data
      await refetch();

      messageSuccess('Thành công', response?.message || 'Đã hủy đơn thuốc');
      setCancelModalOpen(false);
      navigate('/management?selected_key=drug_management');
    } catch (error) {
      message.error('Có lỗi xảy ra khi hủy đơn thuốc');
      console.error('Error cancelling prescription:', error);
    }
  };

  const handleReceivePrescription = () => {
    if (isPatient) return;
    if (!prescriptionId) {
      message.error('Không tìm thấy ID đơn thuốc');
      return;
    }

    setConfirmReceiveModalOpen(true);
  };

  const handleConfirmReceive = async () => {
    if (isPatient) {
      message.error('Bạn không có quyền nhận đơn thuốc');
      setConfirmReceiveModalOpen(false);
      return;
    }
    if (!prescriptionId) {
      message.error('Không tìm thấy ID đơn thuốc');
      setConfirmReceiveModalOpen(false);
      return;
    }

    try {
      const response = await updatePrescriptionStatus(prescriptionId, {
        action: 'confirm'
      });

      // Refetch prescription detail to get updated data
      await refetch();

      setConfirmReceiveModalOpen(false);
      messageSuccess('Thành công', response?.message || 'Đã nhận đơn thuốc');
    } catch (error) {
      message.error('Có lỗi xảy ra khi nhận đơn thuốc');
      console.error('Error receiving prescription:', error);
    }
  };

  const handleCompletePrescription = async () => {
    if (isPatient) return;
    if (!prescriptionId) {
      message.error('Không tìm thấy ID đơn thuốc');
      return;
    }

    // Validate that all items have prices
    const itemsWithMissingPrices = (data?.items || []).filter(
      (item) => item?.price === null || item?.price === undefined || item?.price === 0
    );

    if (itemsWithMissingPrices.length > 0) {
      messageError('Lỗi', 'Vui lòng nhập đầy đủ giá tiền cho tất cả các thuốc trước khi hoàn thành đơn');
      return;
    }

    // First, update all drug prices
    try {
      const drugPriceItems = (data?.items || [])
        .filter((item) => item?.drug_id) // Only include items with drug_id
        .map((item, index) => ({
          drug_id: item.drug_id!,
          price: item.price || 0,
          index
        }));

      if (drugPriceItems.length > 0) {
        await updateDrugPrices(prescriptionId, {
          items: drugPriceItems
        });
        // Refetch to get updated data
        // await refetch();
      }

      // If successful, show confirmation modal
      setConfirmCompleteModalOpen(true);
    } catch (error) {
      message.error('Có lỗi xảy ra khi cập nhật giá thuốc');
      console.error('Error updating drug prices:', error);
    }
  };

  const handleConfirmComplete = async () => {
    if (isPatient) {
      message.error('Bạn không có quyền hoàn thành đơn thuốc');
      setConfirmCompleteModalOpen(false);
      return;
    }
    if (!prescriptionId) {
      message.error('Không tìm thấy ID đơn thuốc');
      setConfirmCompleteModalOpen(false);
      return;
    }

    try {
      const response = await updatePrescriptionStatus(prescriptionId, {
        action: 'complete'
      });

      // Refetch prescription detail to get updated data
      await refetch();

      setConfirmCompleteModalOpen(false);
      messageSuccess('Thành công', response?.message || 'Đã hoàn thành đơn thuốc');
    } catch (error) {
      message.error('Có lỗi xảy ra khi hoàn thành đơn thuốc');
      console.error('Error completing prescription:', error);
    }
  };

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return '--';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return '--';
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      return `${day}/${month}/${year}, ${hours}:${minutes}`;
    } catch {
      return '--';
    }
  };

  // Helper functions for price formatting
  const formatNumber = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined || value === '') return '';
    const numStr = typeof value === 'string' ? value.replace(/\./g, '') : value.toString();
    if (numStr === '') return '';
    return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const parseNumber = (value: string): number | null => {
    const cleaned = value.replace(/\./g, '');
    if (cleaned === '') return null;
    const num = Number(cleaned);
    return isNaN(num) ? null : num;
  };

  const handlePriceChange = (index: number, value: string) => {
    if (isPatient) return;
    const status = getStatus(displayData?.status);
    const isConfirmed = status === PrescriptionStatus.CONFIRMED;
    if (!isConfirmed) return;

    if (value === '' || /^[\d.]+$/.test(value)) {
      const numValue = parseNumber(value);
      if (data && data.items) {
        setData({
          ...data,
          items: data.items.map((item, idx) => (idx === index ? { ...item, price: numValue || 0 } : item))
        });
      }
    }
  };

  const handlePriceBlur = (index: number, value: string) => {
    if (isPatient) return;
    const status = getStatus(displayData?.status);
    const isConfirmed = status === PrescriptionStatus.CONFIRMED;
    if (!isConfirmed) return;

    const numValue = parseNumber(value);
    if (numValue !== null && numValue >= 0) {
      if (data && data.items) {
        setData({
          ...data,
          items: data.items.map((item, idx) => (idx === index ? { ...item, price: numValue } : item))
        });
      }
    } else if (value && numValue === null) {
      if (data && data.items) {
        setData({
          ...data,
          items: data.items.map((item, idx) => (idx === index ? { ...item, price: 0 } : item))
        });
      }
    }
  };

  const columns = [
    {
      title: 'Tên thuốc',
      dataIndex: 'drug_name',
      key: 'drug_name',
      width: 200,
      render: (text: string) => (
        <div>
          <div className={styles.drugName}>{text || '--'}</div>
        </div>
      )
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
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
      dataIndex: 'dosage',
      key: 'dosage',
      width: 300,
      align: 'left' as const,
      render: (text: string, record: PrescriptionResponse['items'][0]) => {
        const dosage = text || '--';
        const notes = record?.notes || '';
        const hasNotes = notes && notes.trim() !== '';

        const content = (
          <div className={styles.dosageContainer}>
            <div className={styles.dosageText}>{dosage}</div>
            {hasNotes && <div className={styles.notesText}>{notes}</div>}
          </div>
        );

        const fullText = hasNotes ? `${dosage}\n${notes}` : dosage;
        const shouldTruncate = fullText.length > 40;

        return shouldTruncate ? (
          <Tooltip title={fullText} placement='topLeft'>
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
      render: (_: unknown, record: PrescriptionResponse['items'][0], index: number) => {
        const status = getStatus(displayData?.status);
        const isConfirmed = status === PrescriptionStatus.CONFIRMED && !isPatient;

        // Get the current display value (formatted)
        // Show placeholder if price is 0, null, or undefined
        const price = record?.price;
        const shouldShowPlaceholder = price === null || price === undefined || price === 0;
        const currentValue = shouldShowPlaceholder ? '' : formatNumber(price);

        return (
          <Input
            size='small'
            placeholder='Nhập giá tiền'
            style={{ width: '100%', textAlign: 'left', height: 54, borderRadius: 8 }}
            value={currentValue}
            disabled={!isConfirmed}
            onChange={(e) => handlePriceChange(index, e.target.value)}
            onBlur={(e) => handlePriceBlur(index, e.target.value)}
          />
        );
      }
    }
  ];

  // Show loading state
  if (isLoading) {
    return (
      <Content className={styles.page}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <Spin size='large' />
        </div>
      </Content>
    );
  }

  // Show error state
  if (error || !displayData) {
    return (
      <Content className={styles.page}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <div>
            <p>Không thể tải thông tin đơn thuốc</p>
            <Button
              onClick={() =>
                navigate(`/management?selected_key=${isPatient ? 'prescriptions' : 'drug_management'}`, {
                  state: { fromDetail: true }
                })
              }
            >
              Quay lại
            </Button>
          </div>
        </div>
      </Content>
    );
  }

  const prescriptionCode = displayData?.id ? `DT-${displayData.id}` : '--';
  const currentStatusEnum = getStatus(displayData?.status);

  return (
    <Content className={styles.page}>
      <HeaderBar code={prescriptionCode} status={currentStatusEnum} isPatient={isPatient} />

      {currentStatusEnum !== PrescriptionStatus.CANCELLED && (
        <div className={styles.stepsWrap}>
          <Steps
            responsive={false}
            status='wait'
            size='small'
            current={currentStep}
            labelPlacement='vertical'
            items={items.map((item, index) => ({
              ...item,
              status: currentStep === 0 && index === 0 ? 'process' : index > currentStep ? 'wait' : 'process'
            }))}
          />
        </div>
      )}

      <Card className={styles.mainCard}>
        {/* Header: Logo và Buttons ngang nhau */}
        <div className={styles.cardHeader}>
          <div className={styles.logoWrapper}>
            <AppLogo />
          </div>
          <div className={styles.headerActions}>
            {!isPatient && currentStatusEnum === PrescriptionStatus.ASSIGNED && (
              <>
                <Button
                  type='default'
                  danger
                  ghost
                  onClick={handleCancelPrescription}
                  className={styles.cancelButton}
                  aria-label='Hủy đơn thuốc'
                  loading={isUpdating}
                  disabled={isUpdating}
                >
                  Hủy đơn
                </Button>
                <Button
                  type='primary'
                  onClick={handleReceivePrescription}
                  className={styles.receiveButton}
                  aria-label='Nhận đơn thuốc'
                  loading={isUpdating}
                  disabled={isUpdating}
                >
                  Nhận đơn thuốc
                </Button>
              </>
            )}
            {!isPatient && currentStatusEnum === PrescriptionStatus.CONFIRMED && (
              <Button
                type='primary'
                onClick={handleCompletePrescription}
                className={styles.receiveButton}
                aria-label='Hoàn thành đơn thuốc'
                loading={isUpdating || isUpdatingDrugPrices}
                disabled={isUpdating || isUpdatingDrugPrices}
              >
                Hoàn thành đơn thuốc
              </Button>
            )}
          </div>
        </div>

        {/* Thông tin bệnh nhân và Bác sĩ - 2 cột, không có gap */}
        <div className={styles.infoGrid}>
          <div className={styles.infoSection}>
            <h6 className={styles.sectionTitle}>Thông tin bệnh nhân</h6>
            <div className={styles.infoContent}>
              <div className={styles.infoRow}>
                <span className={styles.label}>Tên:</span>
                <span className={styles.value}>{displayData?.patient?.full_name || '--'}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Giới tính:</span>
                <span className={styles.value}>{getGenderVietnamese(displayData?.patient?.gender)}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Số điện thoại:</span>
                <span className={styles.value}>{displayData?.patient?.phone || '--'}</span>
              </div>
            </div>
          </div>

          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Bác sĩ kê đơn</h3>
            <div className={styles.infoContent}>
              <div className={styles.infoRow}>
                <span className={styles.label}>Tên:</span>
                <span className={styles.value}>{displayData?.doctor?.full_name || '--'}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Chuyên khoa:</span>
                <span className={styles.value}>{displayData?.doctor?.specialty || '--'}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Ngày kê đơn:</span>
                <span className={styles.value}>{formatDate(displayData?.created_at)}</span>
              </div>
            </div>
          </div>
        </div>
        <h3 className={styles.sectionTitle}>Chẩn đoán bệnh án</h3>
        {/* Chẩn đoán bệnh án */}
        <div className={styles.diagnosisSection}>
          <div className={styles.diagnosisText}>{displayData?.diagnosis || '--'}</div>
        </div>

        <Table
          columns={columns}
          dataSource={displayData?.items || []}
          rowKey={(record, index) => record?.drug_id || `item-${index}`}
          pagination={false}
          scroll={{ x: 960 }}
          className={styles.table}
        />
        {/* Mobile Card View */}
        <div className={styles.mobileCards}>
          {(displayData?.items || []).map((item, index) => {
            const status = getStatus(displayData?.status);
            const isConfirmed = status === PrescriptionStatus.CONFIRMED && !isPatient;
            const price = item?.price;
            const shouldShowPlaceholder = price === null || price === undefined || price === 0;
            const currentValue = shouldShowPlaceholder ? '' : formatNumber(price);
            const dosage = item?.dosage || '--';
            const notes = item?.notes || '';
            const hasNotes = notes && notes.trim() !== '';

            return (
              <div key={item?.drug_id || `mobile-item-${index}`} className={styles.mobileCard}>
                <div className={styles.mobileCardHeader}>
                  <span className={styles.mobileMedicationName}>{item?.drug_name || '--'}</span>
                  <span className={styles.mobileQuantity}>
                    {item?.quantity || '--'} {item?.unit || ''}
                  </span>
                </div>
                <div className={styles.mobileDosage}>
                  <div className={styles.dosageText}>{dosage}</div>
                  {hasNotes && <div className={styles.notesText}>{notes}</div>}
                </div>
                <div className={styles.mobilePriceContainer}>
                  <Input
                    size='small'
                    placeholder='Nhập giá tiền'
                    className={styles.mobilePriceInput}
                    style={{ height: 54 }}
                    value={currentValue}
                    disabled={!isConfirmed}
                    onChange={(e) => handlePriceChange(index, e.target.value)}
                    onBlur={(e) => handlePriceBlur(index, e.target.value)}
                  />
                  <span className={styles.mobileCurrency}>VNĐ</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Tổng:</span>
          <span className={styles.sum}>{total > 0 ? `${total.toLocaleString('vi-VN')} VNĐ` : '--'}</span>
        </div>
      </Card>
      <ConfirmReceivePrescriptionModal
        open={confirmReceiveModalOpen}
        onCancel={() => setConfirmReceiveModalOpen(false)}
        onConfirm={handleConfirmReceive}
      />

      <CancelPrescriptionModal
        open={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        onConfirm={handleConfirmCancel}
        isLoading={isUpdating}
      />

      <ConfirmCompletePrescriptionModal
        open={confirmCompleteModalOpen}
        onClose={() => setConfirmCompleteModalOpen(false)}
        onConfirm={handleConfirmComplete}
        isLoading={isUpdating}
      />
    </Content>
  );
}
