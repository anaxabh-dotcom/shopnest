import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Home({ add, globalSearch }) {
  const [prods, setProds] = useState([]);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const nav = useNavigate();

  useEffect(() => {
    const search = globalSearch || q;
    fetch(`/api/products?search=${search}&category=${cat}`)
      .then(r => r.json())
      .then(d => setProds(Array.isArray(d) ? d : []));
  }, [q, cat, globalSearch]);

  const cats = ["Electronics", "Fashion", "Toys", "Home", "Beauty", "Books"];

  return (
    <div>
      <div className="hero">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className={`sparkle ${i % 3 === 0 ? 'sparkle--gold' : 'sparkle--white'}`}
            style={{
              width: 4 + (i % 5) * 3 + 'px',
              height: 4 + (i % 5) * 3 + 'px',
              left: 5 + (i * 8) % 90 + '%',
              bottom: '-10px',
              animation: `${i % 2 === 0 ? 'sparkleFloat' : 'sparkleDrift'} ${6 + (i % 4) * 2}s linear infinite ${i * 0.7}s`,
            }}
          />
        ))}

        <motion.div
          style={{ maxWidth: '700px' }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="badge"
            style={{ marginBottom: '2rem', background: 'var(--gold)', color: 'var(--maroon)', display: 'inline-block' }}
          >
            ✨ Holiday Collection 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            style={{ fontSize: '7rem', fontWeight: 'bold', lineHeight: '1.05', marginBottom: '1.5rem' }}
          >
            The Grand<br />
            <span style={{ color: 'var(--gold)' }}>Winter Circus</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: 0.55 }}
            style={{ fontSize: '1.5rem', fontWeight: '500', marginBottom: '3rem', maxWidth: '550px', lineHeight: '1.7' }}
          >
            Step inside — luxury gifts, rare drops, and circus-worthy deals. Every item hand-picked for the season.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            style={{ display: 'flex', gap: '1rem' }}
          >
            <button
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ padding: '1rem 3rem', fontSize: '1.1rem', background: 'var(--gold)', color: 'var(--maroon)' }}
            >
              Shop now
            </button>
            <button
              onClick={() => nav('/drops')}
              style={{ padding: '1rem 3rem', fontSize: '1.1rem', background: 'transparent', border: '2px solid rgba(255,255,255,0.4)', color: 'var(--ivory)' }}
            >
              View drops
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          className="gift-stack"
          style={{ marginRight: '8%' }}
          initial={{ opacity: 0, scale: 0.5, y: 100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, type: 'spring', bounce: 0.4 }}
        >
          <div className="box-top"></div>
          <div className="box box-sm"></div>
          <div className="box box-md"></div>
          <div className="box box-lg"></div>
        </motion.div>
      </div>

      <div className="candy-stripe"></div>

      <div className="container" style={{ paddingTop: '5rem' }} id="products">
        <div className="filter-bar">
          <input
            className="body-search"
            placeholder="Search products..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              className={`pill ${cat === '' ? 'active' : ''}`}
              onClick={() => setCat('')}
            >
              All
            </button>
            {cats.map(c => (
              <button
                key={c}
                className={`pill ${cat === c ? 'active' : ''}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid">
          {prods.map((p, i) => (
            <motion.div
              key={p.id}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: (i % 4) * 0.05 }}
            >
              <div style={{ borderRadius: '14px', overflow: 'hidden', height: '200px', background: '#F5F3EE' }}>
                <img src={p.image} alt={p.name} />
              </div>
              <h3>{p.name}</h3>
              <p style={{ fontSize: '0.85rem', opacity: 0.45, margin: '4px 0 0' }}>{p.category}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: '900', color: 'var(--crimson)' }}>₹{p.price.toLocaleString()}</span>
                <button onClick={() => add(p)} style={{ padding: '0.6rem 1.4rem', fontSize: '0.85rem' }}>+ Add</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="candy-stripe" style={{ marginTop: '6rem' }}></div>
    </div>
  );
}
