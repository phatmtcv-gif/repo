import { Avatar, Button, Card, Col, Divider, Row, Space, Tag } from 'antd';

import { CalendarOutlined, EditOutlined, EnvironmentOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';

import styles from './ProfileInfo.module.scss';

export default function ProfileInfo() {
  const profileData = {
    name: 'PGS. TS Trần Minh Tín',
    title: 'Phó Giáo sư, Tiến sĩ',
    specialty: 'Tim mạch',
    email: 'tran.minh.tin@hospital.com',
    phone: '+84 912 345 678',
    address: 'Bệnh viện Đại học Y Dược TP.HCM',
    joinDate: '2015',
    experience: '15+ năm',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PGS',
    bio: 'Chuyên gia tim mạch với kinh nghiệm hơn 15 năm trong lĩnh vực chẩn đoán và điều trị các bệnh tim mạch.',
    qualifications: ['Bác sĩ Nội khoa', 'Chuyên khoa Tim mạch', 'Tiến sĩ Y học'],
    languages: ['Tiếng Việt', 'Tiếng Anh', 'Tiếng Pháp']
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Thông tin tài khoản</h1>
        <Button type='primary' icon={<EditOutlined />}>
          Chỉnh sửa hồ sơ
        </Button>
      </div>

      {/* Profile Header Card */}
      <Card className={styles.profileCard}>
        <Row gutter={[32, 32]} align='middle'>
          <Col xs={24} sm={6} className={styles.avatarSection}>
            <Avatar size={120} src={profileData.avatar} className={styles.avatar} />
            <Tag color='blue' className={styles.badge}>
              {profileData.title}
            </Tag>
          </Col>

          <Col xs={24} sm={18}>
            <div className={styles.profileHeader}>
              <h2 className={styles.name}>{profileData.name}</h2>
              <p className={styles.specialty}>{profileData.specialty}</p>
              <p className={styles.bio}>{profileData.bio}</p>

              <Space size='large' className={styles.contactInfo}>
                <span>
                  <MailOutlined className={styles.icon} />
                  {profileData.email}
                </span>
                <span>
                  <PhoneOutlined className={styles.icon} />
                  {profileData.phone}
                </span>
              </Space>
            </div>
          </Col>
        </Row>
      </Card>

      {/* Details Section */}
      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <Card title='Thông tin cơ bản' className={styles.detailCard}>
            <div className={styles.infoRow}>
              <span className={styles.label}>Địa chỉ:</span>
              <span className={styles.value}>
                <EnvironmentOutlined className={styles.icon} />
                {profileData.address}
              </span>
            </div>
            <Divider />
            <div className={styles.infoRow}>
              <span className={styles.label}>Năm tham gia:</span>
              <span className={styles.value}>
                <CalendarOutlined className={styles.icon} />
                {profileData.joinDate}
              </span>
            </div>
            <Divider />
            <div className={styles.infoRow}>
              <span className={styles.label}>Kinh nghiệm:</span>
              <span className={styles.value}>{profileData.experience}</span>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card title='Chuyên môn' className={styles.detailCard}>
            <div className={styles.tagSection}>
              <p className={styles.sectionTitle}>Bằng cấp:</p>
              <Space wrap>
                {profileData.qualifications.map((qual, idx) => (
                  <Tag key={idx} color='cyan'>
                    {qual}
                  </Tag>
                ))}
              </Space>
            </div>
            <Divider />
            <div className={styles.tagSection}>
              <p className={styles.sectionTitle}>Ngôn ngữ:</p>
              <Space wrap>
                {profileData.languages.map((lang, idx) => (
                  <Tag key={idx} color='green'>
                    {lang}
                  </Tag>
                ))}
              </Space>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Action Buttons */}
      <Card className={styles.actionCard}>
        <Space>
          <Button type='primary' size='large'>
            Cập nhật thông tin
          </Button>
          <Button size='large'>Đổi mật khẩu</Button>
          <Button danger size='large'>
            Đăng xuất
          </Button>
        </Space>
      </Card>
    </div>
  );
}
