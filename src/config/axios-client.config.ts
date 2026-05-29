'use client';
import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import { toast } from 'sonner-native';
// import { useAuthStore } from "@/hooks/useAuthStore";
import { NEXT_PUBLIC_API_URL } from './env';

const DEBUG_MODE = true;
const SHOW_ERROR_ONLY = true;
function createHttpClient(): AxiosInstance {
  const client = axios.create({
    baseURL: NEXT_PUBLIC_API_URL,
    timeout: 10_000,
    withCredentials: true,
  });

  /* -------------------- REQUEST -------------------- */
  client.interceptors.request.use(
    (config) => {
      // token wiring
      // const accessToken = useAuthStore.getState().accessToken;
      // if (accessToken)
      // config.headers.Authorization = `Bearer ${accessToken}`;
      // else
      // delete config.headers.Authorization;

      // Handle FormData for file uploads
      if (config.data instanceof FormData) {
        // Remove Content-Type header to let axios set it with boundary
        delete config.headers['Content-Type'];
      } else if (config.data && !(config.data instanceof FormData)) {
        // Set JSON content type for non-FormData requests
        config.headers['Content-Type'] = 'application/json';
      }

      if (DEBUG_MODE) {
        console.log('[HTTP → REQUEST]', {
          method: config.method,
          url: config.url,
          headers: config.headers,
          params: config.params,
          data: config.data instanceof FormData ? '[FormData]' : config.data,
        });
      }
      return config;
    },
    (error: AxiosError) => {
      if (DEBUG_MODE) {
        console.error('[HTTP → REQUEST ERROR]', error);
      }
      return Promise.reject(error);
    }
  );

  /* -------------------- RESPONSE -------------------- */
  client.interceptors.response.use(
    (response: AxiosResponse) => {
      if (DEBUG_MODE && !SHOW_ERROR_ONLY) {
        toast.success('Request successful');
        console.log('[HTTP ← RESPONSE]', {
          url: response.config.url,
          status: response.status,
          headers: response.headers,
          data: response.data,
        });
      }
      return response;
    },
    (error: AxiosError<{ message: string | string[] }>) => {
      if (DEBUG_MODE) {
        if (Array.isArray(error.response?.data?.message)) {
          toast.error(error?.response?.data?.message[0] || 'Something went wrong');
          // toast.error(error?.response?.data?.message.join('\n') || "Something went wrong")
        } else {
          toast.error(error?.response?.data?.message || 'Something went wrong');
        }
        console.error('[HTTP ← RESPONSE ERROR]', {
          message: error.message,
          code: error.code,
          status: error.response?.status,
          url: error.config?.url,
          response: error.response?.data,
        });
      }

      // normalize error shape
      return Promise.reject({
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        isAxiosError: true,
      });
    }
  );

  return client;
}
export const api = createHttpClient();
export const clientApi = api;
