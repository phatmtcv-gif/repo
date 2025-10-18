import { Card, Rate } from 'antd';
import React from 'react';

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

  return (
    <div className={styles.reviewsSection}>
      <h3 className={styles.sectionTitle}>Đánh giá của người dùng</h3>
      <div className={styles.overallRating}>
        <div className={styles.ratingScore}>
          <span className={styles.score}>4/5</span>
          <Rate disabled defaultValue={4} />
        </div>
        <span className={styles.totalReviews}>16 đánh giá</span>
      </div>

      {reviews.map((review, index) => (
        <Card key={index} className={styles.reviewCard}>
          <div className={styles.reviewHeader}>
            <span className={styles.reviewerName}>{review.name}</span>
            <p className={styles.reviewComment}>{review.comment}</p>
            <Rate disabled defaultValue={review.rating} className={styles.reviewRating} />
          </div>
          <div className={styles.reviewDate}>{review.date}</div>
        </Card>
      ))}
    </div>
  );
};

export default ReviewsSection;
