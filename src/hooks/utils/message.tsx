import { toast } from 'react-toastify';

import { IconCheckCircle, IconHexagon, IconTriangle } from '@/assets/Icons';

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
      closeButton: false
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
      closeButton: false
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
      icon: <IconTriangle />,
      position: 'top-right',
      toastId: 'error-message',
      hideProgressBar: true,
      closeButton: false
    }
  );
};

export { messageSuccess, messageWarning, messageError, messageDestroy };
