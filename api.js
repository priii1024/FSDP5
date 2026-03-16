// ===== API UTILITY =====
const API_BASE = '/api';

const api = {
  async request(method, endpoint, data = null) {
    const token = localStorage.getItem('token');
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' }
    };
    if (token) options.headers['Authorization'] = `Bearer ${token}`;
    if (data) options.body = JSON.stringify(data);

    try {
      const res = await fetch(`${API_BASE}${endpoint}`, options);
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || `Request failed: ${res.status}`);
      }
      return json;
    } catch (err) {
      throw err;
    }
  },

  get: (endpoint) => api.request('GET', endpoint),
  post: (endpoint, data) => api.request('POST', endpoint, data),
  put: (endpoint, data) => api.request('PUT', endpoint, data),
  delete: (endpoint) => api.request('DELETE', endpoint),
};

// Toast notifications
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast ${type}`;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 3500);
}

// Show/hide loading in buttons
function setButtonLoading(btn, loading) {
  const textEl = btn.querySelector('.btn-text');
  const loaderEl = btn.querySelector('.btn-loader');
  if (loading) {
    btn.disabled = true;
    if (textEl) textEl.classList.add('hidden');
    if (loaderEl) loaderEl.classList.remove('hidden');
  } else {
    btn.disabled = false;
    if (textEl) textEl.classList.remove('hidden');
    if (loaderEl) loaderEl.classList.add('hidden');
  }
}
