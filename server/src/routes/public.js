const express = require('express');
const { Donation } = require('../models');

const router = express.Router();

router.get('/transparency', async (_req, res) => {
  try {
    const total = await Donation.sum('amount', { where: { status: 'paid' } });
    const recent = await Donation.findAll({ where: { status: 'paid' }, order: [['createdAt', 'DESC']], limit: 10 });
    res.json({ total: total || 0, recent });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch transparency' });
  }
});

module.exports = router;
