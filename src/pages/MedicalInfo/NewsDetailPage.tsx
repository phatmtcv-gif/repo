import { Breadcrumb, Button, Spin, Tag, Typography } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import type { FC } from 'react';

import { useGetNewsBySlug } from '@/hooks/services/news/useNews';
import { ROUTES } from '@/utils';

import styles from './NewsDetailPage.module.scss';

const { Title, Paragraph } = Typography;

const NewsDetailPage: FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data, isLoading, error } = useGetNewsBySlug(slug || '');

  const news = data?.data;

  if (isLoading) {
    return (
      <div className={styles.layout}>
        <div className={styles.content}>
          <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
            <Spin size='large' />
          </div>
        </div>
      </div>
    );
  }

  if (error || !news) {
    return (
      <div className={styles.layout}>
        <div className={styles.content}>
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Typography.Text type='danger'>Không tìm thấy bài viết</Typography.Text>
            <br />
            <Button type='primary' onClick={() => navigate(ROUTES.MEDICAL_INFO)} style={{ marginTop: '16px' }}>
              Quay lại danh sách
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return '';
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    } catch {
      return '';
    }
  };

  return (
    <div className={styles.layout}>
      <div className={styles.content} role='main'>
        <div className={styles.breadcrumbWrap}>
          <Breadcrumb
            className={styles.breadcrumb}
            items={[
              { title: 'Trang chủ' },
              { title: 'Thông tin y tế', href: ROUTES.MEDICAL_INFO },
              { title: news.title }
            ]}
          />
        </div>

        <Button
          type='text'
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(ROUTES.MEDICAL_INFO)}
          className={styles.backButton}
          aria-label='Quay lại'
        >
          Quay lại
        </Button>

        <article className={styles.article}>
          {news.category && (
            <div className={styles.categoryWrap}>
              <Tag className={styles.categoryTag}>{news.category.name}</Tag>
            </div>
          )}

          <Title level={1} className={styles.title}>
            {news.title}
          </Title>

          {news.short_description && (
            <Paragraph className={styles.excerpt}>{news.short_description}</Paragraph>
          )}

          <div className={styles.meta}>
            {news.author && (
              <span className={styles.metaItem}>
                <strong>Tác giả:</strong> {news.author.full_name}
              </span>
            )}
            {news.published_at && (
              <span className={styles.metaItem}>
                <strong>Ngày đăng:</strong> {formatDate(news.published_at)}
              </span>
            )}
          </div>

          {news.thumbnail_image && (
            <div className={styles.imageWrapper}>
              <img src={news.thumbnail_image} alt={news.title} className={styles.featuredImage} />
            </div>
          )}

          <div
            className={styles.articleContent}
            dangerouslySetInnerHTML={{ __html: news.content || '' }}
          />

          {news.tags && news.tags.length > 0 && (
            <div className={styles.tags}>
              <strong>Tags: </strong>
              {news.tags.map((tag, index) => (
                <Tag key={index} className={styles.tag}>
                  {tag}
                </Tag>
              ))}
            </div>
          )}
        </article>
      </div>
    </div>
  );
};

export default NewsDetailPage;

