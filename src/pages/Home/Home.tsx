import { Button, Select } from 'antd';

import { doctorHoldingStethoscopeImg } from '@/assets/Icons';

import { EnvironmentOutlined } from '@ant-design/icons';

import styles from './Home.module.scss';

const { Option } = Select;

export default function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>
            Bác sĩ <span className={styles.highlight}>ỚI</span>
          </h1>
          <h2 className={styles.heroSubtitle}>đúng thầy đúng bệnh</h2>
        </div>

        <div className={styles.searchCard}>
          <div className={styles.searchHeader}>
            <EnvironmentOutlined className={styles.searchIcon} />
            <span className={styles.searchText}>Hãy cho chúng tôi biết bạn đang gặp vấn đề gì về sức khỏe?</span>
          </div>

          <div className={styles.searchForm}>
            <Select
              className={styles.select}
              placeholder='Tôi đau ở vùng này'
              suffixIcon={<span className={styles.arrow}>▼</span>}
              size='large'
            >
              <Option value='head'>Đầu</Option>
              <Option value='chest'>Ngực</Option>
              <Option value='stomach'>Bụng</Option>
              <Option value='back'>Lưng</Option>
            </Select>

            <Select
              className={styles.select}
              placeholder='Mô tả chi tiết'
              suffixIcon={<span className={styles.arrow}>▼</span>}
              size='large'
            >
              <Option value='mild'>Đau nhẹ</Option>
              <Option value='moderate'>Đau vừa</Option>
              <Option value='severe'>Đau nhiều</Option>
            </Select>

            <Button type='primary' size='large' className={styles.searchButton}>
              Tìm Bác sĩ
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.heroImage}>
        <img src={doctorHoldingStethoscopeImg} alt='Doctor' />
      </div>
    </section>
  );
}
