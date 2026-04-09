const router = require('express').Router();
const Score = require('../models/score');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  const score = await Score.create({ user: req.user.id, ...req.body });
  res.json(score);
});

router.get('/my', auth, async (req, res) => {
  const scores = await Score.find({ user: req.user.id }).sort({ date: -1 });
  res.json(scores);
});

module.exports = router;