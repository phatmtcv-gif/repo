import { Form, message } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React from 'react';

import { Button, Modal, Rate } from '@/components/ui';

import styles from './ModalWriteReview.module.scss';

interface ModalWriteReviewProps {
  open: boolean;
  onCancel: () => void;
  onSubmit?: (values: { rating: number; content: string }) => void;
  initialValues?: {
    rating?: number;
    content?: string;
  };
  isEditMode?: boolean;
}

type ReviewFormValues = {
  rating: number;
  content: string;
};

const ModalWriteReview = ({ open, onCancel, onSubmit, initialValues, isEditMode }: ModalWriteReviewProps) => {
  const [form] = Form.useForm<ReviewFormValues>();

  React.useEffect(() => {
    if (open && initialValues) {
      form.setFieldsValue({
        rating: initialValues.rating || 0,
        content: initialValues.content || ''
      });
    } else if (open) {
      form.resetFields();
    }
  }, [open, initialValues, form]);

  const handleSubmit = async (values: ReviewFormValues) => {
    if (!values.rating || values.rating === 0) {
      message.error('Vui lòng chọn đánh giá');
      return;
    }

    if (!values.content || values.content.trim() === '') {
      message.error('Vui lòng nhập đánh giá');
      return;
    }

    onSubmit?.({
      rating: values.rating,
      content: values.content.trim()
    });
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      open={open}
      onCancel={handleCancel}
      footer={null}
      closable={true}
      centered
      width={466}
      className={styles.modalWriteReview}
      title={<span className={styles.modalTitle}>{isEditMode ? 'Chỉnh sửa đánh giá' : 'Viết đánh giá'}</span>}
    >
      <Form form={form} layout='vertical' onFinish={handleSubmit} className={styles.form}>
        <Form.Item
          name='rating'
          label={<span className={styles.label}>Chất lượng dịch vụ</span>}
          className={`${styles.formItem} ${styles.formItemRating}`}
        >
          <Rate className={styles.rate} />
        </Form.Item>

        <Form.Item
          name='content'
          label={<span className={styles.label}>Viết đánh giá chất lượng dịch vụ</span>}
          className={styles.formItem}
          style={{ display: 'flex', flexDirection: 'column' }}
        >
          <TextArea
            rows={6}
            placeholder='VD: Dịch vụ khám chất lượng, Bác sĩ tư vấn nhiệt tình'
            className={styles.textArea}
            maxLength={1000}
          />
        </Form.Item>

        <div className={styles.buttonGroup}>
          <Button variant='outlined' buttonSize='large' onClick={handleCancel} className={styles.cancelButton}>
            Huỷ
          </Button>
          <Button variant='filled' buttonSize='large' htmlType='submit' className={styles.submitButton}>
            {isEditMode ? 'Cập nhật đánh giá' : 'Gửi đánh giá'}
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default ModalWriteReview;
