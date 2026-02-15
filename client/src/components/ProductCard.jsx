import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        {product.image ? (
          <img src={product.image} alt={product.name} className={styles.image} />
        ) : (
          <div className={styles.placeholder}>Фото</div>
        )}
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{product.name}</h3>
        {(product.category || product.size) && (
          <p className={styles.meta}>
            {[product.category, product.size].filter(Boolean).join(' · ')}
          </p>
        )}
        {product.description && (
          <p className={styles.desc}>{product.description}</p>
        )}
        <div className={styles.footer}>
          <span className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</span>
          <button
            type="button"
            className={styles.addBtn}
            onClick={() => addToCart(product)}
          >
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
