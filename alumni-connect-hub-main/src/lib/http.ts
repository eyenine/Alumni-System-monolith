const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";
const TOKEN_TYPE_KEY = "tokenType";

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  tokenType?: string;
};

export const getTokens = () => ({
  accessToken: localStorage.getItem(ACCESS_TOKEN_KEY) || "",
  refreshToken: localStorage.getItem(REFRESH_TOKEN_KEY) || "",
  tokenType: localStorage.getItem(TOKEN_TYPE_KEY) || "Bearer",
});

export const storeTokens = (accessToken: string, refreshToken: string, tokenType = "Bearer") => {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  localStorage.setItem(TOKEN_TYPE_KEY, tokenType);
};

export const clearTokens = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(TOKEN_TYPE_KEY);
};

export const isAuthenticated = () => Boolean(getTokens().accessToken);

const toJson = async <T>(res: Response): Promise<T> => {
  const json = await res.json();
  return json as T;
};

const refreshTokens = async () => {
  const { refreshToken } = getTokens();
  if (!refreshToken) throw new Error("Missing refresh token");
  const res = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ refreshToken }),
  });
  const json = (await res.json()) as ApiResponse<AuthResponse>;
  if (!json.success || !json.data?.accessToken) {
    clearTokens();
    throw new Error(json.message || "Unable to refresh token");
  }
  storeTokens(json.data.accessToken, json.data.refreshToken, json.data.tokenType || "Bearer");
};

const apiRequest = async <T>(path: string, init: RequestInit, retry = true) => {
  const { accessToken, tokenType } = getTokens();
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init.headers || {}),
      ...(accessToken ? { Authorization: `${tokenType} ${accessToken}` } : {}),
    },
  });

  if (res.status === 401 && retry) {
    // attempt refresh once
    await refreshTokens();
    return apiRequest<T>(path, init, false);
  }

  if (res.status === 403) {
    throw new Error("Forbidden");
  }

  return toJson<ApiResponse<T>>(res);
};

export async function apiGet<T>(path: string, init?: RequestInit) {
  return apiRequest<T>(path, { ...init, method: "GET" });
}

export async function apiPost<T>(path: string, body: unknown, init?: RequestInit) {
  return apiRequest<T>(path, {
    method: "POST",
    body: JSON.stringify(body),
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
}

export async function apiPut<T>(path: string, body: unknown, init?: RequestInit) {
  return apiRequest<T>(path, {
    method: "PUT",
    body: JSON.stringify(body),
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
}

// Helper to extract auth user id (sub) from JWT; returns null if missing
export const getAuthUserIdFromToken = () => {
  const { accessToken } = getTokens();
  if (!accessToken) return null;
  try {
    const [, payload] = accessToken.split(".");
    const decoded = JSON.parse(atob(payload));
    return decoded.sub ? Number(decoded.sub) || null : null;
  } catch {
    return null;
  }
};

