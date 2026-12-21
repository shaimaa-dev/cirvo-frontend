
import axios from "axios";

import type {
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";

import {
  ensureCsrfCookie,
  refreshCsrfCookie,
} from "./csrf";

const csrfMethods = new Set<string>([
  "post",
  "put",
  "patch",
  "delete",
]);

type RetryableAxiosRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

export const setupInterceptors = (instance: AxiosInstance) => {
  // Request Interceptor
  instance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      const method = config.method?.toLowerCase();

      if (method && csrfMethods.has(method)) {
        await ensureCsrfCookie();
      }

      return config;
    },
    (error: unknown) => Promise.reject(error)
  );

  // Response Interceptor
  instance.interceptors.response.use(
    (response) => response,

    async (error: unknown) => {
      if (!axios.isAxiosError(error)) {
        return Promise.reject(error);
      }

      const config = error.config as
        | RetryableAxiosRequestConfig
        | undefined;

      if (!error.response || error.response.status !== 419 || !config) {
        return Promise.reject(error);
      }

      if (config._retry) {
        return Promise.reject(error);
      }

      config._retry = true;

      try {
        await refreshCsrfCookie();

        return instance.request(config);
      } catch (refreshError: unknown) {
        return Promise.reject(refreshError);
      }
    }
  );
};
