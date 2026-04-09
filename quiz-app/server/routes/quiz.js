const router = require('express').Router();
const Question = require('../models/questions.js');
const auth = require('../middleware/auth');

router.get('/categories', auth, async (req, res) => {
  const cats = await Question.distinct('category');
  res.json(cats);
});

router.get('/:category', auth, async (req, res) => {
  const questions = await Question.find({ category: req.params.category }).limit(10);
  res.json(questions);
});

module.exports = router;