import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import localeData from 'dayjs/plugin/localeData';

import { Calendar, CalendarProps } from 'antd';
import locale from 'antd/es/date-picker/locale/vi_VN';
import React, { useState } from 'react';

import { IconArrowDown, IconArrowLeft, IconArrowRight } from '@/assets/Icons';

import Select from '../Select/Select';
import styles from './Calendar.module.scss';

dayjs.extend(localeData);
dayjs.locale('vi');

const viLocale = {
  ...locale,
  lang: {
    ...locale.lang,
    shortWeekDays: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']
  }
};

const CalendarCustom: React.FC<CalendarProps<Dayjs>> = (props) => {
  const { className, ...rest } = props;
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const [showDropdown, setShowDropdown] = useState(false);

  const onSelect = (value: Dayjs) => {
    setSelectedDate(value);
  };

  const dateCellRender = (value: Dayjs) => {
    const isSelected = selectedDate.isSame(value, 'day');
    return <div className={`${styles.dateCell} ${isSelected ? styles.selected : ''}`}>{value.date()}</div>;
  };

  const headerRender = (config: { value: Dayjs; onChange: (date: Dayjs) => void }) => {
    const { value, onChange } = config;
    const year = value.year();
    const month = value.month();

    const yearOptions = Array.from({ length: 20 }, (_, i) => {
      const y = year - 10 + i;
      return { label: y.toString(), value: y };
    });

    const monthOptions = value
      .localeData()
      .months()
      .map((label: string, index: number) => ({
        label: `Tháng ${index + 1}`,
        value: index
      }));

    const handleYearChange = (newYear: number) => {
      const newDate = value.clone().year(newYear);
      onChange(newDate);
    };

    const handleMonthChange = (newMonth: number) => {
      const newDate = value.clone().month(newMonth);
      onChange(newDate);
    };

    return (
      <div className={styles.header}>
        <div className={styles.monthButton} onClick={() => setShowDropdown((prev) => !prev)}>
          <span>
            Tháng {month + 1} {year}
          </span>
          <IconArrowDown />
        </div>

        {showDropdown && (
          <div className={styles.dropdown}>
            <Select
              size='small'
              value={month}
              options={monthOptions}
              onChange={handleMonthChange}
              style={{ width: '100%' }}
            />
            <Select
              size='small'
              value={year}
              options={yearOptions}
              onChange={handleYearChange}
              style={{ width: '100%' }}
            />
          </div>
        )}

        <div className={styles.nav}>
          <button onClick={() => onChange(value.subtract(1, 'month'))} className={styles.navBtn}>
            <IconArrowLeft />
          </button>
          <button onClick={() => onChange(value.add(1, 'month'))} className={styles.navBtn}>
            <IconArrowRight />
          </button>
        </div>
      </div>
    );
  };

  return (
    <Calendar
      fullscreen={false}
      locale={viLocale}
      headerRender={headerRender}
      fullCellRender={dateCellRender}
      onSelect={onSelect}
      className={`${styles.calendarWrapper} ${className}`}
      {...rest}
    />
  );
};

export default CalendarCustom;
