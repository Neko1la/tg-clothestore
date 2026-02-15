// In-memory store (resets on cold start). For persistence use Vercel Blob/KV or external DB.
const seed = () => [
  { id: crypto.randomUUID(), name: 'Футболка базовая', category: 'Футболки', size: 'M', price: 990, image: '', description: 'Хлопок 100%' },
  { id: crypto.randomUUID(), name: 'Худи оверсайз', category: 'Худи', size: 'L', price: 2490, image: '', description: 'Тёплое худи' },
  { id: crypto.randomUUID(), name: 'Джинсы скинни', category: 'Джинсы', size: '32', price: 1990, image: '', description: 'Классические джинсы' },
];

let products = seed();

export function getProducts() {
  return [...products];
}

export function setProducts(next) {
  products = next;
}

export function filterProducts(list, { search, category, size, minPrice, maxPrice }) {
  let out = list;
  if (search) {
    const q = String(search).toLowerCase();
    out = out.filter(
      (p) =>
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.description && p.description.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q))
    );
  }
  if (category) out = out.filter((p) => p.category === category);
  if (size) out = out.filter((p) => p.size === size);
  if (minPrice != null && minPrice !== '') {
    const min = Number(minPrice);
    if (!Number.isNaN(min)) out = out.filter((p) => p.price >= min);
  }
  if (maxPrice != null && maxPrice !== '') {
    const max = Number(maxPrice);
    if (!Number.isNaN(max)) out = out.filter((p) => p.price <= max);
  }
  return out;
}
