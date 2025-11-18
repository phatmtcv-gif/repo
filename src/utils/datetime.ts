import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import relativeTime from 'dayjs/plugin/relativeTime';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

// Initialize dayjs plugins
dayjs.extend(relativeTime); // For fromNow() functionality
dayjs.extend(utc); // For UTC support
dayjs.extend(timezone); // For timezone conversions
dayjs.extend(localizedFormat); // For localized format
dayjs.extend(customParseFormat); // For parsing custom formats

// Common date formats
export const DATE_FORMATS = {
  DEFAULT: 'DD/MM/YYYY HH:mm:ss',
  DATE_TIME: 'DD/MM/YYYY HH:mm:ss',
  DATE_TIME_WITHOUT_SECONDS: 'HH:mm - DD/MM/YYYY',
  DATE_ONLY: 'DD-MM-YYYY',
  MONTH_DAY_YEAR: 'MM-DD-YYYY',
  TIME_ONLY: 'HH:mm:ss',
  TIME_WITHOUT_SECONDS: 'HH:mm',
  MONTH_YEAR: 'MM/YYYY',
  ISO_FORMAT: 'YYYY-MM-DDTHH:mm:ss.sssZ',
  YEAR_MONTH_DAY: 'YYYY-MM-DD'
};

/**
 * Format a date string to the desired format
 * @param date - Date string, timestamp, or Date object
 * @param format - Output format (default: DATE_TIME)
 * @returns Formatted date string
 */
export const formatDate = (date: string | number | Date | undefined | null, format = DATE_FORMATS.DEFAULT): string => {
  if (!date) return '-';

  const dayjsObj = dayjs(date);
  return dayjsObj.isValid() ? dayjsObj.format(format) : '-';
};

/**
 * Format a timestamp to localized date and time
 * @param timestamp - Unix timestamp in milliseconds, ISO string, or Date object
 * @returns Formatted date/time string
 */
export const formatDateTime = (timestamp: string | number | Date | undefined | null): string => {
  return formatDate(timestamp, DATE_FORMATS.DATE_TIME);
};

/**
 * Format a date to just the date portion (DD/MM/YYYY)
 * @param date - Date string, timestamp, or Date object
 * @returns Formatted date string
 */
export const formatDateOnly = (date: string | number | Date | undefined | null): string => {
  return formatDate(date, DATE_FORMATS.DATE_ONLY);
};

/**
 * Format a time to just the time portion (HH:mm:ss)
 * @param time - Time string, timestamp, or Date object
 * @returns Formatted time string
 */
export const formatTimeOnly = (time: string | number | Date | undefined | null): string => {
  return formatDate(time, DATE_FORMATS.TIME_ONLY);
};

/**
 * Get relative time (e.g., "2 hours ago", "in 3 days")
 * @param date - Date string, timestamp, or Date object
 * @returns Relative time string
 */
export const getRelativeTime = (date: string | number | Date | undefined | null): string => {
  if (!date) return '-';

  const dayjsObj = dayjs(date);
  return dayjsObj.isValid() ? dayjsObj.fromNow() : '-';
};

/**
 * Check if a date is today
 * @param date - Date string, timestamp, or Date object
 * @returns Boolean indicating if date is today
 */
export const isToday = (date: string | number | Date | undefined | null): boolean => {
  if (!date) return false;

  const dayjsObj = dayjs(date);
  return dayjsObj.isValid() ? dayjsObj.isSame(dayjs(), 'day') : false;
};

/**
 * Check if a date is in the past
 * @param date - Date string, timestamp, or Date object
 * @returns Boolean indicating if date is in the past
 */
export const isPast = (date: string | number | Date | undefined | null): boolean => {
  if (!date) return false;

  const dayjsObj = dayjs(date);
  return dayjsObj.isValid() ? dayjsObj.isBefore(dayjs()) : false;
};

/**
 * Check if a date is in the future
 * @param date - Date string, timestamp, or Date object
 * @returns Boolean indicating if date is in the future
 */
export const isFuture = (date: string | number | Date | undefined | null): boolean => {
  if (!date) return false;

  const dayjsObj = dayjs(date);
  return dayjsObj.isValid() ? dayjsObj.isAfter(dayjs()) : false;
};

/**
 * Add time to a date
 * @param date - Date string, timestamp, or Date object
 * @param amount - Amount to add
 * @param unit - Unit to add (day, month, year, etc.)
 * @param format - Output format
 * @returns Formatted date string after addition
 */
export const addTime = (
  date: string | number | Date,
  amount: number,
  unit: 'day' | 'week' | 'month' | 'year' | 'hour' | 'minute' | 'second',
  format = DATE_FORMATS.DEFAULT
): string => {
  return dayjs(date).add(amount, unit).format(format);
};

/**
 * Subtract time from a date
 * @param date - Date string, timestamp, or Date object
 * @param amount - Amount to subtract
 * @param unit - Unit to subtract (day, month, year, etc.)
 * @param format - Output format
 * @returns Formatted date string after subtraction
 */
export const subtractTime = (
  date: string | number | Date,
  amount: number,
  unit: 'day' | 'week' | 'month' | 'year' | 'hour' | 'minute' | 'second',
  format = DATE_FORMATS.DEFAULT
): string => {
  return dayjs(date).subtract(amount, unit).format(format);
};

/**
 * Get difference between two dates
 * @param date1 - First date
 * @param date2 - Second date
 * @param unit - Unit to get difference in
 * @returns Number representing the difference
 */
export const getDiff = (
  date1: string | number | Date,
  date2: string | number | Date,
  unit: 'day' | 'week' | 'month' | 'year' | 'hour' | 'minute' | 'second' = 'day'
): number => {
  return dayjs(date1).diff(dayjs(date2), unit);
};

/**
 * Convert a string date to another format
 * @param dateStr - Date string
 * @param fromFormat - Input format
 * @param toFormat - Output format
 * @returns Formatted date string
 */
export const convertDateFormat = (dateStr: string, fromFormat: string, toFormat = DATE_FORMATS.DEFAULT): string => {
  const date = dayjs(dateStr, fromFormat);
  return date.isValid() ? date.format(toFormat) : '-';
};

/**
 * Get current date time in specified format
 * @param format - Output format
 * @returns Current date time formatted string
 */
export const getCurrentDateTime = (format = DATE_FORMATS.DEFAULT): string => {
  return dayjs().format(format);
};

/**
 * Parse a date string and return a dayjs object
 * @param dateStr - Date string
 * @param format - Format of the input date string
 * @returns dayjs object
 */
export const parseDate = (dateStr: string, format?: string) => {
  return format ? dayjs(dateStr, format) : dayjs(dateStr);
};

/**
 * Check if a date is valid
 * @param date - Date string, timestamp, or Date object
 * @param format - Format of the input date string (optional)
 * @returns Boolean indicating if date is valid
 */
export const isValidDate = (date: string | number | Date, format?: string): boolean => {
  return format ? dayjs(date, format).isValid() : dayjs(date).isValid();
};

export default {
  formatDate,
  formatDateTime,
  formatDateOnly,
  formatTimeOnly,
  getRelativeTime,
  isToday,
  isPast,
  isFuture,
  addTime,
  subtractTime,
  getDiff,
  convertDateFormat,
  getCurrentDateTime,
  parseDate,
  isValidDate,
  DATE_FORMATS
};
