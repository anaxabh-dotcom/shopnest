import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function Checkout({ cart, total, clear }) {
  const [form, setForm] = useState({ name: '', addr: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, items: cart, total })
    });
    setLoading(false);
    setSuccess(true);
    confetti({ particleCount: 300, spread: 100, origin: { y: 0.5 }, colors: ['#1E40AF', '#F4C842', '#FFFDF8'] });
    setTimeout(() => { clear(); nav('/'); }, 4000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container" style={{ maxWidth: '900px', padding: '8rem 5%', margin: 'auto' }}>
      <AnimatePresence mode='wait'>
        {!success ? (
          <motion.div key="form" exit={{ opacity: 0, scale: 0.95 }}>
            <h1 style={{ fontSize: '4.5rem', marginBottom: '1rem' }}>Checkout</h1>
            <p style={{ marginBottom: '5rem', fontSize: '1.2rem', opacity: 0.6 }}>Review your items and complete the grand circus acquisition.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '5rem' }}>
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <label style={{ fontSize: '1rem', fontWeight: '600' }}>Full Name</label>
                  <input required onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '1.2rem', borderRadius: '16px', border: '2px solid #EEE', background: 'var(--ivory)', fontSize: '1rem' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <label style={{ fontSize: '1rem', fontWeight: '600' }}>Shipping Address</label>
                  <input required onChange={e => setForm({ ...form, addr: e.target.value })} style={{ padding: '1.2rem', borderRadius: '16px', border: '2px solid #EEE', background: 'var(--ivory)', fontSize: '1rem' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <label style={{ fontSize: '1rem', fontWeight: '600' }}>Phone Number</label>
                  <input required onChange={e => setForm({ ...form, phone: e.target.value })} style={{ padding: '1.2rem', borderRadius: '16px', border: '2px solid #EEE', background: 'var(--ivory)', fontSize: '1rem' }} />
                </div>
                <button type="submit" disabled={loading} style={{ padding: '1.8rem', fontSize: '1.3rem', fontWeight: '900', marginTop: '2rem' }}>
                  {loading ? 'PROCESSING...' : `PLACE ORDER - ₹${total.toLocaleString()}`}
                </button>
              </form>

              <div style={{ background: '#F9F5EB', padding: '3rem', borderRadius: '24px', border: '2px solid var(--gold)', height: 'fit-content' }}>
                <h3 style={{ marginBottom: '2rem', fontSize: '1.8rem' }}>Order Summary</h3>
                <div style={{maxHeight: '300px', overflowY: 'auto', marginBottom: '2rem'}}>
                  {cart.map(i => (
                    <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1rem' }}>
                      <span style={{opacity: 0.8}}>{i.name} x{i.qty}</span>
                      <span style={{fontWeight: '700'}}>₹{(i.price * i.qty).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '2px solid var(--gold)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.2rem', opacity: 0.6 }}>Total Amount</span>
                  <strong className="price" style={{ fontSize: '2.5rem' }}>₹{total.toLocaleString()}</strong>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '6rem 0' }}>
            <div className="lumes-effect" style={{ width: '150px', height: '150px', background: 'var(--gold)', borderRadius: '50%', margin: '0 auto 4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>✨</div>
            <h1 style={{ fontSize: '6rem', marginBottom: '2rem' }}>Grand Success!</h1>
            <p style={{ fontSize: '1.8rem', opacity: 0.7 }}>Your circus treasures are on their way.</p>
            <p style={{ marginTop: '4rem', fontWeight: '700', color: 'var(--crimson)', letterSpacing: '1px' }}>PREPARING REDIRECT...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
