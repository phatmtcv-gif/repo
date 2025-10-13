import { Provider as AtomProvider } from 'jotai';

import { ConfigProvider } from 'antd';
import { BrowserRouter } from 'react-router-dom';

import { SWRConfig } from 'swr';

import { store } from '@/atoms/Store';
import I18nProvider from '@/i18n';

import Loadable from '../Loadable';
import { MessageProvider } from '../configs/MessageContext';
import Toast from '../ui/Toast';
import Routes from './Routes';

function App() {
  return (
    <Loadable>
      <I18nProvider>
        <ConfigProvider
          theme={{
            components: {
              Button: {
                colorPrimary: '#2331F2'
              },
              Checkbox: {
                colorPrimary: '#2331F2'
              }
            }
          }}
        >
          <BrowserRouter>
            <AtomProvider store={store}>
              <SWRConfig>
                <MessageProvider>
                  <Routes />
                  <Toast />
                </MessageProvider>
              </SWRConfig>
            </AtomProvider>
          </BrowserRouter>
        </ConfigProvider>
      </I18nProvider>
    </Loadable>
  );
}

export default App;
