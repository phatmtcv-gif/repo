import Quill from 'quill';
import 'quill/dist/quill.snow.css';

import { Button, Input, Modal, Upload } from 'antd';
import { useEffect, useRef, useState } from 'react';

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
  const quillRef = useRef<HTMLDivElement>(null);
  const quillInstanceRef = useRef<Quill | null>(null);
  const isInitializedRef = useRef(false);

  const { uploadFiles } = useParallelFileUpload({
    onComplete: (results) => {
      const successResult = results.find((r) => r.status === 'completed');
      if (successResult && successResult.uploadedUrl) {
        insertImage(successResult.uploadedUrl, imageAlt || 'Image');
        setIsImageModalOpen(false);
        setImageUrl('');
        setImageAlt('');
        messageSuccess('Thành công', 'Đã chèn hình ảnh');
      }
    },
    onError: (error) => {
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

  const handleImageByUrl = () => {
    if (!imageUrl.trim()) {
      messageError('Lỗi', 'Vui lòng nhập URL hình ảnh');
      return;
    }
    insertImage(imageUrl, imageAlt);
    setIsImageModalOpen(false);
    setImageUrl('');
    setImageAlt('');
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
      messageError('Lỗi', 'Không thể tải lên hình ảnh');
    }

    return false;
  };

  const openImageModal = () => {
    setIsImageModalOpen(true);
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
    if (initialHtml) {
      quill.root.innerHTML = initialHtml;
    }

    return () => {
      quillInstanceRef.current = null;
      isInitializedRef.current = false;
    };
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
    if (!quill || !initialHtml) return;

    const currentContent = quill.root.innerHTML;
    if (currentContent !== initialHtml) {
      quill.root.innerHTML = initialHtml;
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
        onCancel={() => {
          setIsImageModalOpen(false);
          setImageUrl('');
          setImageAlt('');
        }}
        onOk={handleImageByUrl}
        okText='Chèn'
        cancelText='Hủy'
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px' }}>URL hình ảnh:</label>
            <Input placeholder='Nhập URL hình ảnh' value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px' }}>Mô tả hình ảnh (tùy chọn):</label>
            <Input placeholder='Nhập mô tả hình ảnh' value={imageAlt} onChange={(e) => setImageAlt(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px' }}>Hoặc tải lên từ máy tính:</label>
            <Upload beforeUpload={handleFileUpload} showUploadList={false} accept='image/*' maxCount={1}>
              <Button icon={<UploadOutlined />}>Chọn hình ảnh</Button>
            </Upload>
          </div>
        </div>
      </Modal>
    </>
  );
}
