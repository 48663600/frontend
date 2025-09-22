const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export function getToken(): string | null {
  return localStorage.getItem('token');
}

export function setToken(t: string) {
  localStorage.setItem('token', t);
}

export function clearToken() {
  localStorage.removeItem('token');
}

async function req(path: string, options: RequestInit = {}) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers: { ...headers, ...(options.headers || {}) } });
  if (!res.ok) {
    const msg = await res.text().catch(()=>'Error');
    throw new Error(msg || res.statusText);
  }
  return res.json();
}

export const api = {
  async register(email: string, password: string) {
    return req('/auth/register', { method: 'POST', body: JSON.stringify({ email, password }) });
  },
  async login(email: string, password: string) {
    return req('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
  },
  async tasksList() {
    return req('/tasks', { method: 'GET' });
  },
  async tasksCreate(payload: { title: string; description?: string }) {
    return req('/tasks', { method: 'POST', body: JSON.stringify(payload) });
  },
  async tasksUpdate(id: number, payload: any) {
    return req(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
  },
  async tasksDelete(id: number) {
    return req(`/tasks/${id}`, { method: 'DELETE' });
  }
}
