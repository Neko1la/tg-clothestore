import { getProducts, setProducts, filterProducts } from './store.js';
import { requireAdmin } from './lib/telegram.js';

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

export async function GET(request) {
  const url = new URL(request.url);
  const search = url.searchParams.get('search') ?? undefined;
  const category = url.searchParams.get('category') ?? undefined;
  const size = url.searchParams.get('size') ?? undefined;
  const minPrice = url.searchParams.get('minPrice') ?? undefined;
  const maxPrice = url.searchParams.get('maxPrice') ?? undefined;

  const list = getProducts();
  const filtered = filterProducts(list, { search, category, size, minPrice, maxPrice });
  return json(filtered);
}

export async function POST(request) {
  const authError = checkAdmin(request);
  if (authError) return authError;

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }
  const { name, category, size, price, image, description } = body ?? {};
  if (!name || price == null) {
    return json({ error: 'name and price required' }, 400);
  }

  const product = {
    id: crypto.randomUUID(),
    name: String(name),
    category: category ? String(category) : '',
    size: size ? String(size) : '',
    price: Number(price) || 0,
    image: image ? String(image) : '',
    description: description ? String(description) : '',
  };

  const list = getProducts();
  list.push(product);
  setProducts(list);
  return json(product, 201);
}
