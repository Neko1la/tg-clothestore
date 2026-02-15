import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { checkAdmin } from '../api/products';
import styles from './Layout.module.css';

export default function Layout({ children }) {
  const { totalItems } = useCart();
  const location = useLocation();
  const [isAdmin, setIsAdmin] = useState(null);

  useEffect(() => {
    checkAdmin().then(setIsAdmin);
  }, []);

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          Одежда
        </Link>
        <nav className={styles.nav}>
          <Link
            to="/"
            className={location.pathname === '/' ? styles.active : ''}
          >
            Каталог
          </Link>
          <Link
            to="/cart"
            className={location.pathname === '/cart' ? styles.active : ''}
          >
            Корзина {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
          </Link>
          {isAdmin === true && (
            <Link
              to="/admin"
              className={location.pathname === '/admin' ? styles.active : ''}
            >
              Админ
            </Link>
          )}
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
