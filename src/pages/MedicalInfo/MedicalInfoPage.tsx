import { Breadcrumb, Col, Pagination, Row, Typography } from 'antd';
import type { FC } from 'react';

import type { Article } from '../../types/article';
import styles from './MedicalInfoPage.module.scss';
import { ArticleCard } from './components/ArticleCard';

const { Title } = Typography;

export interface MedicalInfoPageProps {
  articles?: Article[];
  total?: number;
  page?: number;
  pageSize?: number;
  onPaginate?: (page: number, pageSize: number) => void;
}

const noop = (): void => undefined;

const defaultArticles: Article[] = [
  {
    id: '1',
    title: 'Tăng huyết áp – Nguyên nhân và cách kiểm soát',
    excerpt: 'Tăng huyết áp là bệnh mạn tính âm thầm nhưng có thể kiểm soát hiệu quả...',
    imageUrl: 'https://picsum.photos/seed/1/800/450',
    href: '#',
    category: 'Tim mạch'
  },
  {
    id: '2',
    title: 'Viêm gan B – Hiểu đúng để phòng tránh',
    excerpt: 'Viêm gan B là bệnh truyền nhiễm do virus HBV, gây viêm và tổn thương gan...',
    imageUrl: 'https://picsum.photos/seed/2/800/450',
    href: '/medical-info/viem-gan-b-hieu-dung-de-phong-tranh-va-song-khoe-cung-benh',
    category: 'Gan mật'
  },
  {
    id: '3',
    title: 'Hen phế quản – Nguyên nhân và điều trị an toàn',
    excerpt: 'Hen phế quản là bệnh viêm mạn tính khiến phế quản tăng phản ứng...',
    imageUrl: 'https://picsum.photos/seed/3/800/450',
    href: '#',
    category: 'Hô hấp'
  },
  {
    id: '4',
    title: 'Bệnh Nôn Ói – Đừng xem nhẹ!',
    excerpt: 'Nôn, ói không phải lúc nào cũng là bệnh, nhưng có thể là một cơ chế cảnh báo...',
    imageUrl: 'https://picsum.photos/seed/4/800/450',
    href: '#',
    category: 'Tiêu hóa'
  },
  {
    id: '5',
    title: 'Bệnh Dị Ứng – Khi hệ miễn dịch phản ứng quá mức',
    excerpt: 'Dị ứng xảy ra khi hệ miễn dịch của cơ thể phản ứng quá mức với chất lạ...',
    imageUrl: 'https://picsum.photos/seed/5/800/450',
    href: '#',
    category: 'Dị ứng - Miễn dịch'
  },
  {
    id: '6',
    title: 'Đau bụng – Hơn cả một cơn đau thông thường',
    excerpt: 'Đau bụng có thể xuất phát từ nhiều nguyên nhân khác nhau và liên quan đến...',
    imageUrl: 'https://picsum.photos/seed/6/800/450',
    href: '#',
    category: 'Tiêu hóa'
  },
  {
    id: '7',
    title: 'Đau Nửa Đầu (Migraine) – Hơn cả cơn đau đầu',
    excerpt: 'Migraine là một rối loạn đau đầu nguyên phát, đặc trưng bởi những cơn đau...',
    imageUrl: 'https://picsum.photos/seed/7/800/450',
    href: '#',
    category: 'Thần kinh'
  },
  {
    id: '8',
    title: 'Bệnh đau răng – Đừng xem thường!',
    excerpt: 'Đau răng là cảm giác khó chịu ở răng và các cấu trúc quanh răng...',
    imageUrl: 'https://picsum.photos/seed/8/800/450',
    href: '#',
    category: 'Răng - Hàm - Mặt'
  },
  {
    id: '9',
    title: 'Bệnh đau bụng – Chẩn đoán chính xác và điều trị hiệu quả',
    excerpt: 'Khi bạn đến gặp bác sĩ vì đau bụng, quá trình chẩn đoán sẽ không...',
    imageUrl: 'https://picsum.photos/seed/9/800/450',
    href: '#',
    category: 'Tiêu hóa'
  },
  {
    id: '10',
    title: 'Đau răng – Khi nào tự xử lý, khi nào đi khám?',
    excerpt: 'Khi cơn đau răng bất ngờ xuất hiện, việc đầu tiên là giữ bình tĩnh...',
    imageUrl: 'https://picsum.photos/seed/10/800/450',
    href: '#',
    category: 'Răng - Hàm - Mặt'
  }
];

const MedicalInfoPage: FC<MedicalInfoPageProps> = ({ articles, total, page, pageSize, onPaginate }) => {
  const articlesData = articles ?? defaultArticles;
  const totalCount = total ?? 120;
  const currentPage = page ?? 1;
  const currentPageSize = pageSize ?? 12;

  const handlePaginate = (p: number, ps: number): void => {
    (onPaginate ?? noop)(p, ps);
  };

  return (
    <div className={styles.layout}>
      <div className={styles.content} role='main'>
        <div className={styles.breadcrumbWrap}>
          <Breadcrumb className={styles.breadcrumb} items={[{ title: 'Trang chủ' }, { title: 'Thông tin y tế' }]} />
        </div>

        <Title level={2} className={styles.heading}>
          Thông tin y tế
        </Title>

        <section aria-label='Danh sách bài viết' className={styles.gridSection}>
          <Row className={styles.gridRow}>
            {articlesData.map((article) => (
              <Col key={article.id} className={styles.gridCol} xs={24} md={12} lg={8}>
                <ArticleCard article={article} />
              </Col>
            ))}
          </Row>
        </section>

        <div className={styles.paginationWrap}>
          <Pagination
            current={currentPage}
            pageSize={currentPageSize}
            total={totalCount}
            onChange={handlePaginate}
            showSizeChanger
          />
        </div>
      </div>
    </div>
  );
};

// defaultProps removed for React 19; defaults handled inside component

export default MedicalInfoPage;
