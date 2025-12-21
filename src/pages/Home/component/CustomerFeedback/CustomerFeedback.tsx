import React, { useState } from 'react';

import styles from './CustomerFeedback.module.scss';

interface Feedback {
  id: number;
  content: string;
  customerName: string;
  customerImage: string;
}

const feedbackData: Feedback[] = [
  {
    id: 1,
    content:
      'Trước đây mỗi lần đưa con đi khám là một lần lo lắng vì phải chờ đợi rất lâu. Từ khi biết bacsiOI và đặt lịch trước, mọi thứ nhẹ nhàng hơn hẳn. Quy trình nhanh gọn, bác sĩ khám kỹ, tôi thật sự yên tâm khi cho con tái khám tại đây.',
    customerName: 'Chị Nguyễn Thị Lan Anh',
    customerImage: 'https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/1765384364_Jeon-Mi-Do.jpeg'
  },
  {
    id: 2,
    content:
      'Dịch vụ đặt lịch khám rất tiện lợi và nhanh chóng. Bác sĩ tận tâm, chu đáo trong việc tư vấn và điều trị. Tôi rất hài lòng với trải nghiệm này.',
    customerName: 'Anh Trần Văn Nam',
    customerImage: 'https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/1765384364_Jeon-Mi-Do.jpeg'
  },
  {
    id: 3,
    content:
      'BacsiOI giúp tôi tiết kiệm rất nhiều thời gian. Không còn phải xếp hàng chờ đợi, mọi thứ đều được sắp xếp một cách chuyên nghiệp và khoa học.',
    customerName: 'Chị Phạm Thu Hà',
    customerImage: 'https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/1765384364_Jeon-Mi-Do.jpeg'
  }
];

const CustomerFeedback = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className={styles.customerFeedbackSection}>
      <h2 className={styles.title}>Cảm nhận từ phía khách hàng</h2>
      <div className={styles.quoteIcon}>
        <svg width='50' height='36' viewBox='0 0 50 36' fill='none' xmlns='http://www.w3.org/2000/svg'>
          <path
            d='M12.672 35.328C10.2827 35.328 8.10667 34.7307 6.14401 33.536C4.26667 32.256 2.77334 30.5493 1.66401 28.416C0.554672 26.1973 5.24521e-06 23.68 5.24521e-06 20.864C5.24521e-06 18.6453 0.469339 16.4693 1.40801 14.336C2.34667 12.2027 3.62667 10.1973 5.248 8.31998C6.95467 6.44265 8.91734 4.77866 11.136 3.32799C13.3547 1.87732 15.744 0.767985 18.304 -1.52588e-05L23.168 5.88799C19.84 7.42399 17.1093 9.17332 14.976 11.136C12.8427 13.0987 11.776 14.8053 11.776 16.256C11.776 17.3653 12.2453 18.3467 13.184 19.2C14.1227 20.0533 14.976 20.8213 15.744 21.504C17.6213 23.04 18.8587 24.32 19.456 25.344C20.1387 26.368 20.48 27.4347 20.48 28.544C20.48 30.592 19.7547 32.256 18.304 33.536C16.8533 34.7307 14.976 35.328 12.672 35.328ZM39.168 35.328C36.7787 35.328 34.6027 34.7307 32.64 33.536C30.7627 32.256 29.2693 30.5493 28.16 28.416C27.0507 26.1973 26.496 23.68 26.496 20.864C26.496 18.6453 26.9653 16.4693 27.904 14.336C28.8427 12.2027 30.1227 10.1973 31.744 8.31998C33.4507 6.44265 35.4133 4.77866 37.632 3.32799C39.8507 1.87732 42.24 0.767985 44.8 -1.52588e-05L49.664 5.88799C46.336 7.42399 43.6053 9.17332 41.472 11.136C39.3387 13.0987 38.272 14.8053 38.272 16.256C38.272 17.3653 38.7413 18.3467 39.68 19.2C40.6187 20.0533 41.472 20.8213 42.24 21.504C44.1173 23.04 45.3547 24.32 45.952 25.344C46.6347 26.368 46.976 27.4347 46.976 28.544C46.976 30.592 46.2507 32.256 44.8 33.536C43.3493 34.7307 41.472 35.328 39.168 35.328Z'
            fill='#0050FF'
          />
        </svg>
      </div>

      <div className={styles.feedbackContainer}>
        <div className={styles.feedbackCard}>
          <p className={styles.feedbackText}>{feedbackData[currentIndex].content}</p>
          <div className={styles.customerInfo}>
            <img
              src={feedbackData[currentIndex].customerImage}
              alt={feedbackData[currentIndex].customerName}
              className={styles.customerImage}
            />
            <p className={styles.customerName}>{feedbackData[currentIndex].customerName}</p>
          </div>
        </div>
        <div className={styles.pagination}>
          {feedbackData.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
              onClick={() => handleDotClick(index)}
              aria-label={`Go to feedback ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerFeedback;
