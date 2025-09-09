const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.json());

// Placeholder for NowPayments API key
const API_KEY = 'YOUR_NOWPAYMENTS_API_KEY';

app.post('/create-payment', async (req, res) => {
  try {
    const response = await axios.post('https://api.nowpayments.io/v1/invoice', {
      price_amount: 1,
      price_currency: 'usd', // But we want DOGE, wait NowPayments supports crypto
      // Actually, for crypto, use pay_amount and pay_currency
      pay_amount: 1,
      pay_currency: 'DOGE',
      ipn_callback_url: 'http://localhost:3000/payment-callback',
      success_url: 'http://localhost:3000/game',
      cancel_url: 'http://localhost:3000/'
    }, {
      headers: {
        'x-api-key': API_KEY,
        'Content-Type': 'application/json'
      }
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/payment-callback', (req, res) => {
  // Handle payment confirmation
  console.log('Payment received:', req.body);
  res.sendStatus(200);
});

app.get('/game', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
