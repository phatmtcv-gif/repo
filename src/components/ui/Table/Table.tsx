import { Table as AntdTable, Button, Input, Select, Spin, TableProps } from 'antd';
import { ColumnsType } from 'antd/es/table';
import classNames from 'classnames';
import { useEffect, useState } from 'react';

import useDebounce from '@/hooks/utils/useDebounce';

import { ReloadOutlined, SearchOutlined } from '@ant-design/icons';

import styles from './CommonTable.module.scss';

type CommonTableProps<T extends Record<string, unknown>> = TableProps<T> & {
  columns: ColumnsType<T>;
  className?: string;
  callbackSearch?: (searchText: string, searchField?: string) => void;
  disabledSearch?: boolean;
  searchFields?: { label: string; value: string; searchLabel: string }[];
};

const CommonTable = <T extends Record<string, unknown>>({
  columns,
  dataSource = [],
  className,
  pagination = { pageSize: 10 },
  rowSelection,
  rowKey = 'id',
  onChange,
  callbackSearch,
  searchFields = [{ value: 'all', label: 'All Fields', searchLabel: 'All Fields' }],
  disabledSearch = false,
  ...rest
}: CommonTableProps<T>) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchField, setSearchField] = useState(searchFields[0]?.value || 'all');
  const debouncedSearchText = useDebounce(searchText, 300);

  const onSelectChange = (keys: React.Key[]) => {
    setSelectedRowKeys(keys);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();
    setSearchText(value);
  };

  const handleSearchFieldChange = (value: string) => {
    setSearchField(value);
    setSearchText('');
  };

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setSearchText('');
      callbackSearch?.('');
      setSearchField(searchFields[0]?.value || 'all');
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    if (callbackSearch) {
      callbackSearch(debouncedSearchText, searchField);
    }
  }, [debouncedSearchText]);

  return (
    <div className={classNames(styles.tableContainer)}>
      {!disabledSearch && (
        <div className={styles.tableControls} style={{ marginBottom: 16, display: 'flex', gap: 10 }}>
          <Select
            defaultValue={searchField}
            value={searchField}
            options={searchFields}
            onChange={handleSearchFieldChange}
          />
          <Input
            placeholder={searchFields.find((field) => field.value === searchField)?.searchLabel || 'Search...'}
            value={searchText}
            onChange={handleSearch}
            prefix={<SearchOutlined />}
            style={{ width: 250 }}
          />
          <Button onClick={handleRefresh} icon={<ReloadOutlined />} disabled={loading}>
            {loading ? <Spin size='small' /> : null}
          </Button>
        </div>
      )}
      <AntdTable
        className={classNames(styles.table, className)}
        columns={columns}
        dataSource={dataSource}
        rowSelection={
          rowSelection && {
            type: 'checkbox',
            selectedRowKeys,
            preserveSelectedRowKeys: true,
            onChange: onSelectChange,
            ...rowSelection
          }
        }
        pagination={pagination}
        rowKey={rowKey}
        onChange={onChange}
        scroll={{ x: 'max-content' }}
        {...rest}
      />
    </div>
  );
};

export default CommonTable;
