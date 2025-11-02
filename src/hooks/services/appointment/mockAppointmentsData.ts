import { AppointmentResponse } from '@/types/book-appointment';

/**
 * Mock appointments data for UI testing
 * Format matches the API response structure
 */
export const mockAppointmentsResponse: AppointmentResponse[] = [
  // New appointments (pending approval)
  {
    id: 1,
    appointment_type: 'online',
    booking_day: '21-08-2025',
    clinic_id: 1,
    created_at: '2025-08-19T08:00:00Z',
    doctor_id: 1,
    end_time: 1080, // 18:00 (6:00 PM)
    link_online: 'https://meet.google.com/new-001',
    notes:
      'Cổ - đau rát sau khi ăn. Đau từ lúc sau khi ăn, có chịu chứng ho nhiều và ho đờm. Có nhiều chịu chứng lạ phát sinh mà search GG với chatgpt ra toàn các bệnh nguy hiểm nên nhờ bác sĩ tư vấn',
    price: 500000,
    start_time: 1020, // 17:00 (5:00 PM)
    status: 'new',
    updated_at: '2025-08-19T08:00:00Z'
  },
  {
    id: 2,
    appointment_type: 'offline',
    booking_day: '22-08-2025',
    clinic_id: 1,
    created_at: '2025-08-19T09:00:00Z',
    doctor_id: 1,
    end_time: 840, // 14:00 (2:00 PM)
    link_online: '',
    notes: 'Đặt lịch khám tổng quát, kiểm tra sức khỏe định kỳ',
    price: 350000,
    start_time: 780, // 13:00 (1:00 PM)
    status: 'new',
    updated_at: '2025-08-19T09:00:00Z'
  },
  {
    id: 3,
    appointment_type: 'online',
    booking_day: '23-08-2025',
    clinic_id: 1,
    created_at: '2025-08-19T10:00:00Z',
    doctor_id: 1,
    end_time: 600, // 10:00 (10:00 AM)
    link_online: 'https://meet.google.com/new-002',
    notes: 'Tư vấn về bệnh dị ứng, phát ban trên da',
    price: 400000,
    start_time: 540, // 09:00 (9:00 AM)
    status: 'new',
    updated_at: '2025-08-19T10:00:00Z'
  },
  // Approved appointments
  {
    id: 4,
    appointment_type: 'online',
    booking_day: '22-08-2025',
    clinic_id: 1,
    created_at: '2025-08-20T10:00:00Z',
    doctor_id: 1,
    end_time: 1080, // 18:00 (6:00 PM)
    link_online: 'https://meet.google.com/cki-pdzy-bng',
    notes:
      'Đau từ lúc sau khi ăn, có chủ chứng ho nhiều và ho đờm. Có nhiều chủ chứng là phát sinh mà search GG với chatgpt ra toàn các bệnh nguy hiểm nên nhớ nên tư vấn',
    price: 500000,
    start_time: 1020, // 17:00 (5:00 PM)
    status: 'approved',
    updated_at: '2025-08-20T10:00:00Z'
  },
  {
    id: 5,
    appointment_type: 'offline',
    booking_day: '23-08-2025',
    clinic_id: 1,
    created_at: '2025-08-20T11:00:00Z',
    doctor_id: 1,
    end_time: 840, // 14:00 (2:00 PM)
    link_online: '',
    notes: 'Đau rát vùng cổ họng, khó nuốt, sốt nhẹ',
    price: 300000,
    start_time: 780, // 13:00 (1:00 PM)
    status: 'approved',
    updated_at: '2025-08-20T11:00:00Z'
  },
  {
    id: 6,
    appointment_type: 'online',
    booking_day: '24-08-2025',
    clinic_id: 1,
    created_at: '2025-08-21T09:00:00Z',
    doctor_id: 1,
    end_time: 600, // 10:00 (10:00 AM)
    link_online: 'https://meet.google.com/xyz-1234-567',
    notes: 'Ho kéo dài hơn 1 tuần, đờm màu vàng',
    price: 500000,
    start_time: 540, // 09:00 (9:00 AM)
    status: 'approved',
    updated_at: '2025-08-21T09:00:00Z'
  },
  // Online status appointments
  {
    id: 7,
    appointment_type: 'online',
    booking_day: '25-08-2025',
    clinic_id: 1,
    created_at: '2025-08-21T14:00:00Z',
    doctor_id: 1,
    end_time: 1080, // 18:00
    link_online: 'https://meet.google.com/online-001',
    notes: 'Tư vấn về chế độ ăn uống và tập luyện',
    price: 400000,
    start_time: 1020, // 17:00
    status: 'online',
    updated_at: '2025-08-21T14:00:00Z'
  },
  {
    id: 8,
    appointment_type: 'online',
    booking_day: '26-08-2025',
    clinic_id: 1,
    created_at: '2025-08-22T08:00:00Z',
    doctor_id: 1,
    end_time: 720, // 12:00
    link_online: 'https://meet.google.com/online-002',
    notes: 'Khám định kỳ sau điều trị',
    price: 450000,
    start_time: 660, // 11:00
    status: 'online',
    updated_at: '2025-08-22T08:00:00Z'
  },
  // Offline clinic appointments (approved status)
  {
    id: 10,
    appointment_type: 'offline',
    booking_day: '27-08-2025',
    clinic_id: 1,
    created_at: '2025-08-22T10:00:00Z',
    doctor_id: 1,
    end_time: 960, // 16:00
    link_online: '',
    notes: 'Khám tại phòng khám, cần xét nghiệm',
    price: 350000,
    start_time: 900, // 15:00
    status: 'approved',
    updated_at: '2025-08-22T10:00:00Z'
  },
  {
    id: 11,
    appointment_type: 'offline',
    booking_day: '28-08-2025',
    clinic_id: 1,
    created_at: '2025-08-22T15:00:00Z',
    doctor_id: 1,
    end_time: 600, // 10:00
    link_online: '',
    notes: 'Tái khám sau phẫu thuật',
    price: 400000,
    start_time: 540, // 09:00
    status: 'approved',
    updated_at: '2025-08-22T15:00:00Z'
  },
  // Rejected appointments
  {
    id: 12,
    appointment_type: 'offline',
    booking_day: '22-08-2025',
    clinic_id: 1,
    created_at: '2025-08-19T08:00:00Z',
    doctor_id: 1,
    end_time: 1080, // 18:00
    link_online: '',
    notes:
      'Cổ - đau rát sau khi ăn. Đau từ lúc sau khi ăn, có chịu chứng ho nhiều và ho đờm. Có nhiều chịu chứng lạ phát sinh mà search GG với chatgpt ra toàn các bệnh nguy hiểm nên nhờ bác sĩ tư vấn',
    price: 500000,
    start_time: 1020, // 17:00
    status: 'rejected',
    updated_at: '2025-08-20T10:00:00Z'
  },
  {
    id: 13,
    appointment_type: 'offline',
    booking_day: '30-08-2025',
    clinic_id: 1,
    created_at: '2025-08-23T10:00:00Z',
    doctor_id: 1,
    end_time: 840, // 14:00
    link_online: '',
    notes: 'Đã đặt lịch trùng',
    price: 300000,
    start_time: 780, // 13:00
    status: 'rejected',
    updated_at: '2025-08-23T10:00:00Z'
  },
  // Done appointments (completed)
  {
    id: 14,
    appointment_type: 'online',
    booking_day: '15-08-2025',
    clinic_id: 1,
    created_at: '2025-08-10T08:00:00Z',
    doctor_id: 1,
    end_time: 1080, // 18:00
    link_online: 'https://meet.google.com/done-001',
    notes: 'Đã khám xong, được kê đơn thuốc và hướng dẫn điều trị',
    price: 500000,
    start_time: 1020, // 17:00
    status: 'done',
    updated_at: '2025-08-15T18:30:00Z'
  },
  {
    id: 15,
    appointment_type: 'offline',
    booking_day: '16-08-2025',
    clinic_id: 1,
    created_at: '2025-08-11T09:00:00Z',
    doctor_id: 1,
    end_time: 840, // 14:00
    link_online: '',
    notes: 'Đã hoàn thành khám, có kết quả xét nghiệm',
    price: 400000,
    start_time: 780, // 13:00
    status: 'done',
    updated_at: '2025-08-16T14:30:00Z'
  },
  {
    id: 16,
    appointment_type: 'online',
    booking_day: '17-08-2025',
    clinic_id: 1,
    created_at: '2025-08-12T10:00:00Z',
    doctor_id: 1,
    end_time: 720, // 12:00
    link_online: 'https://meet.google.com/done-002',
    notes: 'Tư vấn xong, bệnh nhân đã hiểu và thực hiện theo chỉ dẫn',
    price: 450000,
    start_time: 660, // 11:00
    status: 'done',
    updated_at: '2025-08-17T12:30:00Z'
  },
  {
    id: 17,
    appointment_type: 'offline',
    booking_day: '18-08-2025',
    clinic_id: 1,
    created_at: '2025-08-13T11:00:00Z',
    doctor_id: 1,
    end_time: 960, // 16:00
    link_online: '',
    notes: 'Khám và điều trị hoàn tất, hẹn tái khám sau 1 tuần',
    price: 350000,
    start_time: 900, // 15:00
    status: 'done',
    updated_at: '2025-08-18T16:30:00Z'
  },
  // More approved for pagination testing
  {
    id: 18,
    appointment_type: 'online',
    booking_day: '31-08-2025',
    clinic_id: 1,
    created_at: '2025-08-24T08:00:00Z',
    doctor_id: 1,
    end_time: 720, // 12:00
    link_online: 'https://meet.google.com/more-001',
    notes: 'Tư vấn sức khỏe tổng quát',
    price: 450000,
    start_time: 660, // 11:00
    status: 'approved',
    updated_at: '2025-08-24T08:00:00Z'
  },
  {
    id: 19,
    appointment_type: 'offline',
    booking_day: '01-09-2025',
    clinic_id: 1,
    created_at: '2025-08-24T11:00:00Z',
    doctor_id: 1,
    end_time: 1080, // 18:00
    link_online: '',
    notes: 'Khám sức khỏe định kỳ',
    price: 350000,
    start_time: 1020, // 17:00
    status: 'approved',
    updated_at: '2025-08-24T11:00:00Z'
  },
  {
    id: 20,
    appointment_type: 'online',
    booking_day: '02-09-2025',
    clinic_id: 1,
    created_at: '2025-08-25T09:00:00Z',
    doctor_id: 1,
    end_time: 600, // 10:00
    link_online: 'https://meet.google.com/more-002',
    notes: 'Tư vấn dinh dưỡng cho trẻ em',
    price: 400000,
    start_time: 540, // 09:00
    status: 'approved',
    updated_at: '2025-08-25T09:00:00Z'
  },
  {
    id: 21,
    appointment_type: 'offline',
    booking_day: '03-09-2025',
    clinic_id: 1,
    created_at: '2025-08-25T10:00:00Z',
    doctor_id: 1,
    end_time: 840, // 14:00
    link_online: '',
    notes: 'Khám chuyên khoa tim mạch',
    price: 500000,
    start_time: 780, // 13:00
    status: 'approved',
    updated_at: '2025-08-25T10:00:00Z'
  },
  {
    id: 22,
    appointment_type: 'online',
    booking_day: '04-09-2025',
    clinic_id: 1,
    created_at: '2025-08-26T08:00:00Z',
    doctor_id: 1,
    end_time: 960, // 16:00
    link_online: 'https://meet.google.com/more-003',
    notes: 'Tư vấn về thuốc và cách sử dụng',
    price: 450000,
    start_time: 900, // 15:00
    status: 'online',
    updated_at: '2025-08-26T08:00:00Z'
  },
  {
    id: 23,
    appointment_type: 'offline',
    booking_day: '05-09-2025',
    clinic_id: 1,
    created_at: '2025-08-26T14:00:00Z',
    doctor_id: 1,
    end_time: 720, // 12:00
    link_online: '',
    notes: 'Khám và điều trị viêm xoang',
    price: 300000,
    start_time: 660, // 11:00
    status: 'rejected',
    updated_at: '2025-08-26T14:00:00Z'
  },
  // Additional mock data for load more testing
  {
    id: 24,
    appointment_type: 'online',
    booking_day: '06-09-2025',
    clinic_id: 1,
    created_at: '2025-08-27T08:00:00Z',
    doctor_id: 1,
    end_time: 840, // 14:00
    link_online: 'https://meet.google.com/loadmore-001',
    notes: 'Tư vấn về đau đầu kéo dài',
    price: 450000,
    start_time: 780, // 13:00
    status: 'approved',
    updated_at: '2025-08-27T08:00:00Z'
  },
  {
    id: 25,
    appointment_type: 'offline',
    booking_day: '07-09-2025',
    clinic_id: 1,
    created_at: '2025-08-27T09:00:00Z',
    doctor_id: 1,
    end_time: 960, // 16:00
    link_online: '',
    notes: 'Khám tim mạch định kỳ',
    price: 500000,
    start_time: 900, // 15:00
    status: 'approved',
    updated_at: '2025-08-27T09:00:00Z'
  },
  {
    id: 26,
    appointment_type: 'online',
    booking_day: '08-09-2025',
    clinic_id: 1,
    created_at: '2025-08-27T10:00:00Z',
    doctor_id: 1,
    end_time: 600, // 10:00
    link_online: 'https://meet.google.com/loadmore-002',
    notes: 'Tư vấn về chế độ dinh dưỡng',
    price: 400000,
    start_time: 540, // 09:00
    status: 'approved',
    updated_at: '2025-08-27T10:00:00Z'
  },
  {
    id: 27,
    appointment_type: 'offline',
    booking_day: '09-09-2025',
    clinic_id: 1,
    created_at: '2025-08-27T11:00:00Z',
    doctor_id: 1,
    end_time: 1080, // 18:00
    link_online: '',
    notes: 'Khám tổng quát và xét nghiệm máu',
    price: 350000,
    start_time: 1020, // 17:00
    status: 'approved',
    updated_at: '2025-08-27T11:00:00Z'
  },
  {
    id: 28,
    appointment_type: 'online',
    booking_day: '10-09-2025',
    clinic_id: 1,
    created_at: '2025-08-27T14:00:00Z',
    doctor_id: 1,
    end_time: 720, // 12:00
    link_online: 'https://meet.google.com/loadmore-003',
    notes: 'Tư vấn về bệnh dị ứng',
    price: 450000,
    start_time: 660, // 11:00
    status: 'online',
    updated_at: '2025-08-27T14:00:00Z'
  },
  {
    id: 29,
    appointment_type: 'offline',
    booking_day: '11-09-2025',
    clinic_id: 1,
    created_at: '2025-08-28T08:00:00Z',
    doctor_id: 1,
    end_time: 840, // 14:00
    link_online: '',
    notes: 'Tái khám sau điều trị',
    price: 400000,
    start_time: 780, // 13:00
    status: 'approved',
    updated_at: '2025-08-28T08:00:00Z'
  },
  {
    id: 30,
    appointment_type: 'online',
    booking_day: '12-09-2025',
    clinic_id: 1,
    created_at: '2025-08-28T09:00:00Z',
    doctor_id: 1,
    end_time: 960, // 16:00
    link_online: 'https://meet.google.com/loadmore-004',
    notes: 'Tư vấn về thuốc và tác dụng phụ',
    price: 500000,
    start_time: 900, // 15:00
    status: 'approved',
    updated_at: '2025-08-28T09:00:00Z'
  },
  {
    id: 31,
    appointment_type: 'offline',
    booking_day: '13-09-2025',
    clinic_id: 1,
    created_at: '2025-08-28T10:00:00Z',
    doctor_id: 1,
    end_time: 600, // 10:00
    link_online: '',
    notes: 'Khám chuyên khoa da liễu',
    price: 300000,
    start_time: 540, // 09:00
    status: 'approved',
    updated_at: '2025-08-28T10:00:00Z'
  },
  {
    id: 32,
    appointment_type: 'online',
    booking_day: '14-09-2025',
    clinic_id: 1,
    created_at: '2025-08-28T11:00:00Z',
    doctor_id: 1,
    end_time: 1080, // 18:00
    link_online: 'https://meet.google.com/loadmore-005',
    notes: 'Tư vấn về vấn đề giấc ngủ',
    price: 450000,
    start_time: 1020, // 17:00
    status: 'online',
    updated_at: '2025-08-28T11:00:00Z'
  },
  {
    id: 33,
    appointment_type: 'offline',
    booking_day: '15-09-2025',
    clinic_id: 1,
    created_at: '2025-08-28T14:00:00Z',
    doctor_id: 1,
    end_time: 720, // 12:00
    link_online: '',
    notes: 'Khám và điều trị đau lưng',
    price: 400000,
    start_time: 660, // 11:00
    status: 'approved',
    updated_at: '2025-08-28T14:00:00Z'
  },
  {
    id: 34,
    appointment_type: 'online',
    booking_day: '16-09-2025',
    clinic_id: 1,
    created_at: '2025-08-29T08:00:00Z',
    doctor_id: 1,
    end_time: 840, // 14:00
    link_online: 'https://meet.google.com/loadmore-006',
    notes: 'Tư vấn về chế độ tập luyện',
    price: 500000,
    start_time: 780, // 13:00
    status: 'approved',
    updated_at: '2025-08-29T08:00:00Z'
  },
  {
    id: 35,
    appointment_type: 'offline',
    booking_day: '17-09-2025',
    clinic_id: 1,
    created_at: '2025-08-29T09:00:00Z',
    doctor_id: 1,
    end_time: 960, // 16:00
    link_online: '',
    notes: 'Khám và chẩn đoán bệnh tiêu hóa',
    price: 350000,
    start_time: 900, // 15:00
    status: 'rejected',
    updated_at: '2025-08-29T09:00:00Z'
  }
];

/**
 * Filter mock data by status
 */
export const getMockAppointmentsByStatus = (status?: string): AppointmentResponse[] => {
  if (!status) return mockAppointmentsResponse;
  return mockAppointmentsResponse.filter((app) => app.status === status);
};

/**
 * Filter mock data by appointment type (mode)
 */
export const getMockAppointmentsByMode = (mode?: string): AppointmentResponse[] => {
  if (!mode) return mockAppointmentsResponse;
  // Map 'offline' mode to appointment_type='offline'
  if (mode === 'offline') {
    return mockAppointmentsResponse.filter((app) => app.appointment_type === 'offline');
  }
  // Map 'online' mode to appointment_type='online'
  if (mode === 'online') {
    return mockAppointmentsResponse.filter((app) => app.appointment_type === 'online');
  }
  return mockAppointmentsResponse;
};

/**
 * Get paginated mock data
 */
export const getPaginatedMockData = (
  page: number,
  limit: number,
  status?: string,
  mode?: string
): { data: AppointmentResponse[]; total: number } => {
  let filtered: AppointmentResponse[];

  // Filter by mode if provided, otherwise filter by status
  if (mode) {
    filtered = getMockAppointmentsByMode(mode);
  } else {
    filtered = getMockAppointmentsByStatus(status);
  }

  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedData = filtered.slice(start, end);

  return {
    data: paginatedData,
    total: filtered.length
  };
};
