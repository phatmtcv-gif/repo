import { MessagePayload } from 'firebase/messaging';

// import styles from './Notification.module.scss';

const Notification = ({ notification }: Partial<MessagePayload>) => {
  return (
    <div className='toast-content'>
      <p className='toast-content-title'>{notification?.title}</p>
      <p className='toast-content-desc'>{notification?.body}</p>
    </div>
  );
};

export default Notification;
