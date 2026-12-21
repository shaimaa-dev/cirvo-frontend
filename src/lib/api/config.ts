const API_ORIGIN = process.env.NEXT_PUBLIC_API_ORIGIN;
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_ORIGIN || !API_BASE_URL) {
  throw new Error("API environment variables are missing");
}

export { API_ORIGIN, API_BASE_URL };