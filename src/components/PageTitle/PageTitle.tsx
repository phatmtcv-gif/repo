import React from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { IconChevronLeft } from '@/assets/Icons';

import { Button } from '../ui';
import styles from './PageTitle.module.scss';

type PageTitleProps = {
  title: string;
};

const PageTitle = (props: PageTitleProps) => {
  const { title } = props;
  const navigate = useNavigate();
  const { formatMessage } = useIntl();

  return (
    <div className={styles.pageTile}>
      <Button
        variant='outlined'
        onClick={() => {
          navigate(-1);
        }}
        icon={<IconChevronLeft />}
        className={styles.backButton}
        style={{ width: 'auto', display: 'flex', alignItems: 'center' }}
      >
        {formatMessage({ id: 'list_doctors_back_button' })}
      </Button>
      <h1 className={styles.title}>{title}</h1>
    </div>
  );
};

export default PageTitle;
