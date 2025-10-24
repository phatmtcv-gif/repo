import React, { useState, useRef, useEffect } from 'react';
import { Typography, message } from 'antd';

import Button from '@/components/ui/button/button';
import Input from '@/components/ui/Input';
import { BASE_API_URL } from '@/utils/constants';

import styles from './TestPresignedUpload.module.scss';

const { Title, Text } = Typography;

interface LogEntry {
  message: string;
  type: 'info' | 'success' | 'error';
  timestamp: string;
}

interface PresignedUrlResponse {
  data: {
    upload_url: string;
    key: string;
    content_type: string;
    expire_at: number;
    file_type: string;
  };
}

const TestPresignedUpload: React.FC = () => {
  const [token, setToken] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [publicUrl, setPublicUrl] = useState('');
  const [fileKey, setFileKey] = useState('');
  const [isImage, setIsImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, { message, type, timestamp }]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !token.trim()) {
      message.error('Please select a file and provide a token');
      return;
    }

    setIsUploading(true);
    setLogs([]);
    setPublicUrl('');
    setFileKey('');
    setIsImage(false);

    try {
      // Step 1: Get presigned URL
      addLog('Step 1: Requesting presigned URL from backend...');
      addLog(`File: ${selectedFile.name}, Size: ${selectedFile.size} bytes`);

      const signResponse = await fetch(`https://api-bacsioi.54vie.cloud/api/v1/upload/sign`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          file_name: selectedFile.name,
          size: selectedFile.size
        })
      });

      if (!signResponse.ok) {
        const errorText = await signResponse.text();
        throw new Error(`Failed to get presigned URL: ${signResponse.status} - ${errorText}`);
      }

      const signData: PresignedUrlResponse = await signResponse.json();
      addLog('Presigned URL received successfully!', 'success');
      addLog(`Key: ${signData.data.key}`);
      addLog(`Content-Type: ${signData.data.content_type}`);
      addLog(`Expires in: ${Math.floor((signData.data.expire_at * 1000 - Date.now()) / 1000)} seconds`);

      // Step 2: Upload file to S3 using presigned URL
      addLog('\nStep 2: Uploading file directly to S3...');

      const uploadResponse = await fetch(signData.data.upload_url, {
        method: 'PUT',
        headers: {
          'Content-Type': signData.data.content_type,
          'x-amz-acl': 'public-read'
        },
        body: selectedFile
      });

      if (!uploadResponse.ok) {
        const errorText = await uploadResponse.text();
        throw new Error(`Upload failed: ${uploadResponse.status} - ${errorText}`);
      }

      addLog('File uploaded successfully!', 'success');

      // Step 3: Generate public URL
      const generatedPublicUrl = `https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/${signData.data.key}`;
      addLog(`\nPublic URL: ${generatedPublicUrl}`, 'success');

      setPublicUrl(generatedPublicUrl);
      setFileKey(signData.data.key);
      setIsImage(signData.data.file_type === 'image');

      message.success('Upload successful!');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      addLog(`ERROR: ${errorMessage}`, 'error');
      message.error(`Upload failed: ${errorMessage}`);
      console.error(error);
    } finally {
      setIsUploading(false);
    }
  };

  const isFormReady = selectedFile !== null && token.trim() !== '';

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <Title level={2} className={styles.title}>
          Test Presigned URL Upload
        </Title>

        <div className={styles.formGroup}>
          <Text className={styles.label}>JWT Token (Bearer):</Text>
          <Input
            type='text'
            placeholder='Paste your JWT token here'
            value={token}
            onChange={(e) => setToken(e.target.value)}
            inputSize='large'
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <Text className={styles.label}>Select File:</Text>
          <input
            ref={fileInputRef}
            type='file'
            accept='image/*,.pdf,.doc,.docx'
            onChange={handleFileChange}
            className={styles.fileInput}
          />
          {selectedFile && <Text className={styles.fileName}>Selected: {selectedFile.name}</Text>}
        </div>

        <Button
          variant='filled'
          buttonSize='large'
          block
          disabled={!isFormReady || isUploading}
          loading={isUploading}
          onClick={handleUpload}
          className={styles.uploadButton}
        >
          Upload File
        </Button>

        {logs.length > 0 && (
          <div ref={logContainerRef} className={styles.logContainer}>
            {logs.map((log, index) => (
              <div key={index} className={`${styles.logEntry} ${styles[log.type]}`}>
                <span className={styles.timestamp}>[{log.timestamp}]</span> {log.message}
              </div>
            ))}
          </div>
        )}

        {publicUrl && (
          <div className={styles.resultContainer}>
            <Title level={3} className={styles.resultTitle}>
              Upload Successful!
            </Title>
            <div className={styles.resultItem}>
              <Text strong>File Key:</Text>
              <Text className={styles.resultValue}>{fileKey}</Text>
            </div>
            <div className={styles.resultItem}>
              <Text strong>Public URL:</Text>
              <a href={publicUrl} target='_blank' rel='noopener noreferrer' className={styles.link}>
                {publicUrl}
              </a>
            </div>
            {isImage && (
              <div className={styles.imagePreview}>
                <img src={publicUrl} alt='Uploaded file' className={styles.uploadedImage} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TestPresignedUpload;
