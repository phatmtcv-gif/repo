import dayjs from 'dayjs';

import { Button, Form, Input, Layout, Popconfirm, Select, Space, Table, Tag } from 'antd';
import { useEffect, useState } from 'react';

import { Modal } from '@/components/ui';
import { useBlog, useBlogs, useCreateBlog, useDeleteBlog, useUpdateBlog } from '@/hooks/services';
import { messageError, messageSuccess } from '@/hooks/utils';
import { Blog, CreateBlogParams, UpdateBlogParams } from '@/types/article';

import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';

import styles from './BlogManagement.module.scss';
import ReactQuillEditor from './ReactQuillEditor';

const { TextArea } = Input;

interface BlogFormValues {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  status: 'draft' | 'published';
  image_url: string;
}

const BlogManagement = () => {
  const [form] = Form.useForm<BlogFormValues>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [editorContent, setEditorContent] = useState('');
  const pageSize = 10;

  const { blogs, pagination, isLoading, refetch } = useBlogs({
    page: currentPage,
    limit: pageSize,
    search: searchQuery || undefined,
    status: statusFilter !== 'all' ? statusFilter : undefined
  });

  const { createBlog, isLoading: isCreating } = useCreateBlog();
  const { updateBlog, isLoading: isUpdating } = useUpdateBlog();
  const { deleteBlog, isLoading: isDeleting } = useDeleteBlog();

  // Fetch blog detail when editing
  const { blog: blogDetail } = useBlog(editingBlog?.id);

  useEffect(() => {
    if (blogDetail && editingBlog) {
      form.setFieldsValue({
        title: blogDetail.title,
        excerpt: blogDetail.excerpt || '',
        content: blogDetail.content,
        category: blogDetail.category || '',
        status: blogDetail.status || 'draft',
        image_url: blogDetail.image_url || ''
      });
      setEditorContent(blogDetail.content);
    }
  }, [blogDetail, editingBlog, form]);

  const handleCreate = () => {
    setEditingBlog(null);
    form.resetFields();
    setEditorContent('');
    setIsModalOpen(true);
  };

  const handleEdit = (blog: Blog) => {
    setEditingBlog(blog);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteBlog(id);
      messageSuccess('Thành công', 'Đã xóa bài viết');
      refetch();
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

      const blogData: CreateBlogParams = {
        title: values.title,
        content: content,
        excerpt: values.excerpt,
        category: values.category,
        status: values.status,
        image_url: values.image_url
      };

      if (editingBlog) {
        const updateData: UpdateBlogParams = {
          ...blogData,
          id: editingBlog.id
        };
        await updateBlog(updateData);
        messageSuccess('Thành công', 'Đã cập nhật bài viết');
      } else {
        await createBlog(blogData);
        messageSuccess('Thành công', 'Đã tạo bài viết mới');
      }

      setIsModalOpen(false);
      setEditingBlog(null);
      form.resetFields();
      setEditorContent('');
      refetch();
    } catch (error) {
      console.error('Error submitting blog:', error);
      messageError('Lỗi', editingBlog ? 'Không thể cập nhật bài viết' : 'Không thể tạo bài viết');
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingBlog(null);
    form.resetFields();
    setEditorContent('');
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
      render: (category: string) => category || '--'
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
      render: (_: unknown, record: Blog) => (
        <Space size='middle'>
          <Button type='link' icon={<EditOutlined />} onClick={() => handleEdit(record)} style={{ padding: 0 }}>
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
            <Button type='link' danger icon={<DeleteOutlined />} loading={isDeleting} style={{ padding: 0 }}>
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
        <h1 className={styles.title}>Quản lý bài viết</h1>
        <Button type='primary' icon={<PlusOutlined />} onClick={handleCreate}>
          Tạo bài viết mới
        </Button>
      </div>

      <div className={styles.filters}>
        <Input
          placeholder='Tìm kiếm bài viết...'
          prefix={<SearchOutlined />}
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
          dataSource={blogs.map((blog) => ({ ...blog, key: blog.id }))}
          loading={isLoading}
          pagination={{
            current: currentPage,
            pageSize: pageSize,
            total: pagination?.total || 0,
            onChange: (page) => setCurrentPage(page),
            showSizeChanger: false
          }}
          scroll={{ x: 1000 }}
        />
      </div>

      <Modal
        title={editingBlog ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}
        open={isModalOpen}
        onCancel={handleCancel}
        onOk={handleSubmit}
        okText={editingBlog ? 'Cập nhật' : 'Tạo mới'}
        cancelText='Hủy'
        width={900}
        confirmLoading={isCreating || isUpdating}
        className={styles.modal}
      >
        <Form form={form} layout='vertical' className={styles.form}>
          <Form.Item name='title' label='Tiêu đề' rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}>
            <Input placeholder='Nhập tiêu đề bài viết' />
          </Form.Item>

          <Form.Item name='excerpt' label='Mô tả ngắn'>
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
            <Form.Item name='category' label='Danh mục' className={styles.formItemHalf}>
              <Input placeholder='Nhập danh mục' />
            </Form.Item>

            <Form.Item name='status' label='Trạng thái' className={styles.formItemHalf} initialValue='draft'>
              <Select
                options={[
                  { label: 'Bản nháp', value: 'draft' },
                  { label: 'Đã xuất bản', value: 'published' }
                ]}
              />
            </Form.Item>
          </div>

          <Form.Item name='image_url' label='URL hình ảnh'>
            <Input placeholder='Nhập URL hình ảnh' />
          </Form.Item>
        </Form>
      </Modal>
    </Layout.Content>
  );
};

export default BlogManagement;
