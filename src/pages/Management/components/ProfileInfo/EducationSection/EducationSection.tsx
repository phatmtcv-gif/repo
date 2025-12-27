import { Button as AntButton, Form, Input, InputNumber } from 'antd';
import type { FormInstance } from 'antd';
import React, { useEffect, useState } from 'react';

import { IconEducation } from '@/assets/Icons';
import { useMeAtom } from '@/atoms';
import { Button as PrimaryButton } from '@/components/ui';
import { ROLES } from '@/utils';

import styles from './EducationSection.module.scss';

interface EducationSectionProps {
  form: FormInstance;
}

export default function EducationSection({ form }: EducationSectionProps) {
  const { meInfo } = useMeAtom();
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  useEffect(() => {
    if (meInfo && meInfo?.role === ROLES.DOCTOR && meInfo?.education) {
      const educationWithYears = meInfo?.education?.map((item) => {
        if (!item?.time) return item;

        const [from, to] = item?.time?.split('-')?.map((part) => part?.trim()) || [];

        return {
          ...item,
          from_year: from || undefined,
          to_year: to || undefined
        };
      });

      form.setFieldsValue({ education: educationWithYears });
    }
  }, [meInfo, form]);
  return (
    <div className={styles.section}>
      <div className={styles.formContainer}>
        <Form.List name='education'>
          {(fields, { add, remove }) => (
            <>
              <div className={styles.header}>
                <h3 className={styles.title}>
                  <IconEducation />
                  Trình độ học vấn
                </h3>
                <PrimaryButton
                  variant='filled'
                  buttonSize='large'
                  className={styles.addButton}
                  onClick={() => {
                    add({
                      title: '',
                      from_year: '',
                      to_year: '',
                      description: ''
                    });
                    setEditingIndex(fields.length);
                  }}
                >
                  Thêm trình độ
                </PrimaryButton>
              </div>

              {fields.length === 0 && <div className={styles.emptyState}>Chưa có thông tin trình độ học vấn</div>}

              <div className={styles.list}>
                {fields?.map((field, index) => (
                  <div key={field?.key} className={styles.item}>
                    <Form.Item
                      noStyle
                      shouldUpdate={(prev, cur) => prev?.education?.[field?.name] !== cur?.education?.[field?.name]}
                    >
                      {({ getFieldValue }) => {
                        const value = getFieldValue(['education', field?.name]) || {};
                        const isNewItem = !value?.title && !value?.time && !value?.description;
                        const displayTime =
                          value?.from_year && value?.to_year ? `${value?.from_year} - ${value?.to_year}` : value?.time;

                        return (
                          <div className={styles.itemHeader}>
                            <div
                              className={styles.itemText}
                              onClick={() => setEditingIndex((prev) => (prev === index ? null : index))}
                            >
                              <div className={styles.itemTitle}>{value?.title}</div>
                              {(value?.description || displayTime) && (
                                <div className={styles.itemMeta}>
                                  {displayTime && <span className={styles.itemTime}>{displayTime}</span>}
                                  {value?.description && (
                                    <span className={styles.itemDescription}>{value?.description}</span>
                                  )}
                                </div>
                              )}
                            </div>
                            <div className={styles.actions}>
                              {editingIndex === index && isNewItem ? (
                                <AntButton
                                  type='link'
                                  size='small'
                                  onClick={() => {
                                    setEditingIndex(null);
                                    remove(field?.name);
                                  }}
                                >
                                  Đóng
                                </AntButton>
                              ) : (
                                <>
                                  <AntButton
                                    type='link'
                                    size='small'
                                    onClick={() => setEditingIndex((prev) => (prev === index ? null : index))}
                                  >
                                    {editingIndex === index ? 'Đóng' : 'Chỉnh sửa'}
                                  </AntButton>
                                  <AntButton type='text' danger size='small' onClick={() => remove(field?.name)}>
                                    Xoá
                                  </AntButton>
                                </>
                              )}
                            </div>
                          </div>
                        );
                      }}
                    </Form.Item>

                    {editingIndex === index && (
                      <div className={styles.editPanel}>
                        <Form.Item
                          {...field}
                          label='Nơi công tác / Tên trường / chuyên ngành'
                          name={[field?.name, 'title']}
                          rules={[
                            {
                              required: true,
                              message: 'Vui lòng nhập Nơi công tác /Tên trường / chuyên ngành'
                            }
                          ]}
                          className={styles.fullWidthItem}
                        >
                          <Input placeholder='Ví dụ: Bác sĩ đa khoa, Thạc sĩ Nhi khoa' />
                        </Form.Item>

                        <div className={styles.row}>
                          <Form.Item
                            {...field}
                            label='Từ năm'
                            name={[field?.name, 'from_year']}
                            rules={[{ required: true, message: 'Vui lòng nhập năm bắt đầu' }]}
                            className={styles.formItem}
                          >
                            <InputNumber min={1900} max={2100} style={{ width: '100%' }} placeholder='VD: 2005' />
                          </Form.Item>
                          <Form.Item
                            {...field}
                            label='Đến năm'
                            name={[field?.name, 'to_year']}
                            rules={[
                              { required: true, message: 'Vui lòng nhập năm kết thúc' },
                              {
                                validator: (_, value) => {
                                  const fromYear = form.getFieldValue(['education', field?.name, 'from_year']);

                                  if (!value || !fromYear) {
                                    return Promise.resolve();
                                  }

                                  if (Number(value) < Number(fromYear)) {
                                    return Promise.reject(new Error('Năm kết thúc phải lớn hơn hoặc bằng năm bắt đầu'));
                                  }

                                  return Promise.resolve();
                                }
                              }
                            ]}
                            className={styles.formItem}
                          >
                            <InputNumber min={1900} max={2100} style={{ width: '100%' }} placeholder='VD: 2011' />
                          </Form.Item>
                        </div>
                        <Form.Item
                          {...field}
                          label='Mô tả chi tiết'
                          name={[field?.name, 'description']}
                          className={styles.description}
                          rules={[{ required: false }]}
                        >
                          <Input.TextArea rows={3} placeholder='Mô tả chi tiết:  chuyên ngành, thành tích...' />
                        </Form.Item>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </Form.List>
      </div>
    </div>
  );
}
