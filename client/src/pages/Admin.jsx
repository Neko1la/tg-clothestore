import { useState, useEffect } from 'react';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  checkAdmin,
  uploadImage,
} from '../api/products';
import styles from './Admin.module.css';

const emptyProduct = {
  name: '',
  category: '',
  size: '',
  price: '',
  image: '',
  description: '',
};

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [isAdmin, setIsAdmin] = useState(null);

  useEffect(() => {
    (async () => {
      const ok = await checkAdmin();
      setIsAdmin(ok);
      if (ok) load();
      else setLoading(false);
    })();
  }, []);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchProducts();
      setProducts(list);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, image: url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  function resetForm() {
    setForm(emptyProduct);
    setEditingId(null);
  }

  function editProduct(product) {
    setForm({
      name: product.name,
      category: product.category || '',
      size: product.size || '',
      price: String(product.price),
      image: product.image || '',
      description: product.description || '',
    });
    setEditingId(product.id);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const payload = {
        name: form.name.trim(),
        category: form.category.trim(),
        size: form.size.trim(),
        price: Number(form.price) || 0,
        image: form.image.trim(),
        description: form.description.trim(),
      };
      if (editingId) {
        await updateProduct(editingId, payload);
        setMessage('Товар обновлён');
      } else {
        await createProduct(payload);
        setMessage('Товар добавлен');
      }
      resetForm();
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Удалить этот товар?')) return;
    setError(null);
    try {
      await deleteProduct(id);
      setMessage('Товар удалён');
      await load();
      if (editingId === id) resetForm();
    } catch (e) {
      setError(e.message);
    }
  }

  if (isAdmin === false) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Админ-панель</h1>
        <p className={styles.denied}>Доступ запрещён. В панель может заходить только администратор.</p>
      </div>
    );
  }

  if (isAdmin === null || loading) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Админ-панель</h1>
        <p className={styles.status}>Проверка доступа...</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Админ-панель</h1>
      <p className={styles.subtitle}>Добавление и редактирование товаров</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Название *
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Футболка базовая"
            className={styles.input}
            required
          />
        </label>
        <label className={styles.label}>
          Категория
          <input
            type="text"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            placeholder="Футболки"
            className={styles.input}
          />
        </label>
        <label className={styles.label}>
          Размер
          <input
            type="text"
            value={form.size}
            onChange={(e) => setForm((f) => ({ ...f, size: e.target.value }))}
            placeholder="M"
            className={styles.input}
          />
        </label>
        <label className={styles.label}>
          Цена (₽) *
          <input
            type="number"
            min="0"
            value={form.price}
            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
            placeholder="990"
            className={styles.input}
            required
          />
        </label>
        <label className={styles.label}>
          Изображение товара
          <div className={styles.imageRow}>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFileChange}
              disabled={uploading}
              className={styles.fileInput}
            />
            {uploading && <span className={styles.uploadStatus}>Загрузка...</span>}
          </div>
          {form.image && (
            <div className={styles.previewWrap}>
              <img src={form.image} alt="Превью" className={styles.preview} />
              <button type="button" onClick={() => setForm((f) => ({ ...f, image: '' }))} className={styles.clearImg}>
                Убрать
              </button>
            </div>
          )}
          <input
            type="url"
            value={form.image}
            onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
            placeholder="или вставьте URL изображения"
            className={styles.input}
          />
        </label>
        <label className={styles.label}>
          Описание
          <textarea
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Краткое описание"
            className={styles.textarea}
            rows={3}
          />
        </label>
        {error && <p className={styles.error}>{error}</p>}
        {message && <p className={styles.message}>{message}</p>}
        <div className={styles.formActions}>
          {editingId && (
            <button type="button" onClick={resetForm} className={styles.cancelBtn}>
              Отмена
            </button>
          )}
          <button type="submit" disabled={saving} className={styles.submitBtn}>
            {saving ? 'Сохранение...' : editingId ? 'Сохранить изменения' : 'Добавить товар'}
          </button>
        </div>
      </form>

      <h2 className={styles.listTitle}>Товары ({products.length})</h2>
      {loading && <p className={styles.status}>Загрузка...</p>}
      {!loading && products.length === 0 && (
        <p className={styles.empty}>Нет товаров. Добавьте первый.</p>
      )}
      {!loading && products.length > 0 && (
        <ul className={styles.list}>
          {products.map((product) => (
            <li key={product.id} className={styles.item}>
              <div className={styles.itemImage}>
                {product.image ? (
                  <img src={product.image} alt={product.name} />
                ) : (
                  <span>—</span>
                )}
              </div>
              <div className={styles.itemInfo}>
                <strong>{product.name}</strong>
                <span>{product.price.toLocaleString('ru-RU')} ₽</span>
                {product.category && <span>{product.category}</span>}
              </div>
              <div className={styles.itemActions}>
                <button type="button" onClick={() => editProduct(product)} className={styles.editBtn}>
                  Изменить
                </button>
                <button type="button" onClick={() => handleDelete(product.id)} className={styles.deleteBtn}>
                  Удалить
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
