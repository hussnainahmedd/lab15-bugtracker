const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}/api${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    const friendly = new Error('Could not reach the Bug Tracker API. Is the server running?');
    friendly.cause = error;
    throw friendly;
  }

  if (response.status === 204) return null;

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed with ${response.status}`);
    error.status = response.status;
    error.errors = data?.errors || {};
    throw error;
  }
  return data;
}

function queryString(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, value);
    }
  });
  const text = search.toString();
  return text ? `?${text}` : '';
}

export const bugsApi = {
  list(params, signal) {
    return request(`/bugs${queryString(params)}`, { signal });
  },
  get(id, signal) {
    return request(`/bugs/${id}`, { signal });
  },
  create(bug) {
    return request('/bugs', { method: 'POST', body: JSON.stringify(bug) });
  },
  update(id, bug) {
    return request(`/bugs/${id}`, { method: 'PUT', body: JSON.stringify(bug) });
  },
  patch(id, changes) {
    return request(`/bugs/${id}`, { method: 'PATCH', body: JSON.stringify(changes) });
  },
  remove(id) {
    return request(`/bugs/${id}`, { method: 'DELETE' });
  },
};
