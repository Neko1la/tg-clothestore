import { put } from '@vercel/blob';
import { requireAdmin } from './lib/telegram.js';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST(request) {
  const initData = request.headers.get('X-Telegram-Init-Data') || '';
  const userId = requireAdmin(initData);
  if (userId === null) {
    return json({ error: 'Access denied' }, 403);
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return json({ error: 'Upload not configured (BLOB_READ_WRITE_TOKEN)' }, 503);
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return json({ error: 'Invalid form data' }, 400);
  }

  const file = formData.get('file');
  if (!file || !(file instanceof File)) {
    return json({ error: 'No file provided' }, 400);
  }

  const maxSize = 4 * 1024 * 1024; // 4 MB (Vercel body limit ~4.5 MB)
  if (file.size > maxSize) {
    return json({ error: 'File too large (max 4 MB)' }, 400);
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowedTypes.includes(file.type)) {
    return json({ error: 'Invalid file type (use JPEG, PNG, WebP or GIF)' }, 400);
  }

  const ext = file.name.split('.').pop() || 'jpg';
  const name = `products/${crypto.randomUUID()}.${ext}`;

  try {
    const blob = await put(name, file, { access: 'public' });
    return json({ url: blob.url });
  } catch (e) {
    return json({ error: e.message || 'Upload failed' }, 500);
  }
}
