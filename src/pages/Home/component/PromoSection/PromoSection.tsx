import React, { useState } from 'react';

import { superSaleImg } from '@/assets/images';

import styles from './PromoSection.module.scss';

const PromoSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const promoItems = [1, 2, 3];

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className={styles.promoSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Ưu đãi hấp dẫn chỉ có Bác sĩ ơi</h2>
        <h3 className={styles.sectionSubtitle}>được nhiều khách hàng lựa chọn</h3>
      </div>
      <div className={styles.promoGrid}>
        {promoItems.map((item) => (
          <div key={item} className={styles.promoCard}>
            <img src={superSaleImg} alt='superSaleImg' />
          </div>
        ))}
      </div>
      <div className={styles.carouselPagination}>
        {promoItems.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
            onClick={() => handleDotClick(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default PromoSection;
