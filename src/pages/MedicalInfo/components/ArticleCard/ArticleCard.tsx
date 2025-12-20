import { Card, Tag, Typography } from 'antd';
import type { FC } from 'react';
import { Link } from 'react-router-dom';

import type { Article } from '../../../../types/news';
import styles from './ArticleCard.module.scss';

export interface ArticleCardProps {
  article: Article;
}

const { Paragraph } = Typography;

export const ArticleCard: FC<ArticleCardProps> = ({ article }) => {
  return (
    <article className={styles.card} aria-labelledby={`article-title-${article.id}`}>
      <Card
        className={styles.cardInner}
        hoverable
        cover={
          <Link to={article.href} className={styles.coverLink}>
            <div className={styles.coverWrapper}>
              <img className={styles.coverImage} src={article.imageUrl} alt={article.title} />
            </div>
          </Link>
        }
      >
        {article.category ? (
          <div className={styles.categoryWrap}>
            <Tag className={styles.categoryTag}>{article.category}</Tag>
          </div>
        ) : null}
        <h3 id={`article-title-${article.id}`} className={styles.title}>
          <Link to={article.href} aria-label={article.title} className={styles.titleLink}>
            {article.title}
          </Link>
        </h3>
        <Paragraph className={styles.excerpt}>{article.excerpt}</Paragraph>
      </Card>
    </article>
  );
};

export default ArticleCard;
