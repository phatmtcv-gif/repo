import { Dropdown, Form, Input } from 'antd';
import type { MenuProps } from 'antd';
import { useState } from 'react';
import { useIntl } from 'react-intl';
import { useLocation, useNavigate } from 'react-router-dom';

import { IconChevronLeft, IconFilterOutlined } from '@/assets/Icons';
import { Button } from '@/components/ui';
import { useGetListDoctors } from '@/hooks';
import { ROUTES } from '@/utils';

import { DoctorCard } from '../components';
import styles from './ListDoctors.module.scss';

const distanceOptions = [
  { key: '0.5', label: '<0.5 km', value: 0.5 },
  { key: '1', label: '<1 km', value: 1 },
  { key: '1.5', label: '<1.5 km', value: 1.5 },
  { key: '2', label: '<2 km', value: 2 },
  { key: '2.5', label: '<2.5 km', value: 2.5 },
  { key: '3', label: '<3 km', value: 3 },
  { key: '4', label: '<4 km', value: 4 }
];

export default function DoctorList() {
  const { formatMessage } = useIntl();
  const [selectedDistance, setSelectedDistance] = useState('<0.5 km');
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const location = useLocation();

  const { data } = useGetListDoctors();

  const menuItems: MenuProps['items'] = distanceOptions.map((option) => ({
    key: option.key,
    label: option.label,
    onClick: () => {
      setSelectedDistance(option.label);
    }
  }));

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button
          variant='outlined'
          onClick={() => navigate(ROUTES.SEARCH_RESULTS + location.search)}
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
            <Input
              placeholder={formatMessage({ id: 'list_doctors_search_placeholder' })}
              className={styles.searchInput}
            />
          </Form.Item>
          <Dropdown menu={{ items: menuItems }} trigger={['click']} placement='bottomRight'>
            <Button variant='outlined' icon={<IconFilterOutlined />} className={styles.filterButton}>
              {selectedDistance}
            </Button>
          </Dropdown>
        </Form>
      </div>

      <div className={styles.doctorList}>
        {data?.data?.result.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}
