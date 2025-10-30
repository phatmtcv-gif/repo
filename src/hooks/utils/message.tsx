import { toast } from 'react-toastify';

import { BugOutlined, CheckOutlined, WarningOutlined } from '@ant-design/icons';

const messageDestroy = (): void => {
  toast.dismiss();
};

type MessageFunction = (title?: string, desc?: string) => void;

const messageSuccess: MessageFunction = (title = '', desc = '') => {
  // messageDestroy();
  return toast.success(
    <div className='toast-content'>
      <p className='toast-content-title'>{title}</p>
      <p className='toast-content-desc'>{desc}</p>
    </div>,
    {
      autoClose: 3000,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
      progress: undefined,
      theme: 'light',
      icon: <CheckOutlined />,
      position: 'bottom-right'
    }
  );
};

const messageWarning: MessageFunction = (title = '', desc = '') => {
  // messageDestroy();
  toast.warning(
    <div className='toast-content'>
      <p className='toast-content-title'>{title}</p>
      <p className='toast-content-desc'>{desc}</p>
    </div>,
    {
      autoClose: 3000,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
      progress: undefined,
      theme: 'light',
      icon: <WarningOutlined />,
      position: 'bottom-right'
    }
  );
};

const messageError: MessageFunction = (title = '', desc = '') => {
  // messageDestroy();
  toast.error(
    <div className='toast-content'>
      <p className='toast-content-title'>{title}</p>
      <p className='toast-content-desc'>{desc}</p>
    </div>,
    {
      autoClose: 3000,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
      progress: undefined,
      theme: 'light',
      icon: <BugOutlined />,
      position: 'bottom-right',
      toastId: 'error-message'
    }
  );
};

export { messageSuccess, messageWarning, messageError, messageDestroy };
