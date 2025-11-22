import { toast } from 'react-toastify';

import { IconCheckCircle, IconHexagon } from '@/assets/Icons';

import { BugOutlined } from '@ant-design/icons';

const messageDestroy = (): void => {
  toast.dismiss();
};

type MessageFunction = (title?: string, desc?: string) => void;

const messageSuccess: MessageFunction = (title = '', desc = '') => {
  return toast.success(
    <div className='toast-content'>
      <p className='toast-content-title'>{title}</p>
      {desc && <p className='toast-content-desc'>{desc}</p>}
    </div>,
    {
      autoClose: 3000,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
      progress: undefined,
      theme: 'light',
      icon: <IconCheckCircle />,
      position: 'top-right',
      hideProgressBar: true,
      closeButton: true
    }
  );
};

const messageWarning: MessageFunction = (title = '', desc = '') => {
  toast.warning(
    <div className='toast-content'>
      <p className='toast-content-title'>{title}</p>
      {desc && <p className='toast-content-desc'>{desc}</p>}
    </div>,
    {
      autoClose: 3000,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
      progress: undefined,
      theme: 'light',
      icon: <IconHexagon />,
      position: 'top-right',
      hideProgressBar: true,
      closeButton: true
    }
  );
};

const messageError: MessageFunction = (title = '', desc = '') => {
  toast.error(
    <div className='toast-content'>
      <p className='toast-content-title'>{title}</p>
      {desc && <p className='toast-content-desc'>{desc}</p>}
    </div>,
    {
      autoClose: 3000,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
      progress: undefined,
      theme: 'light',
      icon: <BugOutlined />,
      position: 'top-right',
      toastId: 'error-message',
      hideProgressBar: true,
      closeButton: true
    }
  );
};

export { messageSuccess, messageWarning, messageError, messageDestroy };
