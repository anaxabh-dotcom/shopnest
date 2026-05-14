const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const products = require('./data/products');
const drops = require('./data/drops');
let orders = [];

app.get('/api/products', (req, res) => {
  let p = products;
  if (req.query.search) p = p.filter(x => x.name.toLowerCase().includes(req.query.search.toLowerCase()));
  if (req.query.category) p = p.filter(x => x.category === req.query.category);
  res.json(p);
});

app.get('/api/products/:id', (req, res) => {
  const p = products.find(x => x.id === +req.params.id);
  p ? res.json(p) : res.status(404).json({ error: 'not found' });
});

app.get('/api/drops', (req, res) => res.json(drops));
app.get('/api/orders', (req, res) => res.json(orders));
app.post('/api/orders', (req, res) => {
  const order = { ...req.body, id: Date.now(), createdAt: new Date() };
  orders.push(order);
  res.json({ id: order.id });
});

module.exports = app;
app.listen(3001, () => console.log('Server at 3001'));
