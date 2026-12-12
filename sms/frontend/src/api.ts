const BASE = (import.meta.env.VITE_API_URL ?? "") + "/api";
const TOKEN_KEY = "rollbook.token";

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t: string) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

let onUnauthorized: () => void = () => {};
export function setUnauthorizedHandler(fn: () => void) {
  onUnauthorized = fn;
}

export async function api<T>(path: string, options: { method?: string; body?: unknown } = {}): Promise<T> {
  const token = tokenStore.get();
  let res: Response;
  try {
    res = await fetch(BASE + path, {
      method: options.method ?? "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError("Can’t reach the server. Check that the API is running on port 3000.", 0);
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.status === false) {
    if (res.status === 401 && token) onUnauthorized();
    const msg: string = json.error || json.message || `Request failed (${res.status})`;
    throw new ApiError(msg.charAt(0).toUpperCase() + msg.slice(1), res.status);
  }
  return json.data as T;
}

export const money = (n: number) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);

export const date = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** "Saturday 12 December", the way a register page is headed. */
export const today = () =>
  new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

export const fullName = (u: { firstName: string; lastName: string }) => `${u.firstName} ${u.lastName}`;

/** The semester running today: the latest one that has already started, else the earliest upcoming one. */
export function currentSemester<T extends { resumption_date: string }>(list: T[]): T | undefined {
  const sorted = [...list].sort((a, b) => +new Date(a.resumption_date) - +new Date(b.resumption_date));
  const started = sorted.filter((s) => +new Date(s.resumption_date) <= Date.now());
  return started[started.length - 1] ?? sorted[0];
}
