import dayjs from 'dayjs';

import {
  Button as AntdButton,
  Input as AntdInput,
  Select as AntdSelect,
  Form,
  Layout,
  Popconfirm,
  Space,
  Switch,
  Table,
  Upload
} from 'antd';
import { useEffect, useState } from 'react';

import PageTitle from '@/components/PageTitle/PageTitle';
import { Button, Input, Modal, Select, Tag } from '@/components/ui';
import {
  useCreateNews,
  useDeleteNews,
  useGetListNews,
  useGetNewsById,
  useUpdateNews
} from '@/hooks/services/news/useNews';
import { messageError, messageSuccess, useDebounce, useParallelFileUpload } from '@/hooks/utils';
import { CreateNewsParams, News } from '@/types/news';
import { UploadFileWithId } from '@/types/upload';

import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined, UploadOutlined } from '@ant-design/icons';

import styles from './BlogManagement.module.scss';
import ReactQuillEditor from './ReactQuillEditor';

const { TextArea } = AntdInput;

// Helper function to generate slug from title
const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

interface NewsFormValues {
  title: string;
  short_description: string;
  content: string;
  status: 'draft' | 'published';
  thumbnail_image: string;
  slug: string;
  tags: string[];
  visibility: boolean;
}

const BlogManagement = () => {
  const [form] = Form.useForm<NewsFormValues>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [editorContent, setEditorContent] = useState('');
  const [thumbnailImageUrl, setThumbnailImageUrl] = useState<string>('');
  const [isUploadingThumbnail, setIsUploadingThumbnail] = useState(false);
  const pageSize = 10;

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const {
    data: newsData,
    isLoading,
    refetchListNews
  } = useGetListNews({
    page: currentPage,
    limit: pageSize,
    search_keyword: debouncedSearchQuery || undefined,
    status: statusFilter !== 'all' ? statusFilter : undefined
  });

  const newsList = newsData?.data?.result || [];
  const pagination = newsData?.data?.pagination;

  const { createNews, isLoading: isCreating } = useCreateNews();
  const { updateNews, isLoading: isUpdating } = useUpdateNews();
  const { deleteNews, isLoading: isDeleting } = useDeleteNews();

  // Thumbnail image upload
  const { uploadFiles: uploadThumbnailFiles } = useParallelFileUpload({
    onComplete: (results) => {
      const successResult = results.find((r) => r.status === 'completed' && r.uploadedUrl);
      if (successResult?.uploadedUrl) {
        setThumbnailImageUrl(successResult.uploadedUrl);
        form.setFieldsValue({ thumbnail_image: successResult.uploadedUrl });
        messageSuccess('Thành công', 'Đã tải lên hình ảnh');
      }
      setIsUploadingThumbnail(false);
    },
    onError: (error) => {
      messageError('Lỗi', error || 'Không thể tải lên hình ảnh');
      setIsUploadingThumbnail(false);
    }
  });

  // Fetch news detail when editing
  const { data: newsDetailData, isLoading: isLoadingDetail } = useGetNewsById(editingNews?.id || 0);
  const newsDetail = newsDetailData?.data;

  useEffect(() => {
    if (newsDetail && editingNews) {
      const thumbnailUrl = newsDetail.thumbnail_image || '';
      form.setFieldsValue({
        title: newsDetail.title,
        short_description: newsDetail.short_description || '',
        content: newsDetail.content,
        status: (newsDetail.status as 'draft' | 'published') || 'draft',
        thumbnail_image: thumbnailUrl,
        slug: newsDetail.slug || '',
        tags: newsDetail.tags || [],
        visibility: newsDetail.visibility ?? true
      });
      setEditorContent(newsDetail.content);
      setThumbnailImageUrl(thumbnailUrl);
    }
  }, [newsDetail, editingNews, form]);

  const handleCreate = () => {
    setEditingNews(null);
    form.resetFields();
    setEditorContent('');
    setThumbnailImageUrl('');
    setIsModalOpen(true);
  };

  const handleEdit = (news: News) => {
    setEditingNews(news);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteNews({ id });
      messageSuccess('Thành công', 'Đã xóa bài viết');
      refetchListNews();
    } catch {
      messageError('Lỗi', 'Không thể xóa bài viết');
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const content = editorContent || values.content || '';

      if (!content.trim()) {
        messageError('Lỗi', 'Vui lòng nhập nội dung bài viết');
        return;
      }

      // Generate slug from title if not provided
      const slug = values.slug || generateSlug(values.title);

      const newsData: CreateNewsParams = {
        title: values.title,
        content: content,
        short_description: values.short_description || '',
        status: values.status,
        thumbnail_image: values.thumbnail_image || '',
        slug: slug,
        tags: values.tags || [],
        visibility: values.visibility ?? true
      };

      if (editingNews) {
        await updateNews({ id: editingNews.id, params: newsData });
        messageSuccess('Thành công', 'Đã cập nhật bài viết');
      } else {
        await createNews(newsData);
        messageSuccess('Thành công', 'Đã tạo bài viết mới');
      }

      setIsModalOpen(false);
      setEditingNews(null);
      form.resetFields();
      setEditorContent('');
      setThumbnailImageUrl('');
      refetchListNews();
    } catch (error) {
      console.error('Error submitting news:', error);
      messageError('Lỗi', editingNews ? 'Không thể cập nhật bài viết' : 'Không thể tạo bài viết');
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingNews(null);
    form.resetFields();
    setEditorContent('');
    setThumbnailImageUrl('');
  };

  const handleThumbnailFileUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      messageError('Lỗi', 'Vui lòng chọn file hình ảnh');
      return false;
    }

    if (file.size > 10 * 1024 * 1024) {
      messageError('Lỗi', 'Kích thước file không được vượt quá 10MB');
      return false;
    }

    setIsUploadingThumbnail(true);
    try {
      const filesToUpload: UploadFileWithId[] = [
        {
          id: `thumbnail-${Date.now()}`,
          file,
          category: 'others'
        }
      ];
      await uploadThumbnailFiles(filesToUpload);
    } catch {
      setIsUploadingThumbnail(false);
    }

    return false;
  };

  const handleThumbnailUrlChange = (url: string) => {
    setThumbnailImageUrl(url);
    form.setFieldsValue({ thumbnail_image: url });
  };

  const handleRemoveThumbnail = () => {
    setThumbnailImageUrl('');
    form.setFieldsValue({ thumbnail_image: '' });
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '--';
    return dayjs(dateString).format('DD/MM/YYYY HH:mm');
  };

  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      width: 300,
      ellipsis: true
    },
    {
      title: 'Danh mục',
      dataIndex: 'category',
      key: 'category',
      width: 150,
      render: (category: News['category']) => category?.name || '--'
    },
    {
      title: 'Tags',
      dataIndex: 'tags',
      key: 'tags',
      width: 200,
      render: (tags: string[]) => (
        <Space size={[0, 8]} wrap>
          {tags && tags.length > 0 ? (
            tags.slice(0, 3).map((tag, index) => <Tag key={index}>{tag}</Tag>)
          ) : (
            <span>--</span>
          )}
        </Space>
      )
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => {
        const color = status === 'published' ? 'green' : 'orange';
        const label = status === 'published' ? 'Đã xuất bản' : 'Bản nháp';
        return <Tag color={color}>{label}</Tag>;
      }
    },
    {
      title: 'Hiển thị',
      dataIndex: 'visibility',
      key: 'visibility',
      width: 100,
      render: (visibility: boolean) => <Tag color={visibility ? 'green' : 'red'}>{visibility ? 'Có' : 'Không'}</Tag>
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 180,
      render: (date: string) => formatDate(date)
    },
    {
      title: 'Ngày cập nhật',
      dataIndex: 'updated_at',
      key: 'updated_at',
      width: 180,
      render: (date: string) => formatDate(date)
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 150,
      render: (_: unknown, record: News) => (
        <Space size='middle'>
          <Button
            variant='outlined'
            buttonSize='small'
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            style={{ padding: 0 }}
          >
            Sửa
          </Button>
          <Popconfirm
            title='Xóa bài viết'
            description='Bạn có chắc chắn muốn xóa bài viết này?'
            onConfirm={() => handleDelete(record.id)}
            okText='Xóa'
            cancelText='Hủy'
            okButtonProps={{ danger: true }}
          >
            <Button
              variant='outlined'
              buttonSize='small'
              icon={<DeleteOutlined />}
              loading={isDeleting}
              style={{ padding: 0, borderColor: 'red', color: 'red' }}
            >
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <Layout.Content className={styles.container}>
      <div className={styles.header}>
        <PageTitle title='Quản lý bài viết' />
        <Button style={{ width: 'auto' }} variant='outlined' icon={<PlusOutlined />} onClick={handleCreate}>
          Tạo bài viết mới
        </Button>
      </div>

      <div className={styles.filters}>
        <Input
          placeholder='Tìm kiếm bài viết...'
          leftIcon={<SearchOutlined />}
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
          className={styles.searchInput}
          allowClear
        />
        <Select
          value={statusFilter}
          onChange={setStatusFilter}
          className={styles.statusFilter}
          style={{ width: 200 }}
          options={[
            { label: 'Tất cả', value: 'all' },
            { label: 'Đã xuất bản', value: 'published' },
            { label: 'Bản nháp', value: 'draft' }
          ]}
        />
      </div>

      <div className={styles.tableContainer}>
        <Table
          columns={columns}
          dataSource={newsList.map((news) => ({ ...news, key: news.id }))}
          loading={isLoading || isLoadingDetail}
          pagination={{
            current: currentPage,
            pageSize: pageSize,
            total: pagination?.total || 0,
            onChange: (page) => setCurrentPage(page),
            showSizeChanger: false
          }}
          scroll={{ x: 1200 }}
        />
      </div>

      <Modal
        title={editingNews ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}
        open={isModalOpen}
        onCancel={handleCancel}
        onOk={handleSubmit}
        okText={editingNews ? 'Cập nhật' : 'Tạo mới'}
        cancelText='Hủy'
        width={900}
        confirmLoading={isCreating || isUpdating}
        className={styles.modal}
      >
        <Form form={form} layout='vertical' className={styles.form}>
          <Form.Item name='title' label='Tiêu đề' rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}>
            <Input
              placeholder='Nhập tiêu đề bài viết'
              onChange={(e) => {
                // Auto-generate slug from title
                const slug = generateSlug(e.target.value);
                form.setFieldsValue({ slug });
              }}
            />
          </Form.Item>

          <Form.Item name='slug' label='Slug' rules={[{ required: true, message: 'Vui lòng nhập slug' }]}>
            <Input placeholder='Slug sẽ được tự động tạo từ tiêu đề' />
          </Form.Item>

          <Form.Item name='short_description' label='Mô tả ngắn'>
            <TextArea rows={3} placeholder='Nhập mô tả ngắn về bài viết' maxLength={500} showCount />
          </Form.Item>

          <Form.Item name='content' label='Nội dung' rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}>
            <div className={styles.editorWrapper}>
              <ReactQuillEditor
                initialHtml={editorContent}
                onChange={(html) => {
                  setEditorContent(html);
                  form.setFieldsValue({ content: html });
                }}
                placeholder='Nhập nội dung bài viết...'
              />
            </div>
          </Form.Item>

          <div className={styles.formRow}>
            <Form.Item name='status' label='Trạng thái' className={styles.formItemHalf} initialValue='draft'>
              <Select
                options={[
                  { label: 'Bản nháp', value: 'draft' },
                  { label: 'Đã xuất bản', value: 'published' }
                ]}
              />
            </Form.Item>
            <Form.Item name='visibility' label='Hiển thị' className={styles.formItemHalf} initialValue={true}>
              <Switch checkedChildren='Có' unCheckedChildren='Không' />
            </Form.Item>
          </div>

          <div className={styles.formRow}>
            <Form.Item name='thumbnail_image' label='Hình ảnh đại diện' className={styles.formItemHalf}>
              <div className={styles.thumbnailContainer}>
                {thumbnailImageUrl && (
                  <div className={styles.thumbnailPreview}>
                    <img src={thumbnailImageUrl} alt='Thumbnail preview' className={styles.thumbnailImage} />
                    <AntdButton
                      type='text'
                      danger
                      size='small'
                      onClick={handleRemoveThumbnail}
                      className={styles.removeThumbnailBtn}
                    >
                      Xóa
                    </AntdButton>
                  </div>
                )}
                <div className={styles.thumbnailInputs}>
                  <Input
                    placeholder='Nhập URL hình ảnh'
                    value={thumbnailImageUrl}
                    onChange={(e) => handleThumbnailUrlChange(e.target.value)}
                    style={{ marginBottom: 8 }}
                  />
                  <div className={styles.thumbnailDivider}>
                    <span>Hoặc</span>
                  </div>
                  <Upload
                    beforeUpload={handleThumbnailFileUpload}
                    showUploadList={false}
                    accept='image/*'
                    maxCount={1}
                    disabled={isUploadingThumbnail}
                  >
                    <Button
                      icon={<UploadOutlined />}
                      loading={isUploadingThumbnail}
                      style={{ width: '100%' }}
                      variant='outlined'
                    >
                      Tải lên từ máy tính
                    </Button>
                  </Upload>
                </div>
              </div>
            </Form.Item>
          </div>

          <Form.Item name='tags' label='Tags'>
            <AntdSelect
              mode='tags'
              placeholder='Nhập tags và nhấn Enter'
              tokenSeparators={[',']}
              style={{ width: '100%' }}
            />
          </Form.Item>
        </Form>
      </Modal>
    </Layout.Content>
  );
};

export default BlogManagement;
