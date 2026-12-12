require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const ordersFile = path.join(__dirname, 'orders.json');

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'The Aneri Show Room API is running.' });
});

// Saves an order request on the shop server. WhatsApp/Gmail delivery is opened
// by the React client so the customer can review and press Send.
app.post('/api/orders', (req, res) => {
  const { name, mobile, product, price, quantity, city, pincode, notes = '' } = req.body || {};
  if (!name || !mobile || !product || !price || !quantity || !city || !pincode) {
    return res.status(400).json({ success: false, message: 'Please provide all required order details.' });
  }
  const order = {
    id: `ANERI-${Date.now()}`,
    name: String(name).trim(),
    mobile: String(mobile).trim(),
    product: String(product),
    price: Number(price),
    quantity: Number(quantity),
    total: Number(price) * Number(quantity),
    city: String(city).trim(),
    pincode: String(pincode).trim(),
    notes: String(notes),
    status: 'new',
    createdAt: new Date().toISOString()
  };
  const orders = fs.existsSync(ordersFile) ? JSON.parse(fs.readFileSync(ordersFile, 'utf8')) : [];
  orders.push(order);
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
  res.status(201).json({ success: true, message: 'Order request saved.', orderId: order.id, order });
});

app.listen(PORT, () => console.log(`Aneri Show Room API running at http://localhost:${PORT}`));