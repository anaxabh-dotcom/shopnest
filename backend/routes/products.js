const express = require('express');
const router = express.Router();
const products = require('../data/products');

router.get('/', (req, res) => {
  let p = products;
  if (req.query.search) p = p.filter(x => x.name.toLowerCase().includes(req.query.search.toLowerCase()));
  if (req.query.category) p = p.filter(x => x.category === req.query.category);
  res.json(p);
});

router.get('/:id', (req, res) => {
  const p = products.find(x => x.id === +req.params.id);
  p ? res.json(p) : res.status(404).json({ error: 'not found' });
});

module.exports = router;
