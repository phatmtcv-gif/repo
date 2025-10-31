import { Pagination as AntdPagination, PaginationProps } from 'antd';
import React from 'react';

import styles from './Pagination.module.scss';

const Pagination: React.FC<PaginationProps> = (props) => {
  const { className } = props;
  return <AntdPagination {...props} className={`${styles.paginationComponent} ${className}`} />;
};

export default Pagination;
