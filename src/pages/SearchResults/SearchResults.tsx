import { Card } from 'antd';
import { useIntl } from 'react-intl';
import { useLocation, useNavigate } from 'react-router-dom';

import { IconFile, IconPharmacy, IconSearch } from '@/assets/Icons';
import { Button, Tag } from '@/components/ui';
import { ROUTES, departmentsDataJson } from '@/utils';

import styles from './SearchResults.module.scss';

export default function SearchResults() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const { formatMessage } = useIntl();
  const navigate = useNavigate();

  const dept = queryParams.get('dept');
  const symptom = queryParams.get('symptom');

  const currentDept = departmentsDataJson.find((d) => d.value === dept);
  const currentSymptom = currentDept?.symptoms.find((s) => s.id === symptom);

  const handleFindDoctorAdvice = () => {
    navigate(ROUTES.LIST_DOCTORS + location.search);
  };

  return (
    <div className={styles.SearchResults}>
      <div className={styles.container}>
        <h1 className={styles.title}>{formatMessage({ id: 'search_results_title' })}</h1>

        <Tag>{currentDept?.label}</Tag>

        <Card className={styles.card}>
          <h2 className={styles.cardTitle}>{formatMessage({ id: 'search_results_card_title' })}</h2>

          <div className={styles.symptoms}>
            <div className={styles.symptomRow}>
              <div className={styles.symptomLabel}>Triệu chứng chính</div>
              <div className={styles.symptomValue}>{currentSymptom?.name}</div>
            </div>
            <div className={styles.symptomRow}>
              <div className={styles.symptomLabel}>Vị trí xuất hiện vấn đề</div>
              <div className={`${styles.symptomValue} ${styles.italic}`}>Chưa có thông tin</div>
            </div>
            <div className={styles.symptomRow}>
              <div className={styles.symptomLabel}>Thời điểm khởi phát</div>
              <div className={`${styles.symptomValue} ${styles.italic}`}>Chưa có thông tin</div>
            </div>
            <div className={styles.symptomRow}>
              <div className={styles.symptomLabel}>Triệu chứng đi kèm</div>
              <div className={styles.symptomValue}>{currentSymptom?.description}</div>
            </div>
            <div className={styles.symptomRow}>
              <div className={styles.symptomLabel}>Lịch sử khám chữa bệnh</div>
              <div className={`${styles.symptomValue} ${styles.italic}`}>Chưa có thông tin</div>
            </div>
            <div className={styles.symptomRow}>
              <div className={styles.symptomLabel}>Thuốc đang điều trị</div>
              <div className={`${styles.symptomValue} ${styles.italic}`}>Chưa có thông tin</div>
            </div>
          </div>

          <p className={styles.disclaimer}>
            {formatMessage({
              id: 'search_results_disclaimer'
            })}
          </p>

          <Button
            variant='filled'
            size='large'
            icon={<IconSearch />}
            className={styles.primaryBtn}
            onClick={handleFindDoctorAdvice}
            block
          >
            {formatMessage({ id: 'search_results_button' })}
          </Button>

          <div className={styles.divider}>{formatMessage({ id: 'search_results_divider' })}</div>

          <div className={styles.actions}>
            <Button variant='outlined' size='large' icon={<IconPharmacy />} className={styles.actionBtn}>
              {formatMessage({ id: 'search_results_pharmacy_button' })}
            </Button>
            <Button variant='outlined' size='large' icon={<IconFile />} className={styles.actionBtn}>
              {formatMessage({ id: 'search_results_article_button' })}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
