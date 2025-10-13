import { Avatar, Dropdown, type MenuProps } from 'antd';
import React from 'react';

import { UserOutlined } from '@ant-design/icons';

const Profile: React.FC = () => {
  const items: MenuProps['items'] = [
    {
      key: '1',
      label: 'Profile',
      onClick: () => {}
    },
    {
      key: '3',
      label: 'Logout'
    }
  ];

  return (
    <div style={{ marginRight: '24px' }}>
      <Dropdown menu={{ items }} placement='bottomRight'>
        <Avatar icon={<UserOutlined />} style={{ cursor: 'pointer' }} />
      </Dropdown>
    </div>
  );
};

export default Profile;
