import { siteConfig } from "@/config/site";

/**
 * Thin HTTP client for the future NestJS REST API.
 *
 * Services use local mock data by default. A service opts into API reads by
 * passing `useApi: true` to `withMock`; setting VITE_API_URL alone does not
 * switch unrelated features to the backend.
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const baseUrl = siteConfig.apiBaseUrl.replace(/\/+$/, "");
  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
    // Auth will use an httpOnly cookie set by NestJS, so no tokens live in frontend code.
    credentials: "include",
  });
  if (!res.ok) throw new ApiError(res.status, `Request to ${path} failed (${res.status})`);
  return (await res.json()) as T;
}

/** Return mock data by default; opt individual services into API mode. */
export type WithMockOptions = {
  useApi?: boolean;
  init?: RequestInit;
  notFoundAsNull?: boolean;
};

export function withMock<T>(
  path: string,
  mock: () => T,
  options?: WithMockOptions & { notFoundAsNull?: false },
): Promise<T>;
export function withMock<T>(
  path: string,
  mock: () => T | null,
  options: WithMockOptions & { notFoundAsNull: true },
): Promise<T | null>;
export async function withMock<T>(
  path: string,
  mock: () => T | null,
  options: WithMockOptions = {},
): Promise<T | null> {
  if (!options.useApi || !siteConfig.apiBaseUrl) {
    return structuredClone(mock());
  }

  try {
    return await apiFetch<T | null>(path, options.init);
  } catch (error) {
    if (options.notFoundAsNull && error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}
