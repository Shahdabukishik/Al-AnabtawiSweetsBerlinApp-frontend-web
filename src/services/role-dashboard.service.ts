import { api } from '../lib/api';

export type Page<T> = { data: T[]; meta?: { total: number; page: number; limit: number; totalPages: number } };
export const roleApi = {
  employeeOrders: (params: object) => api.get<Page<any>>('/orders', { params }).then(r => r.data),
  employeeOrder: (id: string) => api.get(`/orders/${id}`).then(r => r.data),
  employeeActivity: (id: string, params: object = {}) => api.get(`/orders/${id}/activity`, { params }).then(r => r.data),
  employeeStatus: (id: string, status: string) => api.patch(`/orders/${id}/status`, { status }).then(r => r.data),
  employeeEdit: (id: string, body: object) => api.patch(`/orders/${id}`, body).then(r => r.data),
  driverOrders: (params: object) => api.get<Page<any>>('/driver/orders', { params }).then(r => r.data),
  driverOrder: (id: string) => api.get(`/driver/orders/${id}`).then(r => r.data),
  driverStatus: (id: string, body: { status: string; failureReason?: string }) => api.patch(`/driver/orders/${id}/delivery-status`, body).then(r => r.data),
  accountant: (path: string, params: object = {}) => api.get(`/accountant/${path}`, { params }).then(r => r.data),
  export: (params: object) => api.get('/accountant/reports/export', { params, responseType: 'blob' }),
};
