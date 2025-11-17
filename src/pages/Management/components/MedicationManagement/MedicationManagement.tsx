'use client';

import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';

import { DatePicker, Input, Layout, Select, Table, Tag } from 'antd';
import locale from 'antd/es/date-picker/locale/vi_VN';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { IconCalendar, IconCancelled, IconCompleted, IconPreparing, IconPrescriptionTotal } from '@/assets/Icons';
import { Pagination } from '@/components/ui';
import { usePrescriptionCount, usePrescriptions } from '@/hooks/services';
import { useDebounce } from '@/hooks/utils';
import { PrescriptionResponse, PrescriptionStatus } from '@/types/prescription';
import { ROUTES } from '@/utils';

import { DownOutlined, SearchOutlined } from '@ant-design/icons';

import styles from './MedicationManagement.module.scss';

const { RangePicker } = DatePicker;

// Set dayjs locale to Vietnamese
dayjs.locale('vi');

// Helper function to format prescription ID
const formatPrescriptionId = (id: number | undefined | null): string => {
  const numId = id || 0;
  return `DT-${numId}`;
};

// Helper function to format date range display
const formatDateRangeValue = (date: Dayjs | null): string => {
  if (!date) return '';
  const today = dayjs();
  const isToday = date.isSame(today, 'day');
  if (isToday) {
    return `Hôm nay, ${date.format('DD/MM/YYYY')}`;
  }
  return date.format('DD/MM/YYYY');
};

// Helper function to format date range for display
const formatDateRangeDisplay = (dates: [Dayjs | null, Dayjs | null] | null): string => {
  if (!dates || !dates[0] || !dates[1]) {
    return '';
  }
  const [startDate, endDate] = dates;
  const today = dayjs();
  const isStartToday = startDate.isSame(today, 'day');
  const isEndToday = endDate.isSame(today, 'day');
  const isSameDay = startDate.isSame(endDate, 'day');

  // If both dates are today and the same day, show single date format
  if (isStartToday && isEndToday && isSameDay) {
    return formatDateRangeValue(startDate);
  }

  // Otherwise show range format
  const startFormatted = formatDateRangeValue(startDate);
  const endFormatted = formatDateRangeValue(endDate);
  return `${startFormatted} - ${endFormatted}`;
};

// Helper function to format date
const formatDate = (dateString: string | undefined | null): string => {
  if (!dateString) return '--';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '--';
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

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

const getStatusTag = (status: PrescriptionStatus) => {
  const statusMap: Record<PrescriptionStatus, { color: string; label: string }> = {
    [PrescriptionStatus.ASSIGNED]: { color: 'blue', label: 'Tiếp nhận' },
    [PrescriptionStatus.CONFIRMED]: { color: 'orange', label: 'Đang xử lý' },
    [PrescriptionStatus.COMPLETED]: { color: 'green', label: 'Hoàn thành' },
    [PrescriptionStatus.CANCELLED]: { color: 'red', label: 'Huỷ Đơn' }
  };
  const config = statusMap[status] || statusMap[PrescriptionStatus.ASSIGNED];
  return <Tag color={config.color}>{config.label}</Tag>;
};

export default function MedicationManagement() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null] | null>([dayjs(), dayjs()]);
  const [tempDateRange, setTempDateRange] = useState<[Dayjs | null, Dayjs | null] | null>([dayjs(), dayjs()]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const allowCloseRef = useRef(false);
  const pageSize = 20;

  // Debounce search query to avoid excessive API calls (500ms delay)
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // Parse search query: if it's a number, treat it as prescription_id
  const prescriptionId = useMemo(() => {
    const trimmed = debouncedSearchQuery.trim();
    if (!trimmed) return undefined;
    const num = Number(trimmed);
    // Check if it's a valid number and not NaN
    if (!isNaN(num) && isFinite(num) && num > 0) {
      return num;
    }
    return undefined;
  }, [debouncedSearchQuery]);

  // Format date range for API (YYYY-MM-DD format)
  const dateRangeParams = useMemo(() => {
    if (!dateRange || !dateRange[0] || !dateRange[1]) {
      return {};
    }
    return {
      from_date: dateRange[0].format('DD-MM-YYYY'),
      to_date: dateRange[1].format('DD-MM-YYYY')
    };
  }, [dateRange]);

  // Use API hook with pagination
  const { items, pagination, isLoading, loadMore, isReachingEnd, refreshAll } = usePrescriptions({
    limit: pageSize,
    ...(statusFilter !== 'all' && { status: statusFilter }),
    ...(prescriptionId && { prescription_id: prescriptionId }),
    ...dateRangeParams
  });

  // Fetch prescription counts from API
  const { total, preparing, completed, cancelled, refetch: refetchCounts } = usePrescriptionCount();

  const location = useLocation();
  const hasRefreshedRef = useRef(false);

  // Refresh list when navigating back from detail page (only once)
  useEffect(() => {
    // Check if we're coming from a prescription detail page
    const isFromDetailPage = location.state?.fromDetail === true;

    if (isFromDetailPage && !hasRefreshedRef.current) {
      hasRefreshedRef.current = true;
      refreshAll();
      refetchCounts();
      // Reset after a short delay to allow refresh on next navigation
      setTimeout(() => {
        hasRefreshedRef.current = false;
      }, 1000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  // Filter by search query (client-side for other fields when not using prescription_id)
  const filteredMedications = useMemo(() => {
    // If using prescription_id search, API already filtered, return items as-is
    if (prescriptionId) return items;

    // Otherwise, filter client-side for other fields
    if (!debouncedSearchQuery.trim()) return items;
    const query = debouncedSearchQuery.toLowerCase();
    return items.filter(
      (prescription) =>
        formatPrescriptionId(prescription?.id).toLowerCase().includes(query) ||
        prescription?.patient?.full_name?.toLowerCase().includes(query) ||
        prescription?.diagnosis?.toLowerCase().includes(query) ||
        prescription?.notes?.toLowerCase().includes(query)
    );
  }, [items, debouncedSearchQuery, prescriptionId]);

  // Calculate pagination for current page
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    return filteredMedications.slice(start, end);
  }, [filteredMedications, currentPage, pageSize]);

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Load more data if needed (for infinite scroll approach)
    // For traditional pagination, we'd need to refetch with new page
    // For now, using client-side pagination of loaded data
    const totalLoaded = items.length;
    const neededForPage = page * pageSize;
    if (neededForPage > totalLoaded && !isReachingEnd && items.length > 0) {
      loadMore();
    }
  };

  const columns = [
    {
      title: 'Đơn thuốc',
      key: 'prescription',
      width: 260,
      render: (_: unknown, record: PrescriptionResponse) => (
        <div className={styles.prescriptionCell}>
          <div className={styles.prescriptionId}>{formatPrescriptionId(record?.id) || '--'}</div>
          <div className={styles.patientName}>{record?.patient?.full_name || '--'}</div>
        </div>
      )
    },
    {
      title: 'Loại bệnh/Chẩn đoán',
      key: 'diagnosis',
      width: 220,
      render: (_: unknown, record: PrescriptionResponse) => (
        <div className={styles.diseaseCell}>{record?.diagnosis || record?.notes || '--'}</div>
      )
    },
    {
      title: 'Bác sĩ kê đơn',
      key: 'doctor',
      width: 286,
      align: 'center' as const,
      render: (_: unknown, record: PrescriptionResponse) => {
        const avatarUrl =
          record?.doctor?.avatar && record.doctor.avatar.trim() !== ''
            ? record.doctor.avatar
            : `https://api.dicebear.com/7.x/avataaars/svg?seed=${record?.doctor?.id || 0}`;
        return (
          <div className={styles.doctorCell}>
            <img src={avatarUrl} alt='doctor' className={styles.avatar} />
            <div>
              <div className={styles.doctorName}>{record?.doctor?.full_name || '--'}</div>
              <div className={styles.doctorDate}>{formatDate(record?.created_at) || '--'}</div>
            </div>
          </div>
        );
      }
    },
    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (_: unknown, record: PrescriptionResponse) => getStatusTag(getStatus(record?.status))
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 162,
      render: (_: unknown, record: PrescriptionResponse) => (
        <a
          href='#'
          className={styles.actionLink}
          onClick={(e) => {
            e.preventDefault();
            navigate(
              `${ROUTES.PRESCRIPTION_DETAIL.replace(':id', String(record?.id || 0))}?selected_key=drug_management`
            );
          }}
        >
          Xem chi tiết
        </a>
      )
    }
  ];

  return (
    <Layout.Content className={styles.content}>
      <div className={styles.header}>
        <h1 className={styles.title}>Quản lý đơn thuốc</h1>
      </div>

      <div className={styles.statsContainer}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <IconPrescriptionTotal width={48} height={48} />
          </div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Tổng đơn thuốc</div>
            <div className={styles.statValue}>{total}</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <IconPreparing width={48} height={48} />
          </div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Đang chuẩn bị</div>
            <div className={styles.statValue}>{preparing}</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <IconCancelled width={48} height={48} />
          </div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Đơn huỷ</div>
            <div className={styles.statValue}>{cancelled}</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <IconCompleted width={48} height={48} />
          </div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Hoàn thành</div>
            <div className={styles.statValue}>{completed}</div>
          </div>
        </div>
      </div>

      <div className={styles.filterContainer}>
        <Input
          placeholder='Tìm kiếm mã thuốc'
          prefix={<SearchOutlined />}
          className={styles.searchInput}
          value={searchQuery}
          // style={{ height: '48px' }}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1); // Reset to first page on search
          }}
        />
        <div className={styles.dateRangeFilterWrapper}>
          <div className={styles.customDateInput} onClick={() => setPickerOpen(true)}>
            <span className={styles.dateInputText}>
              {dateRange && dateRange[0] && dateRange[1] ? formatDateRangeDisplay(dateRange) : 'Từ ngày - Đến ngày'}
            </span>
            <IconCalendar />
          </div>
          <div className={styles.hiddenPicker}>
            <RangePicker
              value={pickerOpen ? tempDateRange : dateRange}
              onChange={(dates) => {
                // Only update tempDateRange, don't handle open/close
                setTempDateRange(dates);
              }}
              onOpenChange={(open) => {
                // Don't handle open/close here - only controlled by CTA buttons
                // When opening, initialize tempDateRange with current confirmed value
                if (open) {
                  setTempDateRange(dateRange);
                  allowCloseRef.current = false;
                } else {
                  // Prevent auto-close, keep picker open unless explicitly allowed by CTA buttons
                  if (!allowCloseRef.current) {
                    // Force it to stay open
                    setTimeout(() => {
                      if (!allowCloseRef.current) {
                        setPickerOpen(true);
                      }
                    }, 0);
                  }
                }
              }}
              open={pickerOpen}
              getPopupContainer={() => {
                const wrapper = document.querySelector(`.${styles.dateRangeFilterWrapper}`) as HTMLElement;
                return wrapper || document.body;
              }}
              locale={locale}
              format={(value) => formatDateRangeValue(value)}
              className={styles.dateRangePicker}
              placeholder={['Từ ngày', 'Đến ngày']}
              defaultValue={[dayjs(), dayjs()]}
              allowClear
              suffixIcon={null}
              renderExtraFooter={() => (
                <div className={styles.pickerFooter}>
                  <button
                    className={styles.todayButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      // Hôm nay: Set current day and close
                      const today = dayjs();
                      const todayRange: [Dayjs, Dayjs] = [today, today];
                      setTempDateRange(todayRange);
                      setDateRange(todayRange);
                      setCurrentPage(1);
                      // Allow close and close picker
                      allowCloseRef.current = true;
                      setPickerOpen(false);
                    }}
                  >
                    Hôm nay
                  </button>
                  <div className={styles.footerActions}>
                    <button
                      className={styles.cancelButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        // Huỷ: Close date picker and keep current data (dateRange unchanged)
                        // Reset tempDateRange to current dateRange
                        setTempDateRange(dateRange);
                        allowCloseRef.current = true;
                        setPickerOpen(false);
                      }}
                    >
                      Huỷ
                    </button>
                    <button
                      className={styles.confirmButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        // Xác nhận: Submit selected date and close
                        if (tempDateRange && tempDateRange[0] && tempDateRange[1]) {
                          setDateRange(tempDateRange);
                          setCurrentPage(1);
                        }
                        // Allow close and close picker
                        allowCloseRef.current = true;
                        setPickerOpen(false);
                      }}
                    >
                      Xác nhận
                    </button>
                  </div>
                </div>
              )}
            />
          </div>
        </div>
        <div className={styles.statusFilterWrapper}>
          <span className={styles.statusLabel}>Trạng thái đơn:</span>
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            className={styles.filterSelect}
            bordered={false}
            suffixIcon={<DownOutlined />}
            dropdownMatchSelectWidth={false}
            popupClassName={styles.filterSelectDropdown}
            options={[
              { label: 'Tất cả', value: 'all' },
              { label: 'Tiếp nhận', value: 'assigned' },
              { label: 'Đang xử lý', value: 'confirmed' },
              { label: 'Hoàn thành', value: 'completed' },
              { label: 'Huỷ Đơn', value: 'cancelled' }
            ]}
          />
        </div>
      </div>

      <div className={styles.tableContainer}>
        <Table
          columns={columns}
          dataSource={paginatedData.map((item) => ({ ...item, key: item.id }))}
          rowKey={(record) => record.id}
          pagination={false}
          loading={isLoading}
          className={styles.table}
          scroll={{ x: 810 }}
        />
        <div className={styles.paginationContainer}>
          <Pagination
            current={currentPage}
            total={items.length > 0 ? pagination?.total || filteredMedications.length : filteredMedications.length}
            pageSize={pageSize}
            onChange={handlePageChange}
            showSizeChanger={false}
            disabled={isLoading}
          />
        </div>
      </div>
    </Layout.Content>
  );
}
