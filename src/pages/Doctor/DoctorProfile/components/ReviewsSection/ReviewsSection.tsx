import { Card, message } from 'antd';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { IconEdit05 } from '@/assets/Icons';
import { useMeAtom } from '@/atoms';
import { Rate } from '@/components/ui';
import { useCheckMyReview, useCreateReview, useListReviews, useUpdateReview } from '@/hooks';
import { Review } from '@/types/review';
import { DATE_FORMATS, formatDate } from '@/utils';

import ModalWriteReview from '../ModalWriteReview';
import styles from './ReviewsSection.module.scss';

type ReviewsSectionProps = {
  doctorId: number;
  rating: number;
  totalReviews: number;
};

const ReviewsSection = (props: ReviewsSectionProps) => {
  const { meInfo } = useMeAtom();
  const { doctorId, rating, totalReviews } = props;
  const { formatMessage } = useIntl();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: reviewsData, refetchListReviews } = useListReviews({ doctor_id: doctorId });

  const { data: checkMyReviewData, refetchCheckMyReview } = useCheckMyReview({
    doctor_id: doctorId,
    role: meInfo?.role
  });
  const { createReview } = useCreateReview();
  const { updateReview } = useUpdateReview();

  const myReview = checkMyReviewData?.data?.my_review;
  const isCanReview = checkMyReviewData?.data?.is_can_review ?? false;
  const isCanEditReview = checkMyReviewData?.data?.is_can_edit_review ?? false;
  const appointmentId = checkMyReviewData?.data?.appointment_id;

  useEffect(() => {
    if (reviewsData?.data?.results) {
      setReviews(reviewsData.data.results);
    }
  }, [reviewsData?.data?.results]);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmitReview = async (values: { rating: number; content: string }) => {
    if (!appointmentId && !myReview) {
      message.error('Không tìm thấy thông tin cuộc hẹn');
      return;
    }

    try {
      if (myReview) {
        // Update existing review
        await updateReview({
          id: myReview.id,
          content: values.content,
          rating: values.rating,
          is_anonymous: false
        });
        message.success('Đánh giá đã được cập nhật thành công');
      } else {
        // Create new review
        await createReview({
          appointment_id: appointmentId!,
          content: values.content,
          rating: values.rating,
          is_anonymous: false
        });
        message.success('Đánh giá đã được gửi thành công');
      }
      setIsModalOpen(false);
      await Promise.all([refetchListReviews(), refetchCheckMyReview()]);
    } catch {
      message.error(
        myReview ? 'Cập nhật đánh giá thất bại. Vui lòng thử lại.' : 'Gửi đánh giá thất bại. Vui lòng thử lại.'
      );
    }
  };

  return (
    <div className={styles.reviewsSection}>
      <div className={styles.sectionTitleContainer}>
        <h3 className={styles.sectionTitle}>{formatMessage({ id: 'feedback_of_user' })}</h3>
        {(isCanReview || (isCanEditReview && myReview)) && (
          <div className={styles.sectionTitleActions} onClick={handleOpenModal}>
            <IconEdit05 />
            <span>Viết đánh giá</span>
          </div>
        )}
      </div>
      <div className={styles.overallRating}>
        <div className={styles.ratingScore}>
          <span className={styles.score}>{rating}/5</span>
          <Rate disabled defaultValue={rating} className={styles.reviewRating} />
        </div>
        <span className={styles.totalReviews}>
          {totalReviews} {formatMessage({ id: 'doctor_reviews' })}
        </span>
      </div>

      {reviews?.length > 0 &&
        reviews?.map((review, index) => (
          <Card key={index} className={styles.reviewCard}>
            <div className={styles.reviewHeader}>
              <span className={styles.reviewerName}>{review.patient_name}</span>
              <p className={styles.reviewComment}>"{review.content}"</p>
              <Rate disabled defaultValue={review.rating} />
            </div>
            <div className={styles.reviewDate}>{formatDate(review.created_at, DATE_FORMATS.MONTH_YEAR)}</div>
          </Card>
        ))}

      <ModalWriteReview
        open={isModalOpen}
        onCancel={handleCloseModal}
        onSubmit={handleSubmitReview}
        initialValues={
          myReview
            ? {
                rating: myReview.rating,
                content: myReview.content
              }
            : undefined
        }
        isEditMode={!!myReview}
      />
    </div>
  );
};

export default ReviewsSection;
