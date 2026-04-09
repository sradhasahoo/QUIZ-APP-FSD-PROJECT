const router = require('express').Router();
const Question = require('../models/questions.js');
const auth = require('../middleware/auth');

const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admins only' });
  next();
};

router.get('/questions', auth, isAdmin, async (req, res) => {
  res.json(await Question.find());
});

router.post('/questions', auth, isAdmin, async (req, res) => {
  const q = await Question.create(req.body);
  res.json(q);
});

router.delete('/questions/:id', auth, isAdmin, async (req, res) => {
  await Question.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

module.exports = router;