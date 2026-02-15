import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './Cart.module.css';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Корзина</h1>
        <p className={styles.empty}>Корзина пуста</p>
        <Link to="/" className={styles.link}>
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Корзина</h1>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <div className={styles.imageWrap}>
              {item.image ? (
                <img src={item.image} alt={item.name} className={styles.image} />
              ) : (
                <div className={styles.placeholder}>Фото</div>
              )}
            </div>
            <div className={styles.info}>
              <h3 className={styles.name}>{item.name}</h3>
              {(item.category || item.size) && (
                <p className={styles.meta}>
                  {[item.category, item.size].filter(Boolean).join(' · ')}
                </p>
              )}
              <p className={styles.price}>{item.price.toLocaleString('ru-RU')} ₽</p>
              <div className={styles.controls}>
                <div className={styles.quantity}>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className={styles.qtyBtn}
                  >
                    −
                  </button>
                  <span className={styles.qtyNum}>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className={styles.qtyBtn}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  className={styles.removeBtn}
                >
                  Удалить
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className={styles.footer}>
        <p className={styles.total}>
          Товаров: {totalItems} · Итого: <strong>{totalPrice.toLocaleString('ru-RU')} ₽</strong>
        </p>
        <button type="button" className={styles.checkoutBtn} disabled>
          Оформить заказ (в разработке)
        </button>
      </div>
    </div>
  );
}
