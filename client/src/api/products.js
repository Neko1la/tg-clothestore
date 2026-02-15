const API = '/api';

function adminHeaders() {
  const initData = typeof window !== 'undefined' && window.Telegram?.WebApp?.initData ? window.Telegram.WebApp.initData : '';
  return { 'X-Telegram-Init-Data': initData };
}

export async function fetchProducts(params = {}) {
  const searchParams = new URLSearchParams();
  if (params.search) searchParams.set('search', params.search);
  if (params.category) searchParams.set('category', params.category);
  if (params.size) searchParams.set('size', params.size);
  if (params.minPrice != null) searchParams.set('minPrice', params.minPrice);
  if (params.maxPrice != null) searchParams.set('maxPrice', params.maxPrice);
  const qs = searchParams.toString();
  const url = qs ? `${API}/products?${qs}` : `${API}/products`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch(`${API}/products/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

export async function createProduct(data) {
  const res = await fetch(`${API}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...adminHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to create product');
  }
  return res.json();
}

export async function updateProduct(id, data) {
  const res = await fetch(`${API}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...adminHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update product');
  return res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${API}/products/${id}`, {
    method: 'DELETE',
    headers: adminHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete product');
}

export async function checkAdmin() {
  const res = await fetch(`${API}/auth/me`, {
    headers: adminHeaders(),
  });
  if (res.status === 403) return false;
  if (!res.ok) return false;
  const data = await res.json().catch(() => ({}));
  return data.ok === true && data.userId != null;
}

export async function uploadImage(file) {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${API}/upload`, {
    method: 'POST',
    headers: adminHeaders(),
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Upload failed');
  }
  const data = await res.json();
  return data.url;
}
