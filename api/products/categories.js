import { getProducts } from '../store.js';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function GET() {
  const list = getProducts();
  const categories = [...new Set(list.map((p) => p.category).filter(Boolean))].sort();
  return json(categories);
}
