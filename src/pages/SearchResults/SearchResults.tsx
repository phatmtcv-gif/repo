import { Card } from 'antd';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { IconFile, IconPharmacy, IconSearch } from '@/assets/Icons';
import { Button, Tag } from '@/components/ui';
import { ROUTES } from '@/utils';

import styles from './SearchResults.module.scss';

const symptoms = [
  {
    label: 'Triệu chứng chính',
    value: 'Ngạt mũi, hắt hơi liên tục, chảy nước mũi trong'
  },
  {
    label: 'Vị trí xuất hiện vấn đề',
    value: 'Mũi, vùng xoang'
  },
  {
    label: 'Thời điểm khởi phát',
    value: 'Xuất hiện sau khi tiếp xúc với bụi phấn hoa, lông thú; kéo dài đến hiện tại'
  },
  {
    label: 'Triệu chứng đi kèm',
    value: 'Ngứa mũi, mắt đỏ chảy nước mắt'
  },
  {
    label: 'Lịch sử khám chữa bệnh',
    value: 'Chưa có thông tin',
    italic: true
  },
  {
    label: 'Thuốc đang điều trị',
    value: 'Chưa có thông tin',
    italic: true
  }
];

export default function SearchResults() {
  const { formatMessage } = useIntl();
  const navigate = useNavigate();

  const handleFindDoctorAdvice = () => {
    navigate(ROUTES.LIST_DOCTORS);
  };

  return (
    <div className={styles.SearchResults}>
      <div className={styles.container}>
        <h1 className={styles.title}>{formatMessage({ id: 'search_results_title' })}</h1>

        <Tag>{formatMessage({ id: 'search_results_tag' })}</Tag>

        <Card className={styles.card}>
          <h2 className={styles.cardTitle}>{formatMessage({ id: 'search_results_card_title' })}</h2>

          <div className={styles.symptoms}>
            {symptoms.map((symptom, index) => (
              <div key={index} className={styles.symptomRow}>
                <div className={styles.symptomLabel}>{symptom.label}</div>
                <div className={`${styles.symptomValue} ${symptom.italic ? styles.italic : ''}`}>{symptom.value}</div>
              </div>
            ))}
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
