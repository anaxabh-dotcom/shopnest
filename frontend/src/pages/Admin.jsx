import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Admin() {
  const [orders, setOrders] = useState([]);
  const [prods, setProds] = useState([]);

  useEffect(() => {
    fetch('/api/orders').then(res => res.json()).then(setOrders);
    fetch('/api/products').then(res => res.json()).then(setProds);
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalProfit = totalRevenue * 0.28; // Assuming 28% margin
  const activeOrders = orders.length;

  // Real graph data (last 7 days)
  const weeklyData = Array(7).fill(0);
  const now = new Date();
  orders.forEach(o => {
    if (o.createdAt) {
      const diffTime = Math.abs(now - new Date(o.createdAt));
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays < 7) {
        weeklyData[6 - diffDays] += o.total;
      }
    } else {
      weeklyData[6] += o.total;
    }
  });
  
  const maxGraphVal = Math.max(...weeklyData) * 1.2 || 1000;

  return (
    <div className="container" style={{padding: '4rem 5%', maxWidth: '1400px', margin: 'auto'}}>
      <motion.h1 initial={{y: -20, opacity: 0}} animate={{y: 0, opacity: 1}} style={{fontSize: '3rem', marginBottom: '2rem'}}>✦ Admin Dashboard</motion.h1>

      {/* Stats Row */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '4rem'}}>
        <div style={{background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid #EEE', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'}}>
          <p style={{margin: 0, color: '#666', fontWeight: '600'}}>Total Revenue</p>
          <h3 style={{margin: '0.5rem 0 0 0', fontSize: '2.5rem', color: 'var(--maroon)'}}>₹{totalRevenue.toLocaleString()}</h3>
        </div>
        <div style={{background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid #EEE', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'}}>
          <p style={{margin: 0, color: '#666', fontWeight: '600'}}>Net Profit</p>
          <h3 style={{margin: '0.5rem 0 0 0', fontSize: '2.5rem', color: '#10B981'}}>₹{Math.floor(totalProfit).toLocaleString()}</h3>
        </div>
        <div style={{background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid #EEE', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'}}>
          <p style={{margin: 0, color: '#666', fontWeight: '600'}}>Live Orders</p>
          <h3 style={{margin: '0.5rem 0 0 0', fontSize: '2.5rem', color: 'var(--crimson)'}}>{activeOrders}</h3>
        </div>
      </div>
      
      <div style={{display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem'}}>
        
        {/* Left Column: Graph & Orders */}
        <div style={{display: 'flex', flexDirection: 'column', gap: '3rem'}}>
          
          {/* Revenue Graph */}
          <section style={{background: 'white', padding: '2rem', borderRadius: '20px', border: '1px solid #EEE'}}>
            <h2 style={{fontSize: '1.5rem', margin: '0 0 2rem 0'}}>Revenue Overview (Last 7 Days)</h2>
            <div style={{display: 'flex', alignItems: 'flex-end', gap: '1rem', height: '250px', paddingTop: '1rem', borderBottom: '2px solid #F0F0F0'}}>
              {weeklyData.map((val, idx) => (
                <div key={idx} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'}}>
                  <motion.div 
                    initial={{ height: 0 }} 
                    animate={{ height: `${(val / maxGraphVal) * 100}%` }} 
                    transition={{ duration: 1, delay: idx * 0.1 }}
                    style={{width: '100%', background: idx === 6 ? 'var(--gold)' : 'var(--crimson)', borderRadius: '6px 6px 0 0', minHeight: '10px', position: 'relative'}}
                  >
                    <span style={{position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.8rem', fontWeight: 'bold', color: '#666'}}>₹{(val/1000).toFixed(1)}k</span>
                  </motion.div>
                  <span style={{fontSize: '0.85rem', color: '#888'}}>Day {idx + 1}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Live Orders */}
          <section>
            <h2 style={{fontSize: '1.8rem', marginBottom: '1.5rem'}}>Live Orders</h2>
            <div style={{display: 'grid', gap: '1.5rem'}}>
              {orders.length === 0 ? <p style={{opacity: 0.5}}>No orders yet.</p> : orders.map((o, i) => (
                <motion.div initial={{opacity: 0}} animate={{opacity: 1}} key={o.id} style={{background: 'var(--ivory)', border: '2px solid #EEE', padding: '2rem', borderRadius: '16px'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
                    <h3 style={{fontSize: '1.4rem', margin: 0}}>Order #{o.id.toString().slice(-6)}</h3>
                    <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
                      <span style={{background: i === 0 ? '#FEF3C7' : '#D1FAE5', color: i === 0 ? '#D97706' : '#059669', padding: '4px 12px', borderRadius: '100px', fontSize: '0.85rem', fontWeight: 'bold'}}>
                        {i === 0 ? 'Processing' : 'Shipped'}
                      </span>
                      <div className="price" style={{fontSize: '1.6rem', fontWeight: 'bold'}}>₹{o.total.toLocaleString()}</div>
                    </div>
                  </div>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.95rem', color: '#555'}}>
                    <p style={{margin: 0}}><strong>Customer:</strong> {o.name}</p>
                    <p style={{margin: 0}}><strong>Phone:</strong> {o.phone}</p>
                    <p style={{gridColumn: 'span 2', margin: 0}}><strong>Address:</strong> {o.addr}</p>
                  </div>
                  <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '1.5rem', borderTop: '1px solid #EEE'}}>
                    {o.items.map(i => (
                      <span key={i.id} style={{background: '#F1F5F9', color: '#334155', padding: '5px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '600'}}>{i.name} × {i.qty}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Inventory */}
        <section>
          <div style={{background: 'var(--maroon)', color: 'white', padding: '2rem', borderRadius: '20px'}}>
            <h2 style={{fontSize: '1.8rem', margin: '0 0 1.5rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              Inventory Status
              <span style={{fontSize: '0.9rem', background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '100px'}}>{prods.length} Items</span>
            </h2>
            <div style={{display: 'grid', gap: '0.8rem', maxHeight: '800px', overflowY: 'auto', paddingRight: '10px'}}>
              {prods.map(p => (
                <div key={p.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px'}}>
                  <span style={{fontWeight: '500', fontSize: '0.95rem'}}>{p.name}</span>
                  <span style={{
                    color: p.stock < 10 ? '#FCA5A5' : '#86EFAC', 
                    background: p.stock < 10 ? 'rgba(252, 165, 165, 0.1)' : 'rgba(134, 239, 172, 0.1)',
                    padding: '4px 10px', 
                    borderRadius: '6px', 
                    fontWeight: '700',
                    fontSize: '0.85rem'
                  }}>
                    {p.stock} units
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
