import { Layout } from 'antd';
import React from 'react';
import { Outlet } from 'react-router-dom';

import style from './AntdLayout.module.scss';
import Header from './Header';

const { Content } = Layout;

const App: React.FC = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header />
      <Content className={style.content}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default App;
