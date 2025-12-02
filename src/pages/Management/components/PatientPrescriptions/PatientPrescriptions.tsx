import { Avatar, Spin, Tag } from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { IconFileCheck02, IconMarkerPin01, IconMedicine, IconUser01 } from '@/assets/Icons';
import { Pagination } from '@/components/ui';
import { usePrescriptions } from '@/hooks/services';
import { PrescriptionResponse } from '@/types/prescription';
import { formatDateTime } from '@/utils/datetime';
import { ROUTES } from '@/utils/pathRoutes';

import styles from './PatientPrescriptions.module.scss';

const ITEMS_PER_PAGE = 9;

const PatientPrescriptions = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);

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
    navigate(`${ROUTES.PRESCRIPTION_DETAIL.replace(':id', String(prescriptionId))}?selected_key=prescriptions`);
  };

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
              const diagnosis = prescription?.diagnosis ?? prescription?.notes;
              const createdDate = formatDateTime(prescription?.created_at);
              const medicationCount = prescription?.items?.length || 0;
              const avatarUrl =
                prescription?.doctor?.avatar && prescription.doctor.avatar.trim() !== ''
                  ? prescription.doctor.avatar
                  : `https://api.dicebear.com/7.x/avataaars/svg?seed=${prescription?.doctor?.id || 0}`;

              return (
                <div key={prescription.id} className={styles.card}>
                  <div className={styles.cardHeader}>
                    <div className={styles.patientInfoContainer}>
                      <Avatar src={avatarUrl} size={48} className={styles.avatar} />
                      <div className={styles.patientInfo}>
                        <Tag className={styles.tag}>Bác sĩ kê đơn</Tag>
                        <h3 className={styles.patientName}>{doctorName}</h3>
                        <div className={styles.subText}>Bệnh nhân: {patientName}</div>
                      </div>
                    </div>

                    <button
                      className={styles.detailButton}
                      type='button'
                      onClick={() => handleViewDetail(prescription.id)}
                    >
                      Xem chi tiết
                    </button>
                  </div>

                  <div className={styles.condition}>
                    <IconFileCheck02 />
                    <p className={styles.description}>{diagnosis}</p>
                  </div>

                  <div className={styles.dateContainer}>
                    <div className={styles.dateLabel}>Ngày tạo đơn</div>
                    <div className={styles.dateValue}>{createdDate}</div>
                  </div>

                  <div className={styles.footer}>
                    <div className={styles.footerItem}>
                      <IconUser01 />
                      <div>{prescription?.patient?.gender === 'male' ? 'Nam' : 'Nữ'}</div>
                    </div>
                    <div className={styles.footerItem}>
                      <IconMarkerPin01 color='secondary' />
                      <div>{prescription?.patient?.address || '--'}</div>
                    </div>
                    <div className={styles.footerItem}>
                      <IconMedicine />
                      <div>{medicationCount} thuốc</div>
                    </div>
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
