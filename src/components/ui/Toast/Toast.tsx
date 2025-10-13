import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import styles from './Toast.module.scss';

const Toast = () => <ToastContainer className={styles.toast} limit={1} newestOnTop />;

export default Toast;
