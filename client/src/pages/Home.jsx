import { useState, useEffect } from 'react';
import { fetchProducts, fetchCategories } from '../api/products';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import styles from './Home.module.css';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [list, cats] = await Promise.all([
          fetchProducts(filters),
          fetchCategories(),
        ]);
        if (!cancelled) {
          setProducts(list);
          setCategories(cats);
        }
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [filters]);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Каталог</h1>
      <Filters categories={categories} onApply={setFilters} />

      {loading && <p className={styles.status}>Загрузка...</p>}
      {error && <p className={styles.error}>{error}</p>}
      {!loading && !error && products.length === 0 && (
        <p className={styles.empty}>Товаров не найдено</p>
      )}
      {!loading && !error && products.length > 0 && (
        <ul className={styles.grid}>
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
