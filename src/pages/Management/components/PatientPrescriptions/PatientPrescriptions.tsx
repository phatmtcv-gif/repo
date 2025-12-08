import { Avatar, Spin } from 'antd';
import { useMemo, useState } from 'react';

import { IconCalendarDate, IconFile07, IconMarkerPin01, IconMedicine, IconUser02 } from '@/assets/Icons';
import { Pagination, Tag } from '@/components/ui';
import { usePrescriptions } from '@/hooks/services';
import { PrescriptionResponse } from '@/types/prescription';
import { formatDateTime } from '@/utils/datetime';

import styles from './PatientPrescriptions.module.scss';
import PrescriptionDetailView from './PrescriptionDetailView';

const ITEMS_PER_PAGE = 9;

const PatientPrescriptions = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedPrescriptionId, setSelectedPrescriptionId] = useState<number | null>(null);

  const prescriptionOptions = useMemo(
    () => ({
      limit: ITEMS_PER_PAGE,
      swr: { revalidateFirstPage: false }
    }),
    []
  );

  const { items, pagination, isLoading, loadMore, isReachingEnd } = usePrescriptions(prescriptionOptions);

  const paginatedPrescriptions = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return items.slice(start, end);
  }, [items, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const totalLoaded = items.length;
    const neededForPage = page * ITEMS_PER_PAGE;
    if (neededForPage > totalLoaded && !isReachingEnd && items.length > 0) {
      loadMore();
    }
  };

  const handleViewDetail = (prescriptionId: number) => {
    setSelectedPrescriptionId(prescriptionId);
    setShowDetail(true);
  };

  const handleBackToList = () => {
    setShowDetail(false);
    setSelectedPrescriptionId(null);
  };

  // Show detail view if a prescription is selected
  if (showDetail && selectedPrescriptionId) {
    return <PrescriptionDetailView prescriptionId={selectedPrescriptionId} onBack={handleBackToList} />;
  }

  // Show list view
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Đơn thuốc của tôi</h1>
      </div>

      {isLoading && items.length === 0 ? (
        <div className={styles.loadingWrapper}>
          <Spin size='large' />
        </div>
      ) : paginatedPrescriptions.length === 0 ? (
        <div className={styles.emptyState}>Bạn chưa có đơn thuốc nào</div>
      ) : (
        <>
          <div className={styles.cardsGrid}>
            {paginatedPrescriptions.map((prescription: PrescriptionResponse) => {
              const patientName = prescription?.patient?.full_name || '--';
              const doctorName = prescription?.doctor?.full_name || '--';
              const diagnosis = prescription?.diagnosis ?? prescription?.notes ?? '--';
              const createdDate = formatDateTime(prescription?.created_at);
              const medicationCount = prescription?.items?.length || 0;
              const avatarUrl =
                prescription?.doctor?.avatar && prescription.doctor.avatar.trim() !== ''
                  ? prescription.doctor.avatar
                  : `https://api.dicebear.com/7.x/avataaars/svg?seed=${prescription?.doctor?.id || 0}`;

              const gender = prescription?.patient?.gender === 'male' ? 'Nam' : 'Nữ';
              const address = prescription?.patient?.address || '--';

              return (
                <div key={prescription.id} className={styles.card}>
                  <div className={styles.cardHeader}>
                    <div className={styles.patientInfoContainer}>
                      <Avatar src={avatarUrl} size={61} className={styles.avatar} />
                      <div className={styles.patientInfo}>
                        <Tag className={styles.tag}>Bác sĩ kê đơn</Tag>
                        <h3 className={styles.doctorName}>PGS.BS {doctorName}</h3>
                        <p className={styles.patientName}>Bệnh nhân {patientName}</p>
                      </div>
                    </div>

                    <button
                      className={styles.detailButton}
                      type='button'
                      onClick={() => handleViewDetail(prescription.id)}
                    >
                      Chi tiết
                    </button>
                  </div>

                  <div className={styles.infoRow}>
                    <IconUser02 />
                    <span className={styles.infoLabel}>Giới tính</span>
                    <span className={styles.infoValue}>{gender}</span>
                  </div>

                  <div className={styles.infoRow}>
                    <IconFile07 />
                    <span className={styles.infoLabel}>Chuẩn đoán</span>
                    <span className={styles.infoValue} style={{ fontWeight: 700 }}>
                      {diagnosis}
                    </span>
                  </div>

                  <div className={styles.infoRow}>
                    <IconCalendarDate />
                    <span className={styles.infoLabel}>Ngày tạo đơn</span>
                    <span className={styles.infoValue}>{createdDate}</span>
                  </div>

                  <div className={styles.infoRow}>
                    <IconMarkerPin01 color='secondary' />
                    <span className={styles.infoLabel}>Địa chỉ</span>
                    <span className={styles.infoValue}>{address}</span>
                  </div>

                  <div className={styles.infoRow}>
                    <IconMedicine />
                    <span className={styles.infoLabel}>Số lượng thuốc</span>
                    <span className={styles.infoValue}>{medicationCount} loại</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.pagination}>
            <Pagination
              current={currentPage}
              total={pagination?.total || items.length}
              pageSize={ITEMS_PER_PAGE}
              onChange={handlePageChange}
              showSizeChanger={false}
              disabled={isLoading}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default PatientPrescriptions;
