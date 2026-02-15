import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { useTelegramTheme } from './hooks/useTelegramTheme';
import Layout from './components/Layout';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Admin from './pages/Admin';

function App() {
  useTelegramTheme();
  return (
    <CartProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </CartProvider>
  );
}

export default App;
