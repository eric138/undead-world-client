const TOKEN_KEY = 'uw_token';

// --- token storage (localStorage = stay-logged-in on this machine) ---
const getToken = () => localStorage.getItem(TOKEN_KEY);
const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
const clearToken = () => localStorage.removeItem(TOKEN_KEY);

// --- core request helper ---
// All paths are relative (/api/...) — the Vite proxy makes them same-origin.
const request = async (path, { method = 'GET', body, auth = true } = {}) => {
  const headers = { };
  if (body) headers['Content-Type'] = 'application/json';

  const token = getToken();
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`/api${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  // Parse body when present; tolerate empty responses (204, etc.)
  const data = res.headers.get('content-type')?.includes('application/json')
    ? await res.json()
    : null;

  if (!res.ok) {
    // Central 401 handling: expired/invalid token → wipe session state.
    // (Redirect-to-login comes when the auth slice + router hook up.)
    if (res.status === 401 && auth) clearToken();
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }

  return data;
};

// --- endpoint wrappers (thin, typed by convention) ---
const register = (character_name, email, password) =>
  request('/auth/register', { method: 'POST', body: { character_name, email, password }, auth: false });

const login = (character_name, password) =>
  request('/auth/login', { method: 'POST', body: { character_name, password }, auth: false });

const getMe = () => request('/users/me');

const getHealth = () => request('/health', { auth: false });

export { getToken, setToken, clearToken, register, login, getMe, getHealth };