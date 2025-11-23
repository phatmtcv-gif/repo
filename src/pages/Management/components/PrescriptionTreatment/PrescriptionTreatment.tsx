import { Avatar, Divider, Dropdown, Input, Select, Spin, Tag } from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  IconChevronDown,
  IconFileCheck02,
  IconMarkerPin01,
  IconMedicine,
  IconSearch,
  IconUser01
} from '@/assets/Icons';
import { useGetModalAtom } from '@/atoms';
import { Button, Pagination } from '@/components/ui';
import { usePrescriptions } from '@/hooks/services';
import { useDebounce } from '@/hooks/utils';
import { PrescriptionResponse } from '@/types/prescription';
import { MODAL_TYPES } from '@/utils/constants';
import { formatDate } from '@/utils/datetime';
import { ROUTES } from '@/utils/pathRoutes';
import { getGenderVietnamese } from '@/utils/utils';

import { MoreOutlined } from '@ant-design/icons';

import ModalCreatePrescription from './ModalCreatePrescription/ModalCreatePrescription';
import styles from './PrescriptionTreatment.module.scss';

export default function PrescriptionTreatment() {
  const navigate = useNavigate();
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

  const handleUpdatePrescription = (prescriptionId: number) => {
    navigate(ROUTES.PHARMACY_SELECT + `?prescription_id=${prescriptionId}`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Kê đơn và điều trị</h1>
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
            {paginatedPrescriptions?.map((prescription: PrescriptionResponse) => {
              const patientName = prescription?.patient?.full_name || '--';
              const notes = prescription?.diagnosis ?? prescription?.notes;
              const createdDate = formatDate(prescription?.created_at, 'DD/MM/YYYY');
              const gender = getGenderVietnamese(prescription?.patient?.gender);
              const medicationCount = prescription?.items?.length || 0;
              const avatarUrl =
                prescription?.patient?.avatar ||
                'https://api.dicebear.com/7.x/avataaars/svg?seed=${prescription?.patient?.id || 0}';

              return (
                <div key={prescription.id} className={styles.card}>
                  <div className={styles.cardHeader}>
                    <div className={styles.patientInfoContainer}>
                      <Avatar src={avatarUrl} size={48} className={styles.avatar} />
                      <div className={styles.patientInfo}>
                        <Tag className={styles.tag}>Người khám bệnh</Tag>
                        <h3 className={styles.patientName}>{patientName}</h3>
                      </div>
                    </div>
                    <Dropdown
                      menu={{
                        items: [
                          {
                            label: 'Xem chi tiết',
                            key: 'view',
                            onClick: () => handleViewPrescription(prescription.id)
                          },
                          {
                            label: 'Cập nhật nhà thuốc',
                            key: 'update',
                            onClick: () => handleUpdatePrescription(prescription.id),
                            disabled: Boolean(prescription.pharmacy_id)
                          }
                        ]
                      }}
                      trigger={['click']}
                      placement='bottomRight'
                    >
                      <button className={styles.ellipsisBtn} type='button'>
                        <MoreOutlined />
                      </button>
                    </Dropdown>
                  </div>

                  <div className={styles.condition}>
                    <IconFileCheck02 />
                    <p className={styles.description}>{notes}</p>
                  </div>

                  <div className={styles.dateContainer}>
                    <div className={styles.dateLabel}>Ngày tạo đơn</div>
                    <div className={styles.dateValue}>{createdDate}</div>
                  </div>

                  <Divider variant='dashed' />

                  <div className={styles.footer}>
                    <div className={styles.footerItem}>
                      <IconUser01 />
                      <div>{gender}</div>
                    </div>
                    <div className={styles.footerItem}>
                      <IconMarkerPin01 color='secondary' />
                      <div>{prescription?.patient?.address || '--'}</div>
                    </div>
                    <div className={styles.footerItem}>
                      <IconMedicine />
                      <div>{medicationCount}</div>
                    </div>
                  </div>
                </div>
              );
            })}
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
