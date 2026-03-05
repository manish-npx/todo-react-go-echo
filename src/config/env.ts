export const ENV = {
  API_BASE_URL: (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, ""),
};

export function buildApiUrl(path: string): string {
  if (!path.startsWith("/")) {
    return `${ENV.API_BASE_URL}/${path}`;
  }
  return `${ENV.API_BASE_URL}${path}`;
}