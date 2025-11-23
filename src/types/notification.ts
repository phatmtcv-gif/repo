import { ResponseBacSiOi } from './utils';

export interface NotificationMetadata {
  data?: {
    [key: string]: unknown;
  };
  link_app?: string;
  link_web?: string;
}

export enum NotificationType {
  PRESCRIPTION = 'prescription',
  APPOINTMENT = 'appointment',
  MESSAGE = 'message',
  SYSTEM = 'system'
}

export interface NotificationItem {
  id: number;
  title: string;
  content: string;
  type: `${NotificationType}`;
  is_read: boolean;
  created_at: string;
  metadata?: NotificationMetadata;
}

export interface NotificationPagination {
  page: number;
  size: number;
  total: number;
}

export interface NotificationListData {
  pagination: NotificationPagination;
  results: NotificationItem[];
}

export interface NotificationCountData {
  total: number;
  unread: number;
}

export type NotificationListResponse = ResponseBacSiOi<NotificationListData>;
export type NotificationCountResponse = ResponseBacSiOi<NotificationCountData>;
