import { Provider as AtomProvider } from 'jotai';

import { ConfigProvider } from 'antd';
import { BrowserRouter } from 'react-router-dom';

import { SWRConfig } from 'swr';

import { store } from '@/atoms/Store';
import I18nProvider from '@/i18n';

import { MessageProvider } from '../configs/MessageContext';
import Loadable from '../ui/Loadable';
import Toast from '../ui/Toast';
import Routes from './Routes';

function App() {
  return (
    <Loadable>
      <I18nProvider>
        <ConfigProvider
          theme={{
            token: {
              fontFamily: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`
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
