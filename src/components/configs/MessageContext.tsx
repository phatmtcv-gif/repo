import { message } from 'antd';
import React, { createContext, useContext } from 'react';

interface MessageContextProps {
  success: (content: string) => void;
  error: (content: string) => void;
  warning: (content: string) => void;
}

const MessageContext = createContext<MessageContextProps | undefined>(undefined);

export const MessageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [messageApi, contextHolder] = message.useMessage();

  const success = (content: string) => {
    messageApi.open({ type: 'success', content });
  };

  const error = (content: string) => {
    messageApi.open({ type: 'error', content });
  };

  const warning = (content: string) => {
    messageApi.open({ type: 'warning', content });
  };

  return (
    <MessageContext.Provider value={{ success, error, warning }}>
      {contextHolder}
      {children}
    </MessageContext.Provider>
  );
};

export const useMessageContext = (): MessageContextProps => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessageContext must be used within a MessageProvider');
  }
  return context;
};
