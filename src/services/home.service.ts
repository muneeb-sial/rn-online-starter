import { api } from '@/config/axios-client.config';
import type { HomeRequestType, HomeResponseType } from '@/types/home.type';

export const HomeService = {
  create: async (data: HomeRequestType) => {
    const res = await api.post<HomeResponseType>('/home', data);
    return res.data;
  },
  read: async (id: string) => {
    const res = await api.get<HomeResponseType>(`/home/${id}`);
    return res.data;
  },
  update: async (id: string, data: HomeRequestType) => {
    const res = await api.put<HomeResponseType>(`/home/${id}`, data);
    return res.data;
  },
  delete: async (id: string) => {
    const res = await api.delete<HomeResponseType>(`/home/${id}`);
    return res.data;
  },
};
