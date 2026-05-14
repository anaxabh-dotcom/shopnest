import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Timer = ({ ends }) => {
  const [t, setT] = useState(ends - Date.now());
  useEffect(() => {
    const i = setInterval(() => setT(ends - Date.now()), 1000);
    return () => clearInterval(i);
  }, [ends]);

  if (t <= 0) return <span style={{ color: '#EF4444' }}>ENDED</span>;
  const h = String(Math.floor(t / 3600000)).padStart(2, '0');
  const m = String(Math.floor((t % 3600000) / 60000)).padStart(2, '0');
  const s = String(Math.floor((t % 60000) / 1000)).padStart(2, '0');
  return <span style={{ color: 'var(--gold)', letterSpacing: '3px', fontFamily: 'monospace' }}>{h}:{m}:{s}</span>;
};

export default function Drops({ add }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetch('/api/drops').then(r => r.json()).then(d => setItems(Array.isArray(d) ? d : []));
  }, []);

  return (
    <div className="drops-section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div className="nykaa-heading" style={{ color: 'var(--gold)' }}>Limited Drop Store</div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ color: 'var(--gold)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px', opacity: 0.7 }}>USE CODE: CIRCUS50</span>
            <span className="blink-red" style={{ fontSize: '0.7rem', padding: '5px 14px', borderRadius: '50px', display: 'inline-block' }}>LIVE NOW</span>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '3rem' }}>
          {items.map((d, i) => (
            <motion.div
              key={d.id}
              className="drop-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="drop-img-wrap">
                <img src={d.img} alt={d.name} />
              </div>
              <h3>{d.name}</h3>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', alignItems: 'center', margin: '0.8rem 0' }}>
                <span style={{ textDecoration: 'line-through', opacity: 0.35, fontSize: '0.85rem' }}>₹{d.op.toLocaleString()}</span>
                <span style={{ fontSize: '1.5rem', color: 'var(--gold)', fontWeight: '900' }}>₹{d.dp.toLocaleString()}</span>
              </div>
              <div style={{ fontSize: '1.2rem', marginBottom: '1.2rem', fontWeight: '700' }}>
                <Timer ends={d.ends} />
              </div>
              <span style={{ display: 'inline-block', fontSize: '0.65rem', background: 'rgba(244,200,66,0.15)', color: 'var(--gold)', padding: '3px 10px', borderRadius: '4px', marginBottom: '1rem', letterSpacing: '1px', fontWeight: '700' }}>{d.tag}</span>
              <br />
              <button
                onClick={() => add({...d, price: d.dp}, true)}
                style={{ background: 'var(--gold)', color: 'var(--maroon)', padding: '0.7rem 2rem', width: '100%', marginTop: '0.5rem' }}
              >
                ADD DROP
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
