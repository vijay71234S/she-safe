const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
    });

    if (!res.ok) {
      throw new Error(`API Request failed with status ${res.status}`);
    }

    return (await res.json()) as T;
  } catch (error) {
    console.warn(`[API Fallback] Endpoint ${endpoint} unreachable, generating local client response.`, error);
    throw error;
  }
}
