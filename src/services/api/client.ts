import { siteConfig } from "@/config/site";

/**
 * Thin HTTP client for the future NestJS REST API.
 *
 * While `siteConfig.apiBaseUrl` is empty, services fall back to local mock data
 * (see `withMock`). Once VITE_API_URL is set, the same service functions call the API
 * and nothing in the UI needs to change.
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export const isMockMode = () => !siteConfig.apiBaseUrl;

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${siteConfig.apiBaseUrl}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
    // Auth will use an httpOnly cookie set by NestJS, so no tokens live in frontend code.
    credentials: "include",
  });
  if (!res.ok) throw new ApiError(res.status, `Request to ${path} failed (${res.status})`);
  return (await res.json()) as T;
}

/** Use mock data in prototype mode, the real endpoint otherwise. */
export async function withMock<T>(path: string, mock: () => T, init?: RequestInit): Promise<T> {
  if (isMockMode()) return structuredClone(mock());
  return apiFetch<T>(path, init);
}
