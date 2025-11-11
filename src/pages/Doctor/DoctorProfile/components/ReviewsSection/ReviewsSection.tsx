import { Card, Checkbox, Form, message } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { useMeAtom } from '@/atoms';
import { Button, Modal, Rate } from '@/components/ui';
import { useCheckMyReview, useCreateReview, useDeleteReview, useListReviews, useUpdateReview } from '@/hooks';
import { Review } from '@/types/review';
import { DATE_FORMATS, formatDate } from '@/utils';

import styles from './ReviewsSection.module.scss';

type ReviewsSectionProps = {
  doctorId: number;
  rating: number;
  totalReviews: number;
};

type ReviewFormValues = {
  content: string;
  rating: number;
  is_anonymous: boolean;
};

const ReviewsSection = (props: ReviewsSectionProps) => {
  const { meInfo } = useMeAtom();
  const { doctorId, rating, totalReviews } = props;
  const { formatMessage } = useIntl();
  const [form] = Form.useForm<ReviewFormValues>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const { data: reviewsData, refetchListReviews } = useListReviews({ doctor_id: doctorId });

  const { data: checkMyReviewData, refetchCheckMyReview } = useCheckMyReview({
    doctor_id: doctorId,
    role: meInfo?.role
  });
  const { createReview, isLoading: isCreating } = useCreateReview();
  const { updateReview, isLoading: isUpdating } = useUpdateReview();
  const { deleteReview, isLoading: isDeleting } = useDeleteReview();

  const myReview = checkMyReviewData?.data?.my_review;
  const isCanReview = checkMyReviewData?.data?.is_can_review ?? false;
  const isCanEditReview = checkMyReviewData?.data?.is_can_edit_review ?? false;
  const appointmentId = checkMyReviewData?.data?.appointment_id;

  useEffect(() => {
    if (reviewsData?.data?.results) {
      setReviews(reviewsData.data.results);
    }
  }, [reviewsData?.data?.results]);

  useEffect(() => {
    if (myReview && !isEditing) {
      form.setFieldsValue({
        rating: myReview.rating,
        content: myReview.content,
        is_anonymous: myReview.is_anonymous
      });
    } else if (!myReview && !isEditing) {
      form.resetFields();
    }
  }, [myReview, isEditing, form]);

  const handleSubmit = async (values: ReviewFormValues) => {
    if (!values.rating) {
      message.error('Vui lòng chọn đánh giá');
      return;
    }

    if (!appointmentId) {
      message.error('Không tìm thấy thông tin cuộc hẹn');
      return;
    }

    setIsSubmitting(true);
    try {
      if (isEditing && myReview) {
        await updateReview({
          id: myReview.id,
          content: values.content,
          rating: values.rating,
          is_anonymous: values.is_anonymous || false
        });
        message.success('Đánh giá đã được cập nhật thành công');
        setIsEditing(false);
      } else {
        await createReview({
          appointment_id: appointmentId,
          content: values.content,
          rating: values.rating,
          is_anonymous: values.is_anonymous || false
        });
        message.success('Đánh giá đã được gửi thành công');
      }
      form.resetFields();
      await Promise.all([refetchListReviews(), refetchCheckMyReview()]);
    } catch {
      message.error(
        isEditing ? 'Cập nhật đánh giá thất bại. Vui lòng thử lại.' : 'Gửi đánh giá thất bại. Vui lòng thử lại.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = () => {
    if (myReview) {
      setIsEditing(true);
      form.setFieldsValue({
        rating: myReview.rating,
        content: myReview.content,
        is_anonymous: myReview.is_anonymous
      });
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    if (myReview) {
      form.setFieldsValue({
        rating: myReview.rating,
        content: myReview.content,
        is_anonymous: myReview.is_anonymous
      });
    } else {
      form.resetFields();
    }
  };

  const handleDelete = () => {
    if (!myReview) {
      console.warn('No review to delete');
      return;
    }
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (!myReview) return;

    try {
      await deleteReview({ id: myReview.id });
      message.success('Đánh giá đã được xóa thành công');
      form.resetFields();
      setIsEditing(false);
      setIsDeleteModalOpen(false);
      await Promise.all([refetchListReviews(), refetchCheckMyReview()]);
    } catch (error) {
      console.error('Delete review error:', error);
      message.error('Xóa đánh giá thất bại. Vui lòng thử lại.');
    }
  };

  return (
    <div className={styles.reviewsSection}>
      <h3 className={styles.sectionTitle}>{formatMessage({ id: 'feedback_of_user' })}</h3>
      <div className={styles.overallRating}>
        <div className={styles.ratingScore}>
          <span className={styles.score}>{rating}/5</span>
          <Rate disabled defaultValue={rating} className={styles.reviewRating} />
        </div>
        <span className={styles.totalReviews}>
          {totalReviews} {formatMessage({ id: 'doctor_reviews' })}
        </span>
      </div>

      {(isCanReview || (isCanEditReview && myReview)) && (
        <Card className={styles.reviewFormCard}>
          <h4 className={styles.formTitle}>{isEditing ? 'Chỉnh sửa đánh giá' : 'Viết đánh giá'}</h4>
          <Form form={form} layout='vertical' onFinish={handleSubmit}>
            <Form.Item
              name='rating'
              label='Đánh giá'
              rules={[
                {
                  required: true,
                  message: 'Vui lòng chọn đánh giá'
                }
              ]}
              className={styles.formItem}
            >
              <Rate className={styles.formRating} />
            </Form.Item>

            <Form.Item
              name='content'
              label='Nhận xét'
              rules={[
                { required: true, message: 'Vui lòng nhập nhận xét' },
                {
                  max: 1000,
                  message: 'Nhận xét không được vượt quá 1000 ký tự'
                }
              ]}
              className={styles.formItem}
            >
              <TextArea
                rows={4}
                placeholder='Nhập nhận xét của bạn...'
                className={styles.textArea}
                maxLength={1000}
                showCount
              />
            </Form.Item>

            <Form.Item name='is_anonymous' valuePropName='checked' className={styles.formItem}>
              <Checkbox className={styles.anonymousCheckbox}>Gửi ẩn danh</Checkbox>
            </Form.Item>

            <Form.Item className={styles.formItem}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Button
                  variant='filled'
                  buttonSize='large'
                  htmlType='submit'
                  loading={isSubmitting || isCreating || isUpdating}
                  className={styles.submitButton}
                >
                  {isEditing ? 'Cập nhật đánh giá' : 'Gửi đánh giá'}
                </Button>
                {isEditing && (
                  <Button
                    variant='outlined'
                    buttonSize='large'
                    onClick={handleCancelEdit}
                    disabled={isSubmitting || isCreating || isUpdating}
                    style={{ width: 'auto' }}
                  >
                    Hủy
                  </Button>
                )}
                {isCanEditReview && myReview && !isEditing && (
                  <>
                    <Button
                      variant='outlined'
                      buttonSize='large'
                      onClick={handleEdit}
                      disabled={isSubmitting || isCreating || isUpdating || isDeleting}
                      style={{ width: 'auto' }}
                    >
                      Chỉnh sửa
                    </Button>
                    <Button
                      variant='outlined'
                      buttonSize='large'
                      onClick={handleDelete}
                      loading={isDeleting}
                      disabled={isSubmitting || isCreating || isUpdating}
                      htmlType='button'
                      style={{ color: '#ff4d4f', borderColor: '#ff4d4f', width: 'auto' }}
                    >
                      Xóa
                    </Button>
                  </>
                )}
              </div>
            </Form.Item>
          </Form>
        </Card>
      )}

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

      <Modal
        title='Xác nhận xóa đánh giá'
        open={isDeleteModalOpen}
        onCancel={handleCloseDeleteModal}
        onOk={handleConfirmDelete}
        okText='Xóa'
        cancelText='Hủy'
        okType='danger'
        centered
        width={500}
        maskClosable={true}
        confirmLoading={isDeleting}
      >
        <div>
          <p>Bạn có chắc chắn muốn xóa đánh giá này? Hành động này không thể hoàn tác.</p>
        </div>
      </Modal>
    </div>
  );
};

export default ReviewsSection;
