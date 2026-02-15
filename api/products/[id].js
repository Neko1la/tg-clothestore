import { getProducts, setProducts } from '../store.js';
import { requireAdmin } from '../lib/telegram.js';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function checkAdmin(request) {
  const initData = request.headers.get('X-Telegram-Init-Data') || '';
  const userId = requireAdmin(initData);
  if (userId === null) return json({ error: 'Access denied' }, 403);
  return null;
}

function getId(request) {
  const path = new URL(request.url).pathname;
  const match = path.match(/\/api\/products\/([^/]+)$/);
  return match ? match[1] : null;
}

export async function PUT(request) {
  const authError = checkAdmin(request);
  if (authError) return authError;

  const id = getId(request);
  if (!id) return json({ error: 'Not found' }, 404);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  const list = getProducts();
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return json({ error: 'Product not found' }, 404);

  const { name, category, size, price, image, description } = body ?? {};
  list[idx] = {
    ...list[idx],
    ...(name != null && { name: String(name) }),
    ...(category != null && { category: String(category) }),
    ...(size != null && { size: String(size) }),
    ...(price != null && { price: Number(price) }),
    ...(image != null && { image: String(image) }),
    ...(description != null && { description: String(description) }),
  };
  setProducts(list);
  return json(list[idx]);
}

export async function DELETE(request) {
  const authError = checkAdmin(request);
  if (authError) return authError;

  const id = getId(request);
  if (!id) return json({ error: 'Not found' }, 404);

  const list = getProducts();
  const filtered = list.filter((p) => p.id !== id);
  if (filtered.length === list.length) return json({ error: 'Product not found' }, 404);
  setProducts(filtered);
  return new Response(null, { status: 204 });
}
