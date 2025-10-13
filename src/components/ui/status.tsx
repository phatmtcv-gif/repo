import { Badge, Tag } from 'antd';
import React from 'react';

type StatusConfig = {
  color: string;
  text: string;
};

/**
 * Returns a status configuration object based on the status string
 * @param status - The status string
 * @param translations - Optional translations map for status text
 * @returns StatusConfig object with color and text
 */
export const getStatusConfig = (status: string, translations: Record<string, string> = {}): StatusConfig => {
  const statusMap: Record<string, { color: string }> = {
    // Order statuses
    new: { color: 'blue' },
    accepted: { color: 'cyan' },
    in_progress: { color: 'processing' },
    completed: { color: 'success' },
    cancelled: { color: 'error' },
    // Driver registration statuses
    approved: { color: 'success' },
    rejected: { color: 'error' },
    //Role statuses
    system_admin: { color: 'purple' },
    driver: { color: 'green' },
    customer: { color: 'orange' },
    admin: { color: 'volcano' },
    //Registration statuses
    taxi_intercity: { color: 'geekblue' },
    delivery: { color: 'magenta' }
  };

  const baseConfig = statusMap[status] || { color: 'default' };
  const text = translations[status] || status;

  return {
    ...baseConfig,
    text
  };
};

/**
 * Returns a Badge component for the given status
 * @param status - The status string
 * @param translations - Optional translations map for status text
 * @returns Badge component
 */
export const getStatusBadge = (status: string, translations: Record<string, string> = {}): React.ReactNode => {
  const { color, text } = getStatusConfig(status, translations);
  return <Badge color={color} text={text} />;
};

/**
 * Returns a Tag component for the given status
 * @param status - The status string
 * @param translations - Optional translations map for status text
 * @returns Tag component
 */
export const getStatusTag = (status: string, translations: Record<string, string> = {}): React.ReactNode => {
  const { color, text } = getStatusConfig(status, translations);
  return <Tag color={color}>{text}</Tag>;
};
