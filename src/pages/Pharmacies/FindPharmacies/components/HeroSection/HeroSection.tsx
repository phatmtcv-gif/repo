import styles from './HeroSection.module.scss';

export default function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>Thăm khám bệnh</h1>
            <p className={styles.heroDescription}>Tìm địa chỉ gần bạn nhất và tiến hành thăm khám bênh</p>
          </div>
        </div>
      </div>
    </section>
  );
}
