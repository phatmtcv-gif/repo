import { Breadcrumb, Col, Pagination, Row, Spin, Typography } from 'antd';
import { useMemo, useState } from 'react';
import type { FC } from 'react';

import { useGetListNews } from '@/hooks/services/news/useNews';
import type { Article } from '@/types/news';
import { ROUTES } from '@/utils';

import styles from './MedicalInfoPage.module.scss';
import { ArticleCard } from './components/ArticleCard';

const { Title } = Typography;

const MedicalInfoPage: FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const { data, isLoading } = useGetListNews({
    page: currentPage,
    limit: pageSize,
    status: 'published',
    visibility: true,
    is_approved: true
  });

  const articles: Article[] = useMemo(() => {
    if (!data?.data?.result) return [];
    return data.data.result.map((news) => ({
      id: news.id.toString(),
      title: news.title,
      excerpt: news.short_description || '',
      imageUrl: news.thumbnail_image || '',
      href: `${ROUTES.MEDICAL_INFO}/${news.slug}`,
      category: news.category?.name
    }));
  }, [data]);

  const totalCount = data?.data?.pagination?.total || 0;

  const handlePaginate = (page: number, size: number): void => {
    setCurrentPage(page);
    setPageSize(size);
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

        {isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
            <Spin size='large' />
          </div>
        ) : (
          <>
            <section aria-label='Danh sách bài viết' className={styles.gridSection}>
              <Row className={styles.gridRow}>
                {articles.length > 0 ? (
                  articles.map((article) => (
                    <Col key={article.id} className={styles.gridCol} xs={24} md={12} lg={8}>
                      <ArticleCard article={article} />
                    </Col>
                  ))
                ) : (
                  <Col span={24}>
                    <div style={{ textAlign: 'center', padding: '40px' }}>
                      <Typography.Text type='secondary'>Không có bài viết nào</Typography.Text>
                    </div>
                  </Col>
                )}
              </Row>
            </section>

            {totalCount > 0 && (
              <div className={styles.paginationWrap}>
                <Pagination
                  current={currentPage}
                  pageSize={pageSize}
                  total={totalCount}
                  onChange={handlePaginate}
                  showSizeChanger
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// defaultProps removed for React 19; defaults handled inside component

export default MedicalInfoPage;
