
import axios from "axios";

import { API_BASE_URL } from "./config";
import { setupInterceptors } from "./interceptors";

export const api = axios.create({
  baseURL: API_BASE_URL,

  headers: {
    Accept: "application/json",
    "Accept-Language": "en",
  },

  withCredentials: true,
  withXSRFToken: true,
});

setupInterceptors(api);
