const express = require('express');
const { PaymentMethod } = require('../models');
const { authRequired, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.use(authRequired, adminOnly);

router.post('/payment/toggle', async (req, res) => {
  try {
    const { code, isActive } = req.body;
    const method = await PaymentMethod.findOne({ where: { code } });
    if (!method) return res.status(404).json({ error: 'Method not found' });
    method.isActive = Boolean(isActive);
    await method.save();
    res.json(method);
  } catch (err) {
    res.status(500).json({ error: 'Failed to toggle payment' });
  }
});

module.exports = router;
