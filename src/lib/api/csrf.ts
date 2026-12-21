
import axios from "axios";

import { API_ORIGIN } from "./config";

const csrfClient = axios.create({
  baseURL: API_ORIGIN,
  withCredentials: true,
});

let csrfPromise: Promise<void> | null = null;
let refreshPromise: Promise<void> | null = null;

export function ensureCsrfCookie(): Promise<void> {
  if (!csrfPromise) {
    csrfPromise = csrfClient
      .get("/sanctum/csrf-cookie")
      .then(() => undefined)
      .catch((error: unknown) => {
        csrfPromise = null;
        throw error;
      });
  }

  return csrfPromise;
}

export function refreshCsrfCookie(): Promise<void> {
  if (!refreshPromise) {
    csrfPromise = null;

    refreshPromise = ensureCsrfCookie()
      .catch((error: unknown) => {
        csrfPromise = null;
        throw error;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

export function resetCsrfCookie(): void {
  csrfPromise = null;
}
