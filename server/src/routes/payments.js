const express = require('express');
const { PaymentMethod, Donation } = require('../models');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

router.get('/methods', async (_req, res) => {
  try {
    const methods = await PaymentMethod.findAll({ where: { isActive: true } });
    res.json(methods);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch methods' });
  }
});

// Simulated callback for payment completion
router.post('/callback', async (req, res) => {
  try {
    const { paymentRef, status } = req.body;
    const donation = await Donation.findOne({ where: { paymentRef } });
    if (!donation) return res.status(404).json({ error: 'Donation not found' });
    donation.status = status === 'success' ? 'paid' : 'failed';
    await donation.save();
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Callback failed' });
  }
});

module.exports = router;
