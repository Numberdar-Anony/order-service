const express = require('express');
const app = express();
const port = 5002;

app.get('/health', (req, res) => res.json({ status: 'healthy' }));
app.get('/orders', (req, res) => res.json({ service: 'order-service', orders: [] }));

app.listen(port, () => console.log(`Order service listening on port ${port}`));