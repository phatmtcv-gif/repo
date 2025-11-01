import { Avatar, Button, Card, Col, Divider, Row, Space, Tag } from 'antd';

import { useMeAtom } from '@/atoms';

import {
  CalendarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  EditOutlined,
  EnvironmentOutlined,
  MedicineBoxOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  ShopOutlined,
  UserOutlined
} from '@ant-design/icons';

import styles from './ProfileInfo.module.scss';

export default function ProfileInfo() {
  const { meInfo: currentUser } = useMeAtom();

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Chưa cập nhật';
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  const getVerificationStatus = (isVerified: boolean) => ({
    text: isVerified ? 'Đã xác thực' : 'Chưa xác thực',
    color: isVerified ? 'green' : 'orange',
    icon: isVerified ? <CheckCircleOutlined /> : <CloseCircleOutlined />
  });

  const getAvatarSrc = () => {
    if (currentUser?.role === 'doctor' && 'avatar' in currentUser && currentUser.avatar) {
      return currentUser.avatar;
    }
    const name =
      currentUser?.role === 'pharmacy'
        ? currentUser && 'pharmacy_name' in currentUser
          ? currentUser.pharmacy_name
          : 'default'
        : currentUser && 'full_name' in currentUser
          ? currentUser.full_name
          : 'default';
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`;
  };

  const getDisplayName = () => {
    if (currentUser?.role === 'pharmacy' && 'pharmacy_name' in currentUser) {
      return currentUser.pharmacy_name;
    }
    return currentUser && 'full_name' in currentUser ? currentUser.full_name : 'Unknown';
  };

  const getContactInfo = () => {
    const baseInfo = {
      phone: currentUser?.phone,
      address: currentUser?.address || 'Chưa cập nhật'
    };

    if (currentUser?.role === 'pharmacy' && 'pharmacy_representative' in currentUser) {
      return {
        ...baseInfo,
        representative: currentUser.pharmacy_representative
      };
    }

    return baseInfo;
  };

  const getRoleInfo = () => {
    switch (currentUser?.role) {
      case 'patient':
        return {
          title: 'Bệnh nhân',
          icon: <UserOutlined />,
          color: 'blue'
        };
      case 'doctor':
        return {
          title: 'Bác sĩ',
          icon: <MedicineBoxOutlined />,
          color: 'cyan'
        };
      case 'pharmacy':
        return {
          title: 'Nhà thuốc',
          icon: <ShopOutlined />,
          color: 'purple'
        };
      default:
        return {
          title: 'Người dùng',
          icon: <UserOutlined />,
          color: 'default'
        };
    }
  };

  const roleInfo = getRoleInfo();
  const verificationStatus = getVerificationStatus(currentUser?.is_verified ?? false);
  const contactInfo = getContactInfo();
  const displayName = getDisplayName();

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
            <Avatar size={120} src={getAvatarSrc()} className={styles.avatar} />
            <Tag color={roleInfo.color} className={styles.badge} icon={roleInfo.icon}>
              {roleInfo.title}
            </Tag>
            <Tag color={verificationStatus.color} icon={verificationStatus.icon}>
              {verificationStatus.text}
            </Tag>
          </Col>

          <Col xs={24} sm={18}>
            <div className={styles.profileHeader}>
              <h2 className={styles.name}>{displayName}</h2>
              {currentUser?.role === 'doctor' && 'years_of_exp' in currentUser && (
                <p className={styles.specialty}>
                  {currentUser.years_of_exp} năm kinh nghiệm
                  {currentUser.hospital && ` • ${currentUser.hospital}`}
                </p>
              )}
              {currentUser?.role === 'pharmacy' && 'pharmacy_representative' in currentUser && (
                <p className={styles.specialty}>Đại diện: {currentUser.pharmacy_representative}</p>
              )}

              <Space size='large' className={styles.contactInfo}>
                <span>
                  <PhoneOutlined className={styles.icon} />
                  {contactInfo.phone}
                </span>
                {contactInfo.address && (
                  <span>
                    <EnvironmentOutlined className={styles.icon} />
                    {contactInfo.address}
                  </span>
                )}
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
              <span className={styles.label}>ID:</span>
              <span className={styles.value}>{currentUser?.id}</span>
            </div>
            <Divider />
            <div className={styles.infoRow}>
              <span className={styles.label}>Địa chỉ:</span>
              <span className={styles.value}>
                <EnvironmentOutlined className={styles.icon} />
                {contactInfo.address}
              </span>
            </div>
            <Divider />
            <div className={styles.infoRow}>
              <span className={styles.label}>Ngày tham gia:</span>
              <span className={styles.value}>
                <CalendarOutlined className={styles.icon} />
                {formatDate(currentUser?.created_at)}
              </span>
            </div>
            <Divider />
            <div className={styles.infoRow}>
              <span className={styles.label}>Cập nhật cuối:</span>
              <span className={styles.value}>{formatDate(currentUser?.updated_at)}</span>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          {currentUser?.role === 'doctor' && 'certificate' in currentUser && (
            <Card title='Chứng chỉ & Bằng cấp' className={styles.detailCard}>
              <div className={styles.tagSection}>
                <p className={styles.sectionTitle}>Chứng chỉ chính:</p>
                <Space wrap>
                  {currentUser?.certificate?.map((cert, idx) => (
                    <Tag key={idx} color='cyan'>
                      <SafetyCertificateOutlined /> Chứng chỉ {idx + 1}
                    </Tag>
                  ))}
                </Space>
              </div>
              <Divider />
              <div className={styles.tagSection}>
                <p className={styles.sectionTitle}>Chứng chỉ khác:</p>
                <Space wrap>
                  {currentUser?.other_certificate?.map((cert, idx) => (
                    <Tag key={idx} color='green'>
                      <SafetyCertificateOutlined /> Khác {idx + 1}
                    </Tag>
                  ))}
                </Space>
              </div>
            </Card>
          )}

          {currentUser?.role === 'pharmacy' && 'business_license' in currentUser && (
            <Card title='Giấy phép kinh doanh' className={styles.detailCard}>
              <div className={styles.tagSection}>
                <p className={styles.sectionTitle}>Giấy phép kinh doanh:</p>
                <Space wrap>
                  {currentUser?.business_license?.map((license, idx) => (
                    <Tag key={idx} color='blue'>
                      <SafetyCertificateOutlined /> Giấy phép {idx + 1}
                    </Tag>
                  ))}
                </Space>
              </div>
              <Divider />
              <div className={styles.tagSection}>
                <p className={styles.sectionTitle}>Chứng chỉ hành nghề:</p>
                <Space wrap>
                  {currentUser.cert_of_eligibility_pharmacy.map((cert, idx) => (
                    <Tag key={idx} color='purple'>
                      <SafetyCertificateOutlined /> Hành nghề {idx + 1}
                    </Tag>
                  ))}
                </Space>
              </div>
              <Divider />
              <div className={styles.tagSection}>
                <p className={styles.sectionTitle}>Chứng chỉ phân phối thuốc:</p>
                <Space wrap>
                  {currentUser?.cert_drug_distribution?.map((cert, idx) => (
                    <Tag key={idx} color='orange'>
                      <SafetyCertificateOutlined /> Phân phối {idx + 1}
                    </Tag>
                  ))}
                </Space>
              </div>
              <Divider />
              <div className={styles.tagSection}>
                <p className={styles.sectionTitle}>Chứng chỉ thuốc tốt:</p>
                <Space wrap>
                  {currentUser?.cert_good_medicine?.map((cert, idx) => (
                    <Tag key={idx} color='cyan'>
                      <SafetyCertificateOutlined /> Thuốc tốt {idx + 1}
                    </Tag>
                  ))}
                </Space>
              </div>
            </Card>
          )}

          {currentUser?.role === 'patient' && (
            <Card title='Thông tin bệnh nhân' className={styles.detailCard}>
              <div className={styles.infoRow}>
                <span className={styles.label}>Trạng thái:</span>
                <span className={styles.value}>
                  <Tag color={verificationStatus.color} icon={verificationStatus.icon}>
                    {verificationStatus.text}
                  </Tag>
                </span>
              </div>
            </Card>
          )}
        </Col>
      </Row>

      {/* Action Buttons */}
      <Card className={styles.actionCard}>
        <Space className={styles.actionButtons}>
          <Button type='primary' size='large'>
            Cập nhật thông tin
          </Button>
          <Button size='large'>Đổi mật khẩu</Button>
          {!currentUser?.is_verified && (
            <Button type='primary' size='large' ghost>
              Yêu cầu xác thực
            </Button>
          )}
          <Button danger size='large'>
            Đăng xuất
          </Button>
        </Space>
      </Card>
    </div>
  );
}
