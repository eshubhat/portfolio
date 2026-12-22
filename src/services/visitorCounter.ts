
const API_BASE_URL = (
  import.meta.env.VITE_COUNTER_API_URL ?? ""
).replace(/\/$/, "");

export interface VisitorCount {
  total: number;
  today?: number;
}

async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Visitor API failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function recordVisitor(): Promise<VisitorCount> {
  return request<VisitorCount>("/api/views", {
    method: "POST",
  });
}

export function getVisitorCount(): Promise<VisitorCount> {
  return request<VisitorCount>("/api/views", {
    method: "GET",
  });
}
