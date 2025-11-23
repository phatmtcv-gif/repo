import { $getRoot, $getSelection, $isRangeSelection, EditorState, FORMAT_TEXT_COMMAND } from 'lexical';
import { $insertNodes } from 'lexical';

import { Button, Input, Modal, Upload } from 'antd';
import { useEffect, useRef, useState } from 'react';

import { useParallelFileUpload } from '@/hooks/utils';
import { messageError, messageSuccess } from '@/hooks/utils';

import { PictureOutlined, UploadOutlined } from '@ant-design/icons';
import { BoldOutlined, ItalicOutlined, OrderedListOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { $generateHtmlFromNodes, $generateNodesFromDOM } from '@lexical/html';
import { LinkNode } from '@lexical/link';
import { INSERT_ORDERED_LIST_COMMAND, INSERT_UNORDERED_LIST_COMMAND, ListItemNode, ListNode } from '@lexical/list';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { ListPlugin } from '@lexical/react/LexicalListPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';

import { $createImageNode, ImageNode } from './ImageNode';
import styles from './LexicalEditor.module.scss';

interface LexicalEditorProps {
  initialHtml?: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

const initialConfig = {
  namespace: 'BlogEditor',
  theme: {
    paragraph: styles.paragraph,
    heading: {
      h1: styles.heading1,
      h2: styles.heading2,
      h3: styles.heading3
    },
    text: {
      bold: styles.bold,
      italic: styles.italic,
      underline: styles.underline
    },
    list: {
      ul: styles.ul,
      ol: styles.ol,
      listitem: styles.listItem
    },
    link: styles.link,
    quote: styles.quote
  },
  nodes: [HeadingNode, ListNode, ListItemNode, QuoteNode, LinkNode, ImageNode],
  onError: (error: Error) => {
    console.error('Lexical error:', error);
  }
};

function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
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

  const formatBold = () => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold');
  };

  const formatItalic = () => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic');
  };

  const formatBulletList = () => {
    editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined);
  };

  const formatNumberedList = () => {
    editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
  };

  const insertImage = (src: string, altText: string) => {
    editor.update(() => {
      const selection = $getSelection();
      const imageNode = $createImageNode({
        src,
        altText: altText || 'Image'
      });

      if ($isRangeSelection(selection)) {
        $insertNodes([imageNode]);
      } else {
        const root = $getRoot();
        root.append(imageNode);
      }
    });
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
      // Error handled by onError callback
    }

    return false; // Prevent default upload
  };

  const openImageModal = () => {
    setIsImageModalOpen(true);
  };

  return (
    <>
      <div className={styles.toolbar}>
        <Button type='text' icon={<BoldOutlined />} onClick={formatBold} title='Bold' />
        <Button type='text' icon={<ItalicOutlined />} onClick={formatItalic} title='Italic' />
        <Button type='text' icon={<UnorderedListOutlined />} onClick={formatBulletList} title='Bullet List' />
        <Button type='text' icon={<OrderedListOutlined />} onClick={formatNumberedList} title='Numbered List' />
        <Button type='text' icon={<PictureOutlined />} onClick={openImageModal} title='Insert Image' />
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

function InitialHtmlPlugin({ initialHtml }: { initialHtml?: string }) {
  const [editor] = useLexicalComposerContext();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (initialHtml && !isInitialized) {
      editor.update(() => {
        const parser = new DOMParser();
        const dom = parser.parseFromString(initialHtml, 'text/html');

        // Extract images and convert to ImageNodes
        const images = Array.from(dom.querySelectorAll('img'));
        const imageData = images.map((img) => ({
          src: img.getAttribute('src') || '',
          altText: img.getAttribute('alt') || '',
          width: img.getAttribute('width') || undefined,
          height: img.getAttribute('height') || undefined
        }));

        // Remove img tags temporarily so $generateNodesFromDOM doesn't try to process them
        images.forEach((img) => {
          const placeholder = document.createTextNode('IMAGE_PLACEHOLDER');
          img.replaceWith(placeholder);
        });

        const nodes = $generateNodesFromDOM(editor, dom);
        const root = $getRoot();
        root.clear();

        // Insert nodes and replace placeholders with ImageNodes
        nodes.forEach((node) => {
          const text = node.getTextContent();
          if (text.includes('IMAGE_PLACEHOLDER') && imageData.length > 0) {
            const imageInfo = imageData.shift();
            if (imageInfo && imageInfo.src) {
              root.append($createImageNode(imageInfo));
            }
          } else {
            root.append(node);
          }
        });

        // Add any remaining images
        imageData.forEach((imageInfo) => {
          if (imageInfo.src) {
            root.append($createImageNode(imageInfo));
          }
        });
      });
      setIsInitialized(true);
    } else if (!initialHtml && isInitialized) {
      // Reset when initialHtml is cleared
      editor.update(() => {
        const root = $getRoot();
        root.clear();
      });
      setIsInitialized(false);
    }
  }, [editor, initialHtml, isInitialized]);

  return null;
}

function OnChangePluginWrapper({ onChange }: { onChange: (html: string) => void }) {
  const [editor] = useLexicalComposerContext();

  const handleChange = (editorState: EditorState) => {
    editorState.read(() => {
      const htmlString = $generateHtmlFromNodes(editor, null);
      onChange(htmlString);
    });
  };

  return <OnChangePlugin onChange={handleChange} />;
}

export default function LexicalEditor({ initialHtml, onChange, placeholder }: LexicalEditorProps) {
  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className={styles.editorContainer}>
        <ToolbarPlugin />
        <div className={styles.editorWrapper}>
          <RichTextPlugin
            contentEditable={<ContentEditable className={styles.contentEditable} />}
            placeholder={<div className={styles.placeholder}>{placeholder || 'Nhập nội dung...'}</div>}
            ErrorBoundary={LexicalErrorBoundary}
          />
          <ListPlugin />
          <HistoryPlugin />
          <OnChangePluginWrapper onChange={onChange} />
          {initialHtml && <InitialHtmlPlugin initialHtml={initialHtml} />}
        </div>
      </div>
    </LexicalComposer>
  );
}
