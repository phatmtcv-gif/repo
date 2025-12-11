import { Input, Select, Spin } from 'antd';
import { useMemo, useState } from 'react';

import { IconChevronDown, IconSearch } from '@/assets/Icons';
import { useGetModalAtom } from '@/atoms';
import PageTitle from '@/components/PageTitle/PageTitle';
import { Button, Pagination } from '@/components/ui';
import { usePrescriptions } from '@/hooks/services';
import { useDebounce } from '@/hooks/utils';
import { PrescriptionResponse, PrescriptionStatus } from '@/types/prescription';
import { MODAL_TYPES } from '@/utils/constants';

import PrescriptionCard from '../common/PrescriptionCard';
import ModalCreatePrescription from './ModalCreatePrescription/ModalCreatePrescription';
import styles from './PrescriptionTreatment.module.scss';

export default function PrescriptionTreatment() {
  const [searchText, setSearchText] = useState('');
  const [province, setProvince] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const [selectedPrescriptionId, setSelectedPrescriptionId] = useState<number | null>(null);

  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();

  const debouncedSearchQuery = useDebounce(searchText, 500);

  const patientName = useMemo(() => {
    const trimmed = debouncedSearchQuery.trim();
    return trimmed || undefined;
  }, [debouncedSearchQuery]);

  const prescriptionOptions = useMemo(() => {
    const options: {
      limit: number;
      patient_name?: string;
      province?: string;
      swr?: { revalidateFirstPage?: boolean };
    } = {
      limit: itemsPerPage,
      swr: { revalidateFirstPage: false }
    };
    if (patientName) {
      options.patient_name = patientName;
    }
    if (province && province !== 'all') {
      options.province = province;
    }
    return options;
  }, [itemsPerPage, patientName, province]);

  const { items, pagination, isLoading, loadMore, isReachingEnd } = usePrescriptions(prescriptionOptions);

  const filteredPrescriptions = items;

  const paginatedPrescriptions = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredPrescriptions.slice(start, end);
  }, [filteredPrescriptions, currentPage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const totalLoaded = items.length;
    const neededForPage = page * itemsPerPage;
    if (neededForPage > totalLoaded && !isReachingEnd && items.length > 0) {
      loadMore();
    }
  };

  const handleViewPrescription = (prescriptionId: number) => {
    setSelectedPrescriptionId(prescriptionId);
    openModal(MODAL_TYPES.DOCTOR_CREATE_PRESCRIPTION_MODAL);
  };

  const canUpdatePrescription = (status: string) => {
    const nonEditableStatuses = [
      PrescriptionStatus.CANCELLED,
      PrescriptionStatus.CONFIRMED,
      PrescriptionStatus.COMPLETED
    ];
    return !nonEditableStatuses.includes(status as PrescriptionStatus);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <PageTitle title='Kê đơn và điều trị' />
        <Button
          variant='filled'
          className={styles.createBtn}
          onClick={() => openModal(MODAL_TYPES.DOCTOR_CREATE_PRESCRIPTION_MODAL)}
        >
          Tạo đơn thuốc
        </Button>
      </div>

      <div className={styles.controls}>
        <Input
          placeholder='Tìm kiếm bệnh nhân'
          prefix={<IconSearch color='text/secondary' />}
          className={styles.searchInput}
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            setCurrentPage(1);
          }}
        />
        <Select
          value={province}
          className={styles.filterSelect}
          suffixIcon={<IconChevronDown />}
          onChange={(value) => {
            setProvince(value);
            setCurrentPage(1);
          }}
          options={[
            { label: 'Khu vực: Tất cả', value: 'all' },
            { label: 'Hà Nội', value: 'Hà Nội' },
            { label: 'Hồ Chí Minh', value: 'Hồ Chí Minh' },
            { label: 'Đà Nẵng', value: 'Đà Nẵng' }
          ]}
        />
      </div>

      {isLoading && filteredPrescriptions?.length === 0 ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
          <Spin size='large' />
        </div>
      ) : paginatedPrescriptions?.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>Không tìm thấy đơn thuốc nào</div>
      ) : (
        <>
          <div className={styles.cardsGrid}>
            {paginatedPrescriptions?.map((prescription: PrescriptionResponse) => (
              <PrescriptionCard
                key={prescription.id}
                prescription={prescription}
                role='doctor'
                onDetailClick={canUpdatePrescription(prescription.status) ? handleViewPrescription : undefined}
                buttonText='Cập nhật'
              />
            ))}
          </div>

          <div className={styles.pagination}>
            <Pagination
              current={currentPage}
              total={
                filteredPrescriptions.length > 0
                  ? pagination?.total || filteredPrescriptions.length
                  : filteredPrescriptions.length
              }
              pageSize={itemsPerPage}
              onChange={handlePageChange}
              showSizeChanger={false}
              disabled={isLoading}
            />
          </div>
        </>
      )}
      <ModalCreatePrescription
        open={isVisibleModal === MODAL_TYPES.DOCTOR_CREATE_PRESCRIPTION_MODAL}
        onClose={() => {
          closeModal();
          setSelectedPrescriptionId(null);
        }}
        isUpdate={Boolean(selectedPrescriptionId)}
        prescriptionId={selectedPrescriptionId}
      />
    </div>
  );
}
