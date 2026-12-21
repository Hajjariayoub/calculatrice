const express = require('express');
const app = express();

const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b,
  modulus: (a, b) => a % b,
};

app.get('/', (req, res) => {
  res.send('Calculatrice : /add/2/3, /subtract/5/2, /multiply/4/3, /divide/8/2, /modulus/10/3');
});

app.get('/:op/:a/:b', (req, res) => {
  const { op } = req.params;
  const a = Number(req.params.a);
  const b = Number(req.params.b);

  if (!Object.hasOwn(operations, op)) return res.status(404).json({ error: 'Unknown operation' });
  if (!Number.isFinite(a) || !Number.isFinite(b)) return res.status(400).json({ error: 'Invalid number' });
  if (op === 'divide' && b === 0) return res.status(400).json({ error: 'Division by zero' });

  res.json({ result: operations[op](a, b) });
});

module.exports = app;
