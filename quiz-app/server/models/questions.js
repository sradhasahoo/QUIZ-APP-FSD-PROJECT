const mongoose = require('mongoose');
const questionSchema = new mongoose.Schema({
  question: {type: String, required: true},
  options: [String],
  answer: String,
  category: String
}, {timestamps: true});
module.exports = mongoose.model('Question', questionSchema);