const express = require('express');
const { Donation } = require('../models');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

router.post('/', authRequired, async (req, res) => {
  try {
    const { amount, message } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ error: 'Invalid amount' });
    const donation = await Donation.create({ amount, message, userId: req.user.id, status: 'pending' });
    res.status(201).json(donation);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create donation' });
  }
});

router.get('/me', authRequired, async (req, res) => {
  try {
    const donations = await Donation.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']] });
    res.json(donations);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
});

module.exports = router;
