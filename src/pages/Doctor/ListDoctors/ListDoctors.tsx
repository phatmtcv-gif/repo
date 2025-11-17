import { Dropdown, Form, Spin } from 'antd';
import type { MenuProps } from 'antd';
import { useCallback, useEffect, useRef, useState } from 'react';
import GooglePlacesAutocomplete from 'react-google-autocomplete';
import { useIntl } from 'react-intl';
import { useLocation, useNavigate } from 'react-router-dom';

import { IconChevronLeft, IconDoctor, IconFilterOutlined } from '@/assets/Icons';
import { Button } from '@/components/ui';
import { useDebounce, useGetListDoctors } from '@/hooks';
import { DoctorProfile } from '@/types/user';
import { ROUTES } from '@/utils';
import { GOOGLE_MAPS_API_KEY } from '@/utils/constants';

import { DoctorCard, LocationHistoryDropdown, addToLocationHistory } from '../components';
import styles from './ListDoctors.module.scss';

const distanceOptions = [
  { key: '1', label: '<1 km', value: 1 },
  { key: '2', label: '<2 km', value: 2 },
  { key: '3', label: '<3 km', value: 3 },
  { key: '4', label: '<4 km', value: 4 },
  { key: '5', label: '<5 km', value: 5 },
  { key: '6', label: '<6 km', value: 6 },
  { key: '7', label: '<7 km', value: 7 },
  { key: '8', label: '<8 km', value: 8 },
  { key: '9', label: '<9 km', value: 9 },
  { key: '10', label: '<10 km', value: 10 }
];

export default function DoctorList() {
  const { formatMessage } = useIntl();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const location = useLocation();

  const searchInputWrapperRef = useRef<HTMLDivElement>(null);

  const [selectedDistance, setSelectedDistance] = useState(distanceOptions[9]);
  const [patientAddress, setPatientAddress] = useState('');
  const debouncedPatientAddress = useDebounce(patientAddress, 500);
  const [page, setPage] = useState(1);
  const [doctors, setDoctors] = useState<DoctorProfile[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showLocationHistory, setShowLocationHistory] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [patientLatLng, setPatientLatLng] = useState<{ lat: number; lng: number } | null>(null);

  const queryParams = new URLSearchParams(location.search);
  const specialtyIdParam = queryParams.get('dept');
  const specialtyId = specialtyIdParam ? Number(specialtyIdParam) : undefined;

  const { data, isLoading } = useGetListDoctors({
    page: page,
    limit: 10,
    specialty_id: specialtyId,
    radius: selectedDistance.value,
    patient_address: debouncedPatientAddress,
    patient_lat: patientLatLng?.lat,
    patient_lng: patientLatLng?.lng
  });

  useEffect(() => {
    setPage(1);
    setDoctors([]);
    setHasMore(true);
    setLoading(false);
  }, [specialtyId]);

  useEffect(() => {
    if (data?.data?.result) {
      if (page === 1) {
        setDoctors(data.data.result);
      } else {
        setDoctors((prev) => [...prev, ...(data?.data?.result ?? [])]);
      }

      setHasMore(data.data.result.length === 10);
      setLoading(false);
    }
  }, [data, page]);

  const handleScroll = useCallback(() => {
    if (loading || !hasMore) return;

    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;

    if (scrollTop + clientHeight >= scrollHeight - 100) {
      setLoading(true);
      setPage((prev) => prev + 1);
    }
  }, [loading, hasMore]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const menuItems: MenuProps['items'] = distanceOptions.map((option) => ({
    key: option.key,
    label: option.label,
    onClick: () => {
      setSelectedDistance(option);
    }
  }));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value === '') {
      setPatientAddress('');
      setIsTyping(false);
      setShowLocationHistory(true);
      setPatientLatLng(null);
    } else {
      setIsTyping(true);
      setShowLocationHistory(false);
      setPatientAddress(e.target.value);
    }
  };

  const handleLocationSelect = (address: string) => {
    setPatientAddress(address);
    setPatientLatLng(null);
    form.setFieldsValue({ address });
    addToLocationHistory(address);
    setShowLocationHistory(false);
    setIsTyping(false);
  };

  useEffect(() => {
    const findInput = () => {
      return searchInputWrapperRef.current?.querySelector('input');
    };

    let inputElement = findInput();
    if (!inputElement) {
      const timeoutId = setTimeout(() => {
        inputElement = findInput();
        if (inputElement) {
          setupEventListeners(inputElement);
        }
      }, 100);
      return () => clearTimeout(timeoutId);
    }

    const setupEventListeners = (element: HTMLInputElement) => {
      const handleFocus = () => {
        if (!isTyping) {
          setShowLocationHistory(true);
        }
      };

      const handleBlur = () => {
        setTimeout(() => {
          if (!searchInputWrapperRef.current?.contains(document.activeElement)) {
            setShowLocationHistory(false);
          }
        }, 200);
      };

      element.addEventListener('focus', handleFocus);
      element.addEventListener('blur', handleBlur);

      return () => {
        element.removeEventListener('focus', handleFocus);
        element.removeEventListener('blur', handleBlur);
      };
    };

    return setupEventListeners(inputElement);
  }, [isTyping]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchInputWrapperRef.current && !searchInputWrapperRef.current.contains(event.target as Node)) {
        setShowLocationHistory(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button
          variant='outlined'
          onClick={() => navigate(ROUTES.HOME)}
          icon={<IconChevronLeft />}
          className={styles.backButton}
        >
          {formatMessage({ id: 'list_doctors_back_button' })}
        </Button>
        <h1 className={styles.title}>{formatMessage({ id: 'list_doctors_title' })}</h1>
      </div>

      <div className={styles.searchSection}>
        <div className={styles.infoBox}>{formatMessage({ id: 'list_doctors_info_box' })}</div>

        <Form form={form} className={styles.searchBar}>
          <Form.Item name='address' className={styles.searchInput}>
            <div ref={searchInputWrapperRef} className={styles.searchInputWrapper}>
              <GooglePlacesAutocomplete
                apiKey={GOOGLE_MAPS_API_KEY}
                style={{ width: '100%', height: '40px', padding: '8px 12px' }}
                onPlaceSelected={(place) => {
                  const address = place.formatted_address || '';
                  setPatientAddress(address);
                  form.setFieldsValue({ address });
                  addToLocationHistory(address);
                  setIsTyping(false);
                  setShowLocationHistory(false);
                }}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  handleInputChange(e);
                }}
                options={{
                  types: ['geocode'],
                  componentRestrictions: { country: 'vn' }
                }}
                placeholder={formatMessage({ id: 'list_doctors_search_placeholder' })}
                className={styles.searchInput}
                defaultValue={form.getFieldValue('address')}
                value={patientAddress}
              />
              {showLocationHistory && !patientAddress && !isTyping && (
                <LocationHistoryDropdown
                  onSelect={handleLocationSelect}
                  onClose={() => setShowLocationHistory(false)}
                  onSelectCurrentLocation={(lat, lng) => {
                    setPatientLatLng({ lat, lng });
                    setPatientAddress('Vị trí của tôi');
                  }}
                />
              )}
            </div>
          </Form.Item>
          <Dropdown menu={{ items: menuItems }} trigger={['click']} placement='bottomRight'>
            <Button variant='outlined' icon={<IconFilterOutlined />} className={styles.filterButton}>
              {selectedDistance.label}
            </Button>
          </Dropdown>
        </Form>
      </div>

      <div className={styles.doctorList}>
        {doctors.length === 0 && !isLoading && !loading ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyStateIcon}>
              <IconDoctor />
            </div>
            <h3 className={styles.emptyStateTitle}>{formatMessage({ id: 'list_doctors_empty_title' })}</h3>
            <p className={styles.emptyStateMessage}>{formatMessage({ id: 'list_doctors_empty_message' })}</p>
          </div>
        ) : (
          <>
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
            {(loading || isLoading) && (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <Spin size='large' />
              </div>
            )}

            {!hasMore && doctors.length > 0 && (
              <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>No more doctors to load.</div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
