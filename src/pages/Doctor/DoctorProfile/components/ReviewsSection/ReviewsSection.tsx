import { Card } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { Rate } from '@/components/ui';

import styles from './ReviewsSection.module.scss';

type ReviewsSectionProps = {
  reviews: {
    name: string;
    date: string;
    comment: string;
    rating: number;
  }[];
};

const ReviewsSection = (props: ReviewsSectionProps) => {
  const { reviews } = props;
  const { formatMessage } = useIntl();

  return (
    <div className={styles.reviewsSection}>
      <h3 className={styles.sectionTitle}>{formatMessage({ id: 'feedback_of_user' })}</h3>
      <div className={styles.overallRating}>
        <div className={styles.ratingScore}>
          <span className={styles.score}>4/5</span>
          <Rate disabled defaultValue={4} className={styles.reviewRating} />
        </div>
        <span className={styles.totalReviews}>16 {formatMessage({ id: 'doctor_reviews' })}</span>
      </div>

      {reviews.map((review, index) => (
        <Card key={index} className={styles.reviewCard}>
          <div className={styles.reviewHeader}>
            <span className={styles.reviewerName}>{review.name}</span>
            <p className={styles.reviewComment}>{review.comment}</p>
            <Rate disabled defaultValue={review.rating} />
          </div>
          <div className={styles.reviewDate}>{review.date}</div>
        </Card>
      ))}
    </div>
  );
};

export default ReviewsSection;
