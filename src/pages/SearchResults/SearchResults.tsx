import { Card } from 'antd';
import { useIntl } from 'react-intl';

import { IconFile, IconPharmacy, IconSearch } from '@/assets/Icons';
import { Button, Tag } from '@/components/ui';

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

  return (
    <div className={styles.SearchResults}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          {formatMessage({ id: 'search_results_title', defaultMessage: 'Kết quả tìm kiếm' })}
        </h1>

        <Tag>{formatMessage({ id: 'search_results_tag', defaultMessage: 'Dị ứng hải sản hoặc mề đay cấp tính' })}</Tag>

        <Card className={styles.card}>
          <h2 className={styles.cardTitle}>
            {formatMessage({ id: 'search_results_card_title', defaultMessage: 'Mô tả triệu chứng ban đầu' })}
          </h2>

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
              id: 'search_results_disclaimer',
              defaultMessage: 'Nhận định sơ bộ (không thay thế chẩn đoán y tế)'
            })}
          </p>

          <Button variant='filled' size='large' icon={<IconSearch />} className={styles.primaryBtn} block>
            {formatMessage({ id: 'search_results_button', defaultMessage: 'Tìm bác sĩ tư vấn' })}
          </Button>

          <div className={styles.divider}>
            {formatMessage({ id: 'search_results_divider', defaultMessage: 'Hoặc' })}
          </div>

          <div className={styles.actions}>
            <Button variant='outlined' size='large' icon={<IconPharmacy />} className={styles.actionBtn}>
              {formatMessage({ id: 'search_results_pharmacy_button', defaultMessage: 'Tìm nhà thuốc gần nhất' })}
            </Button>
            <Button variant='outlined' size='large' icon={<IconFile />} className={styles.actionBtn}>
              {formatMessage({ id: 'search_results_article_button', defaultMessage: 'Đọc thêm bài viết' })}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
