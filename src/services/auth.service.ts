import { api } from '@/config/axios-client.config';
import {
  AuthForgetPasswordRequestType,
  AuthForgetPasswordResponseType,
  AuthLoginRequestType,
  AuthLoginResponseType,
  AuthRegisterRequestType,
  AuthRegisterResponseType,
  AuthVerifyEmailRequestType,
  AuthVerifyEmailResponseType,
} from '@/types/auth.type';

export const AuthService = {
  register: async (data: AuthRegisterRequestType) => {
    const res = await api.post<AuthRegisterResponseType>('/auth/register', data);
    return res.data;
  },

  login: async (data: AuthLoginRequestType) => {
    const res = await api.post<AuthLoginResponseType>('/auth/login', data);
    return res.data;
  },
  googleLogin: async (data: { code: string }) => {
    const res = await api.post<AuthLoginResponseType>('/auth/login/google', data);
    return res.data;
  },
  verifyEmail: async (data: AuthVerifyEmailRequestType) => {
    const res = await api.post<AuthVerifyEmailResponseType>('/auth/verify-email', data);
    return res.data;
  },

  forgetPassword: async (data: AuthForgetPasswordRequestType) => {
    const res = await api.post<AuthForgetPasswordResponseType>('/auth/forgot-password', data);
    return res.data;
  },

  logout: async () => {
    const res = await api.get<AuthForgetPasswordResponseType>('/auth/logout');
    return res.data;
  },
};
