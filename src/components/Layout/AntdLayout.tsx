import { Layout, theme } from 'antd';
import React from 'react';
import { Outlet } from 'react-router-dom';

// import { DynamicBreadcrumb } from '@/components/ui';

import Header from './Header';

const { Content } = Layout;

const App: React.FC = () => {
  const {
    token: { colorBgContainer }
  } = theme.useToken();

  return (
    <Layout>
      <Layout>
        <Header />
        {/* <DynamicBreadcrumb /> */}
        <Content
          style={{
            padding: 24,
            margin: 0,
            minHeight: 280,
            background: colorBgContainer
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;
