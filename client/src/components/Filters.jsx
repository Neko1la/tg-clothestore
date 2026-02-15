import { useState } from 'react';
import styles from './Filters.module.css';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', '32', '34', '36', '38', '40', '42'];

export default function Filters({ categories, onApply }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [size, setSize] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [open, setOpen] = useState(false);

  const handleApply = () => {
    onApply({
      search: search.trim() || undefined,
      category: category || undefined,
      size: size || undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
    });
    setOpen(false);
  };

  const handleReset = () => {
    setSearch('');
    setCategory('');
    setSize('');
    setMinPrice('');
    setMaxPrice('');
    onApply({});
    setOpen(false);
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <input
          type="search"
          placeholder="Поиск по названию..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleApply()}
          className={styles.search}
        />
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          Фильтры
        </button>
      </div>

      {open && (
        <div className={styles.panel}>
          <label className={styles.label}>
            Категория
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={styles.select}
            >
              <option value="">Все</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className={styles.label}>
            Размер
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className={styles.select}
            >
              <option value="">Все</option>
              {SIZES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
          <div className={styles.priceRow}>
            <label className={styles.label}>
              Цена от
              <input
                type="number"
                min="0"
                placeholder="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className={styles.input}
              />
            </label>
            <label className={styles.label}>
              до
              <input
                type="number"
                min="0"
                placeholder="∞"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className={styles.input}
              />
            </label>
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.resetBtn} onClick={handleReset}>
              Сбросить
            </button>
            <button type="button" className={styles.applyBtn} onClick={handleApply}>
              Применить
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
