import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import Home from './pages/Home';
import Drops from './pages/Drops';
import Admin from './pages/Admin';
import Checkout from './pages/Checkout';
import './index.css';

export default function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [navSearch, setNavSearch] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => localStorage.setItem('cart', JSON.stringify(cart)), [cart]);

  const add = (p, isDrop = false) => {
    const id = p.id || p.dropId;
    const ex = cart.find(i => i.id === id);
    if (ex) setCart(cart.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i));
    else setCart([...cart, { ...p, id, qty: 1 }]);
    setShowCart(true);
    if (isDrop) confetti({ particleCount: 150, spread: 60, origin: { y: 0.8 } });
  };

  const update = (id, d) => setCart(cart.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + d) } : i).filter(i => i.qty > 0));
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <Router>
      <nav>
        <Link to="/" className="logo">ShopNest</Link>
        <div className="nav-search-container">
          <input 
            className="nav-search-input" 
            placeholder="Search for premium circus items..." 
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
          />
          <button className="nav-search-btn">Search</button>
        </div>
        <div className="nav-links" style={{ marginLeft: 'auto', gap: '2rem' }}>
          <Link to="/">Home</Link>
          <Link to="/drops">Drops</Link>
          <Link to="/admin">Admin</Link>
          <button 
            onClick={() => setShowCart(!showCart)} 
            style={{ background: 'var(--gold)', color: 'var(--maroon)', borderRadius: '4px', padding: '0.6rem 1.5rem', fontWeight: '800', marginLeft: '1rem' }}
          >
            Cart ({cart.length})
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {showCart && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: 20 }}
            className="cart-overlay"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 className="cart-heading" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(2px 2px 0px rgba(30,64,175,0.4))' }}>
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                Cart
              </h2>
              <button onClick={() => setShowCart(false)} style={{ background: 'transparent', color: 'var(--maroon)', fontSize: '1.5rem', marginBottom: '1.5rem', border: 'none', cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ flex: 1, minHeight: '100px', maxHeight: 'calc(100vh - 220px)', overflowY: 'auto', paddingRight: '10px' }}>
              {cart.length === 0 ? (
                <p style={{ textAlign: 'center', opacity: 0.6, color: 'var(--maroon)' }}>Your cart is currently empty.</p>
              ) : (
                cart.map(i => (
                  <div key={i.id} style={{ display: 'flex', gap: '1rem', padding: '1rem 0', borderBottom: '1px dashed rgba(0,0,0,0.1)' }}>
                    <img src={i.image || i.img} style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #EEE' }} alt="" />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '1rem', fontWeight: '700', margin: 0, color: 'var(--maroon)' }}>{i.name}</p>
                      <p style={{ fontSize: '0.85rem', color: '#1E40AF', margin: '4px 0 0 0', fontWeight: '600' }}>Quantity: {i.qty}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button onClick={() => update(i.id, -1)} style={{ background: '#F5F5F5', color: 'var(--maroon)', border: 'none', borderRadius: '6px', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: 'bold' }}>-</button>
                      <button onClick={() => update(i.id, 1)} style={{ background: '#F5F5F5', color: 'var(--maroon)', border: 'none', borderRadius: '6px', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--maroon)' }}>
                  <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>Subtotal</span>
                  <span style={{ fontWeight: '900', fontSize: '1.5rem', color: '#1E40AF' }}>₹{total.toLocaleString()}</span>
                </div>
                <Link to="/checkout" onClick={() => setShowCart(false)} style={{ textDecoration: 'none' }}>
                  <button className="checkout-btn" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    CHECKOUT
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(1px 1px 0px rgba(0,0,0,0.2))' }}>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <Routes>
        <Route path="/" element={<Home add={add} globalSearch={navSearch} />} />
        <Route path="/drops" element={<Drops add={add} />} />
        <Route path="/checkout" element={<Checkout cart={cart} total={total} clear={() => setCart([])} />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}
