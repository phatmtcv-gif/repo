import { Breadcrumb, Button, Spin, Tag, Typography } from 'antd';
import type { FC } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, useParams } from 'react-router-dom';

import { useGetNewsBySlug } from '@/hooks/services/news/useNews';
import { ROUTES } from '@/utils';

import { ArrowLeftOutlined } from '@ant-design/icons';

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

  const getAbsoluteUrl = (path: string) => {
    if (typeof window === 'undefined') return path;
    const base = window.location.origin;
    return `${base}${path.startsWith('/') ? path : `/${path}`}`;
  };

  return (
    <>
      <Helmet>
        <title>{news.title} | Bác Sĩ Ơi</title>
        <meta name='description' content={news.short_description || news.title} />
        <link rel='canonical' href={getAbsoluteUrl(`${ROUTES.MEDICAL_INFO}/${news.slug}`)} />

        <meta property='og:type' content='article' />
        <meta property='og:title' content={news.title} />
        <meta property='og:description' content={news.short_description || news.title} />
        <meta property='og:url' content={getAbsoluteUrl(`${ROUTES.MEDICAL_INFO}/${news.slug}`)} />
        {news.thumbnail_image && <meta property='og:image' content={getAbsoluteUrl(news.thumbnail_image)} />}
        {news.category?.name && <meta property='article:section' content={news.category.name} />}
        {news.tags?.map((tag) => (
          <meta key={tag} property='article:tag' content={tag} />
        ))}

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:title' content={news.title} />
        <meta name='twitter:description' content={news.short_description || news.title} />
        {news.thumbnail_image && <meta name='twitter:image' content={getAbsoluteUrl(news.thumbnail_image)} />}
      </Helmet>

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

            {news.short_description && <Paragraph className={styles.excerpt}>{news.short_description}</Paragraph>}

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

            <div className={styles.articleContent} dangerouslySetInnerHTML={{ __html: news.content || '' }} />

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
    </>
  );
};

export default NewsDetailPage;
