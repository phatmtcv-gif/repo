import Quill from 'quill';
import 'quill/dist/quill.snow.css';

import { Input, Upload } from 'antd';
import { useEffect, useRef, useState } from 'react';

import { Button, Modal } from '@/components/ui';
import { useParallelFileUpload } from '@/hooks/utils';
import { messageError, messageSuccess } from '@/hooks/utils';

import { UploadOutlined } from '@ant-design/icons';

import styles from './ReactQuillEditor.module.scss';

interface ReactQuillEditorProps {
  initialHtml?: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function ReactQuillEditor({ initialHtml, onChange, placeholder }: ReactQuillEditorProps) {
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const quillRef = useRef<HTMLDivElement>(null);
  const quillInstanceRef = useRef<Quill | null>(null);
  const isInitializedRef = useRef(false);

  const { uploadFiles } = useParallelFileUpload({
    onComplete: (results) => {
      const successResult = results.find((r) => r.status === 'completed');
      if (successResult && successResult.uploadedUrl) {
        setUploadedImageUrl(successResult.uploadedUrl);
        setIsUploading(false);
        messageSuccess('Thành công', 'Đã tải lên hình ảnh thành công');
      } else {
        setIsUploading(false);
        const errorResult = results.find((r) => r.status === 'error');
        messageError('Lỗi', errorResult?.error || 'Không thể tải lên hình ảnh');
      }
    },
    onError: (error) => {
      setIsUploading(false);
      messageError('Lỗi', error || 'Không thể tải lên hình ảnh');
    }
  });

  const insertImage = (src: string, altText: string) => {
    const quill = quillInstanceRef.current;
    if (!quill) return;

    const range = quill.getSelection(true);
    quill.insertEmbed(range.index, 'image', src, 'user');
    quill.setSelection(range.index + 1);
    const imgElement = quill.root.querySelector(`img[src="${src}"]`) as HTMLImageElement;
    if (imgElement) {
      imgElement.alt = altText;
    }
  };

  const handleInsertImage = () => {
    const urlToInsert = uploadedImageUrl || imageUrl.trim();

    if (!urlToInsert) {
      messageError('Lỗi', 'Vui lòng nhập URL hình ảnh hoặc tải lên hình ảnh');
      return;
    }

    insertImage(urlToInsert, imageAlt || 'Image');
    setIsImageModalOpen(false);
    setImageUrl('');
    setImageAlt('');
    setUploadedImageUrl(null);
    setIsUploading(false);
    messageSuccess('Thành công', 'Đã chèn hình ảnh');
  };

  const handleFileUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      messageError('Lỗi', 'Vui lòng chọn file hình ảnh');
      return false;
    }

    if (file.size > 10 * 1024 * 1024) {
      messageError('Lỗi', 'Kích thước file không được vượt quá 10MB');
      return false;
    }

    setIsUploading(true);
    setUploadedImageUrl(null);
    setImageUrl(''); // Clear URL input when uploading file

    try {
      const filesToUpload = [
        {
          id: `image-${Date.now()}`,
          file,
          category: 'others' as const
        }
      ];

      await uploadFiles(filesToUpload);
    } catch {
      setIsUploading(false);
      messageError('Lỗi', 'Không thể tải lên hình ảnh');
    }

    return false;
  };

  const openImageModal = () => {
    setIsImageModalOpen(true);
    // Reset state when opening modal
    setImageUrl('');
    setImageAlt('');
    setUploadedImageUrl(null);
    setIsUploading(false);
  };

  const handleModalCancel = () => {
    setIsImageModalOpen(false);
    setImageUrl('');
    setImageAlt('');
    setUploadedImageUrl(null);
    setIsUploading(false);
  };

  useEffect(() => {
    if (!quillRef.current || isInitializedRef.current) return;

    const toolbarOptions = [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'image'],
      ['clean']
    ];

    const currentPlaceholder = placeholder || 'Nhập nội dung...';

    const quill = new Quill(quillRef.current, {
      theme: 'snow',
      modules: {
        toolbar: {
          container: toolbarOptions,
          handlers: {
            image: openImageModal
          }
        }
      },
      placeholder: currentPlaceholder
    });

    quillInstanceRef.current = quill;
    isInitializedRef.current = true;

    // Set initial content
    if (initialHtml !== undefined) {
      quill.root.innerHTML = initialHtml;
    }

    return () => {
      quillInstanceRef.current = null;
      isInitializedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const quill = quillInstanceRef.current;
    if (!quill) return;

    const handleTextChange = () => {
      const html = quill.root.innerHTML;
      onChange(html);
    };

    quill.on('text-change', handleTextChange);

    return () => {
      quill.off('text-change', handleTextChange);
    };
  }, [onChange]);

  useEffect(() => {
    const quill = quillInstanceRef.current;
    if (!quill) return;

    const nextContent = initialHtml ?? '';
    if (quill.root.innerHTML !== nextContent) {
      quill.root.innerHTML = nextContent;
    }
  }, [initialHtml]);

  return (
    <>
      <div className={styles.editorContainer}>
        <div ref={quillRef} className={styles.quillEditor} />
      </div>

      <Modal
        title='Chèn hình ảnh'
        open={isImageModalOpen}
        onCancel={handleModalCancel}
        onOk={handleInsertImage}
        okText='Chèn'
        cancelText='Hủy'
        confirmLoading={isUploading}
        okButtonProps={{ disabled: isUploading || (!imageUrl.trim() && !uploadedImageUrl) }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px' }}>URL hình ảnh:</label>
            <Input
              placeholder='Nhập URL hình ảnh'
              value={imageUrl}
              onChange={(e) => {
                setImageUrl(e.target.value);
                setUploadedImageUrl(null); // Clear uploaded image when URL is entered
              }}
              disabled={isUploading}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px' }}>Mô tả hình ảnh (tùy chọn):</label>
            <Input
              placeholder='Nhập mô tả hình ảnh'
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              disabled={isUploading}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px' }}>Hoặc tải lên từ máy tính:</label>
            <Upload
              beforeUpload={handleFileUpload}
              showUploadList={false}
              accept='image/*'
              maxCount={1}
              disabled={isUploading}
            >
              <Button
                style={{ width: 'auto' }}
                variant='outlined'
                icon={<UploadOutlined />}
                loading={isUploading}
                disabled={isUploading}
              >
                {isUploading ? 'Đang tải lên...' : 'Chọn hình ảnh'}
              </Button>
            </Upload>
          </div>
          {uploadedImageUrl && (
            <div style={{ marginTop: '8px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Hình ảnh đã tải lên:</label>
              <div
                style={{
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  padding: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <img
                  src={uploadedImageUrl}
                  alt='Preview'
                  style={{
                    maxWidth: '200px',
                    maxHeight: '150px',
                    objectFit: 'contain',
                    borderRadius: '4px'
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', color: '#52c41a', marginBottom: '4px' }}>✓ Tải lên thành công</div>
                  <div style={{ fontSize: '12px', color: '#666', wordBreak: 'break-all' }}>{uploadedImageUrl}</div>
                </div>
              </div>
            </div>
          )}
          {isUploading && (
            <div
              style={{
                padding: '12px',
                background: '#f0f0f0',
                borderRadius: '4px',
                textAlign: 'center',
                color: '#666'
              }}
            >
              Đang tải lên hình ảnh...
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
